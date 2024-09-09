import { User } from "../models/user";
import _ from "lodash";
import * as appUtils from "../utils/appUtils";
import * as  constants from "../utils/constant";
import { msg } from "../utils/message";
import * as helperFunction from "../utils/helperFunction"
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
import { sequelize } from "../connection";
const moment = require('moment');
import { AppLogger } from "../utils/app-logger";
import { QueryTypes } from "sequelize";
import { Tenant } from "../models/tenantModel";
import { PropertyService } from "./propertyService";
import { Owner } from "../models/ownerModel";
import { OAuth2Client } from 'google-auth-library';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
export class UserManagementService {

    public async googleSignIn(params: any) {
    try {
      const { token, role_id } = params;
      
      // Validate role_id (Tenant or Owner)
      const validRoles = [2, 3]; // Replace with actual role IDs
      if (!validRoles.includes(role_id)) {
        throw new Error("Invalid role. Only owner and tenant can sign up.");
      }

      // Verify Google token
      const ticket = await googleClient.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID, // Specify your Google Client ID
      });
      const payload = ticket.getPayload();
      const { email, name, picture } = payload; // Extract user details from Google

      // Check if user exists
      let user = await User.findOne({ where: { email } });

      if (!user) {
        // If user doesn't exist, create a new user
        user = await User.create({
          email,
          name,
          image_url: picture, // Save profile picture
          role_id,
        });

        // Create entry in the appropriate table based on role_id
        if (role_id === 2) { // Assuming role_id 2 is for Owner
          await Owner.create({
            user_id: user.id,
            ...params, // Spread user params into owner params if needed
          });
        } else if (role_id === 3) { // Assuming role_id 3 is for Tenant
          await Tenant.create({
            user_id: user.id,
            ...params, // Spread user params into tenant params if needed
          });
        }
      }

      // Generate JWT token
      const jwtToken = await helperFunction.generateAuthToken(user, '365d');

      return {
        message: 'Google sign-in successful!',
        token: jwtToken,
        user,
      };

    } catch (err) {
      console.error('Error during Google sign-in:', err);
      throw new Error(err.message);
    }
  }

   // New function for handling Google Sign-Up/Sign-In directly from Google token
  public async googleAuthHandler(googleToken: string, role_id: number) {
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: googleToken,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      const payload = ticket.getPayload();
      const { email, name, picture } = payload;

      // Check if user already exists in DB
      let user = await User.findOne({ where: { email } });

      if (!user) {
        // Create user if doesn't exist
        user = await User.create({
          email,
          name,
          image_url: picture,
          role_id,
        });

        // Create role-specific entry
        if (role_id === 2) {
          await Owner.create({ user_id: user.id });
        } else if (role_id === 3) {
          await Tenant.create({ user_id: user.id });
        }
      }

      const token = await helperFunction.generateAuthToken(user, '365d');
      return { token, user };
    } catch (err) {
      console.error('Error during Google Auth handling:', err);
      throw new Error(err.message);
    }
  }



    public async userList(params: any) {
        try {
            let [offset, limit] = appUtils.pagination(params.page, params.page_size);
            let attribute = ['id', 'name', 'email', 'status', 'createdAt', 'role_id']
            let whereStatement = <any>{}
            whereStatement = {
                role_id: { [Op.contains]: ![constants.ROLE.admin] },
                isCompleted: true,
                status: {
                    [Op.ne]: [constants.USER_STATUS.deleted]
                },

            }

            if (params.status) {
                whereStatement = {
                    ...whereStatement,
                    status: params.status == 0 ? constants.USER_STATUS.inActive : params.status == 1 ? constants.USER_STATUS.active : {
                        [Op.ne]: constants.USER_STATUS.deleted
                    }
                }

            }

            if (params.searchKey) {
                whereStatement = {
                    ...whereStatement,
                    [Op.or]: [
                        {
                            name: { [Op.iLike]: '%' + params.searchKey + '%' }
                        },
                        {
                            email: { [Op.iLike]: '%' + params.searchKey + '%' }
                        },
                        {
                            phoneNumber: { [Op.iLike]: '%' + params.searchKey + '%' }
                        }
                    ]
                }
            }
            let list = await User.findAndCountAll({
                where: whereStatement,
                attributes: attribute,
                limit: limit,
                offset: offset,
                order: [['createdAt', 'DESC']]
            })
            return list;
        } catch (error) {
            throw new Error(error);
        }
    }

    public async deleteUser(params: any, user: any) {
        try {

            let userExist = await User.findOne({
                where: {
                    id: params.id, isCompleted: true, role_id: { [Op.contains]: ![constants.ROLE.admin] },
                }
            });
            if (!userExist) {
                throw new Error(msg.USERNOTFOUND);
            }
            else {
                if (userExist && userExist.status == constants.USER_STATUS.deleted) {
                    throw new Error(msg.USER_ALREADY_DELETED)
                }
                else {
                    let updateData = <any>{}
                    updateData.status = constants.USER_STATUS.deleted;
                    let userDeleted = await User.update(updateData, { where: { id: params.id } });
                    return userDeleted;
                }
            }
        } catch (error) {
            throw new Error(error)
        }
    }

    public async activateOrDeActivate(params: any, user: any) {
        try {
            let userExist = await User.findOne({
                where: {
                    id: params.id,
                    status: {
                        [Op.ne]: constants.USER_STATUS.deleted
                    },
                    role_id: { [Op.contains]: ![constants.ROLE.admin] },
                    isCompleted: true
                }
            })
            if (!userExist) {
                throw new Error(msg.USERNOTFOUND)
            }
            else {
                if (userExist && userExist.status == constants.USER_STATUS.deleted) {
                    throw new Error(msg.USER_ALREADY_DELETED)
                }
                else {
                    let updateData = <any>{};
                    if (params.status == 0) {
                        updateData.status = constants.USER_STATUS.inActive;
                    }
                    if (params.status == 1) {
                        updateData.status = constants.USER_STATUS.active;
                    }
                    await User.update(updateData, { where: { id: params.id } });
                    if (params.status == 0) {
                        return false;
                    }
                    else if (params.status == 1) {
                        return true;
                    }
                }
            }
        } catch (error) {
            throw new Error(error)
        }
    }

public async findUser(params: any) {
  try {
    let whereStatement: any = {};

    // Create an array of possible search conditions
    const searchConditions = [];

    // Check and add search conditions for email
    if (params.email) {
      searchConditions.push({ email: params.email.trim() });
    }
    // Check and add search conditions for phone number
    if (params.phone_number) {
      searchConditions.push({ phone_number: params.phone_number.trim() });
    }

    if (params.role_id) {
      whereStatement.role_id = params.role_id;
    } else {
      throw new Error(msg.ROLE_ID_REQUIRED); // Define a corresponding message in your msg file.
    }

    // Combine search conditions with role_id
    if (searchConditions.length > 0) {
      whereStatement = {
        ...whereStatement,
        [Op.or]: searchConditions
      };
    }

    let user = await User.findOne({
      where: whereStatement,
      attributes: ['id', 'name', 'email', 'phone_number', 'role_id', 'status',]
    });

    // if (!user) {
    //   // User not found, create a new account
    //   const newAccountParams = {
    //     body: {
    //       email: params.email,
    //       role_id: params.role_id,
    //       owner_id: params.owner_id, // Ensure owner_id is passed in params
    //       property_id: params.property_id // Ensure property_id is passed in params
    //     }
    //   };

    // //   await this.addTenantByOwner(newAccountParams);
    //   return { message: "New account created successfully!" };
    // }

    return user;
  } catch (error) {
    throw new Error(error.message);
  }
}

public async addTenantByOwner(params: any) {
  try {
    const propertyService = new PropertyService();

    const reqData = params.body;
    params.email = reqData.email.trim();
    params.role_id = reqData.role_id;
    let tableName = User;
    const tenantDetails = {
      owner_id: reqData.owner_id,
      email: reqData.email.trim(),
      property_id: reqData.property_id // Corrected typo here
    };

    /****************** Check for existing email ****************************************/
    let userEmailExist = await tableName.findOne({ where: { email: params.email } });
    if (userEmailExist) {
      throw new Error(msg.EMAIL_ID_EXISTS);
    }

    await tableName.create(params);
    await propertyService.updateProperty(reqData.property_id, tenantDetails);
    return { message: "New account created successfully!" };
  } catch (err) {
    console.log(err);
    throw new Error(err.message);
  }
}

 public async signUp(params: any) {
  try {
    // Trim email and hash password
    params.email = params.email.trim();
    let tableName = User;
    const plainPassword = params.password;

    let passwordHash = await appUtils.bcryptPassword(params.password);
    params.password = passwordHash;

    // Check for valid role (owner or tenant)
    const validRoles = [2, 3]; // Replace with actual role IDs for owner and tenant
    if (!validRoles.includes(params.role_id)) {
      throw new Error("Invalid role. Only owner and tenant can sign up.");
    }

    // Check for existing email
    let userEmailExist = await tableName.findOne({ where: { email: params.email } });
    if (userEmailExist) {
      throw new Error("Email ID already exists.");
    }

    // Create new user
    const newUser = await tableName.create(params);

    // Create entry in the appropriate table based on role_id
    if (params.role_id === 2) { // Assuming role_id 2 is for Owner
      await Owner.create({
        user_id: newUser.id,
        ...params, // Spread user params into owner params
      });
    } else if (params.role_id === 3) { // Assuming role_id 3 is for Tenant
      await Tenant.create({
        user_id: newUser.id,
        ...params, // Spread user params into tenant params
      });
    }

    // If signup successful, trigger login automatically
    const loginParams = {
      body: {
        email: params.email,
        password: plainPassword, // Use plain password, as it's already hashed
      },
    };

    const signInResult = await this.signIn(loginParams);

    return {
      message: "New account created and logged in successfully!",
      token: signInResult.token, // Return the login token
      user: signInResult.UserData, // Optionally return user data
    };

  } catch (err) {
    console.log(err);
    throw new Error(err.message);
  }
}



    public async signIn(request: any) {
        try {
            if (_.isEmpty(request.body.email.trim()) || _.isEmpty(request.body.password)) {
                throw new Error(msg.REQUEST_VALIDATION_MESSAGE);
            }
            let query: any = {};

            query[Op.or] = [
                {
                    email: request.body.email.trim()
                }
            ]
            let attributes = ['id', 'name', 'email', 'phone_number', 'createdAt', 'updatedAt', 'password', 'role_id', 'image_url']
            let userExist = await User.findOne({
                where: query,
                attributes
            });
            if (_.isEmpty(userExist)) {
                throw new Error(msg.INVALID_EMAIL_USERNAME);
            }
            const validPassword = await appUtils.comparePassword(request.body.password, userExist.password);
            if (!validPassword) {
                throw new Error(msg.WRONG_PASSWORD);
            }
            let token = await helperFunction.generateAuthToken(userExist, '365d')
            return { UserData: userExist, token }
        }
        catch (error) {
            AppLogger.error('error in sigin', error);
            throw new Error(error.message);
        }
    }
   
   public async changePassword(userId: number, params: any) {
    try {
        let userExist = await User.findOne({ where: { id: userId } });
        if (!userExist) {
            throw new Error('User not found');
        }
        if (params.new_password !== params.confirm_password) {
            throw new Error('Passwords do not match');
        }
        let comparePassword = await appUtils.comparePassword(params.current_password, userExist.password);
        if (!comparePassword) {
            throw new Error('Current password does not match');
        }
        if (params.new_password === params.current_password) {
            throw new Error('New password cannot be the same as current password');
        }

        let passwordHash = await appUtils.bcryptPassword(params.new_password);
        let updateData = { password: passwordHash };
        await User.update(updateData, { where: { id: userId } });
        return { message: 'Password updated successfully' };

    } catch (error) {
        throw new Error(error.message);
    }
}
    /**************** DELETE MY ACCOUNT API ******************** */
    public async deleteMyAccount(params: any, user: any) {
        try {
            let userExist = await User.findOne({ where: { id: user.uid } });
            if (!userExist) {
                throw new Error(msg.USERNOTFOUND)
            }
            return User.destroy({ where: { id: user.uid } });
        } catch (error) {
            throw new Error(error)
        }
    }

        public async profileSetup(user: any, param: any) {
        let userInfo = await User.findOne({ where: { id: user.uid } })
        if (!userInfo) {
            throw new Error(msg.USERNOTFOUND)
        }
        if (param && typeof (param.addictionIds) == "string") {
            param.addictionIds = param.addictionIds.split(",")
        }
        let update = {
            ...param,
            profileSetupStep: constants.PROFILE_SETUP.profileInfo
        }
        if ((userInfo.profileSetup == constants.PROFILE_SETUP.profileInfo || update.profileSetup == constants.PROFILE_SETUP.profileInfo) && param.profilePic) {
            update.profilePic = param.profilePic
        }

        return User.update(update, { where: { id: user.uid }, returning: true, new: true })

    }


}







