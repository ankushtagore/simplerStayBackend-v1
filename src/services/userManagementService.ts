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
export class UserManagementService {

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



}








 // public async SendforgotPasswordOtp(body: any) {
    //     try {
    //         let query: any = {};
    //         body.userType = Number(body.userType);
    //         if (body.userType == constants.ROLE.contentCreater) {
    //             query.role_id = { [Op.contains]: [constants.ROLE.contentCreater] };
    //         }
    //         else if (body.userType == constants.ROLE.counselor) {
    //             query.role_id = { [Op.contains]: [constants.ROLE.counselor] }
    //         }
    //         else {
    //             query.role_id = { [Op.contains]: [constants.ROLE.user] }
    //         }
    //         query.email = body.email.trim();
    //         query.isCompleted = true;
    //         let userDetails = await User.findOne({ where: query });
    //         if (!userDetails) {
    //             throw new Error(msg.USERNOTFOUND)
    //         }
    //         let otp = appUtils.generateRandom(4);
    //         let result = await User.update({ otp: otp, emailOtpExpiry: Date.now() + 150000 }, { where: query })
    //         if (result) {
    //             const mailParams = <any>{};
    //             mailParams.to = body.email;
    //             mailParams.html = `Hi ${userDetails.name}
    //          <br> OTP to reset your password is ${otp} <br>
    //          <br> Please Note: For security purposes, th  is link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.
    //          `;
    //             mailParams.subject = "Reset Password Request";
    //             mailParams.name = "SOBER"
    //             await helperFunction.sendEmail(mailParams)
    //         }
    //     } catch (error) {
    //         AppLogger.error("error in sending otp for forgot password", JSON.stringify(error));
    //         throw new Error(error)
    //     }

    // }
    // public async setNewPassword(params: any) {
    //     try {
    //         let query: any = {};
    //         params.userType = Number(params.userType);
    //         if (params.userType == constants.ROLE.contentCreater) {
    //             query.role_id = { [Op.contains]: [constants.ROLE.contentCreater] };
    //         }
    //         else if (params.userType == constants.ROLE.counselor) {
    //             query.role_id = { [Op.contains]: [constants.ROLE.counselor] }
    //         }
    //         else {
    //             query.role_id = { [Op.contains]: [constants.ROLE.user] };
    //         }
    //         query.email = params.email.trim();
    //         query.isCompleted = true;
    //         let userDetail;
    //         let comparePassword = params.password === params.confirm_Password;
    //         if (comparePassword) {
    //             userDetail = await User.findOne({ where: query })
    //             if (!userDetail) {
    //                 throw new Error(msg.USERNOTFOUND)
    //             }
    //             if (userDetail.emailOtpExpiry) {
    //                 if (Date.now() > Number(userDetail.emailOtpExpiry))
    //                     throw new Error(msg.ERROR_OTP_EXPIRED);
    //                 if (params.otp != userDetail.otp)
    //                     throw new Error(msg.INVALID_OTP);
    //                 if (userDetail.otp == params.otp) {
    //                     const validPassword = await appUtils.comparePassword(params.password, userDetail.password);
    //                     if (validPassword)
    //                         throw new Error(msg.CURRENT_PASSWORD_ALREADY_USED);
    //                     let passwordhash = await appUtils.bcryptPassword(params.password);
    //                     let result = await User.update({ password: passwordhash, otp: null, emailOtpExpiry: null }, { where: query });
    //                     return result
    //                 }
    //             }
    //             else {
    //                 throw new Error(msg.ERROR_OTP_EXPIRED);
    //             }
    //         }
    //         else {
    //             throw new Error(msg.SAME_PASSWORD);
    //         }
    //     }
    //     catch (err) {
    //         throw new Error(err.message);
    //     }
    // }



        // public async home(user: any, param: any) {
    //     if (user.role_id == constants.ROLE.counselor)
    //         throw new Error(msg.UNAUTHORISED_ACCOUNT);
    //     /****************************Variable declarations ***********************************/
    //     param.type = Number(param.type);
    //     let month = moment().month() + 1;
    //     let today = moment().date();

    //     /************ Finding records of users who have birthday today************** */
    //     let [offset, limit] = appUtils.pagination(param.page, param.page_size);
    //     if (param.type === 1) {
    //         let rawCoustomerBirthdayQuery = `SELECT "users"."id", "name", "profilePic", 
    //     (date_part('year', CURRENT_DATE::date) - date_part('year', "soberDate")) * 12 +
    //     (date_part('month', CURRENT_DATE::date) - date_part('month',"soberDate")) as noOfMonths,
    //     "soberDate" ,"support"."send_by_role"  FROM "users" AS "users"
    //     LEFT OUTER JOIN "support" AS "support" ON "users"."id" = "support"."send_to" AND "support"."send_by" = ${user.uid}
    //     WHERE ("users"."isCompleted" = true AND "users"."id" != ${user.uid} AND EXTRACT(Month from "soberDate")=(${month}) AND EXTRACT(Day from "soberDate")=(${today})) AND "support"."send_by_role" IS NOT NULL ORDER BY "users"."name" LIMIT ${limit} OFFSET ${offset}`;
    //         let birthdays: any = await sequelize.query(rawCoustomerBirthdayQuery,
    //             { type: QueryTypes.SELECT });
    //         return birthdays;
    //     }
    //     /**************************other Birthday List **************************/
    //     if (param.type === 2) {
    //         let rawCoustomerBirthdayQuery = `SELECT "users"."id", "name", "profilePic", 
    //         (date_part('year', CURRENT_DATE::date) - date_part('year', "soberDate")) * 12 +
    //         (date_part('month', CURRENT_DATE::date) - date_part('month',"soberDate")) as noOfMonths,
    //         "soberDate" ,"support"."send_by_role"  FROM "users" AS "users"
    //         LEFT OUTER JOIN "support" AS "support" ON "users"."id" = "support"."send_to" AND "support"."send_by" = ${user.uid}
    //         WHERE ("users"."isCompleted" = true AND "users"."id" != ${user.uid} AND EXTRACT(Month from "soberDate")=(${month}) AND EXTRACT(Day from "soberDate")=(${today})) AND "support"."send_by_role" IS NULL ORDER BY "users"."name" LIMIT ${limit} OFFSET ${offset}`;
    //         let birthdays: any = await sequelize.query(rawCoustomerBirthdayQuery,
    //             { type: QueryTypes.SELECT });
    //         return birthdays
    //     }
    // }

       // public async resendOTP(params: any) {
    //     let query: any = {};
    //     query.email = params.email;
    //     params.userType = Number(params.userType)
    //     if (params.userType == constants.ROLE.contentCreater) {
    //         query.role_id = { [Op.contains]: [constants.ROLE.contentCreater] };
    //     }
    //     else if (params.userType == constants.ROLE.counselor) {
    //         query.role_id = { [Op.contains]: [constants.ROLE.counselor] }
    //     }
    //     else {
    //         query.role_id = { [Op.contains]: [constants.ROLE.user] }
    //     }
    //     let user = await User.findOne({ where: query });
    //     if (_.isEmpty(user)) {
    //         throw new Error(msg.INVALID_EMAIL);
    //     }
    //     let otp = appUtils.generateRandom(4);
    //     await User.update({ otp: otp, emailOtpExpiry: Date.now() + 150000 }, { where: query });
    //     if (params.email) {
    //         const mailParams = <any>{};
    //         mailParams.to = params.email;
    //         mailParams.html = `
    //      Your OTP for verification is ${otp}
    //      <br> Please Note: For security purposes, this link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.
    //      `;
    //         mailParams.subject = "Verify Email";
    //         mailParams.name = "SOBER"
    //         AppLogger.debug("email", JSON.stringify(mailParams));
    //         await helperFunction.sendEmail(mailParams);
    //     }
    // }
    // public async emailverify(params: any) {
    //     try {
    //         let query: any = {};
    //         params.userType = Number(params.userType)
    //         if (params.userType == constants.ROLE.contentCreater) {
    //             query.role_id = { [Op.contains]: [constants.ROLE.contentCreater] };
    //         }
    //         else if (params.userType == constants.ROLE.counselor) {
    //             query.role_id = { [Op.contains]: [constants.ROLE.counselor] }
    //         }
    //         else {
    //             query.role_id = { [Op.contains]: [constants.ROLE.user] }
    //         }
    //         query.email = params.email.trim();
    //         let user = await User.findOne({ where: query });
    //         if (_.isEmpty(user)) {
    //             throw new Error(msg.INVALID_EMAIL);
    //         }
    //         if (user.isEmailVerified === true)
    //             throw new Error(msg.EMAIL_ALREADY_VERIFIED);
    //         if (user.emailOtpExpiry && params.otp) {
    //             if (Date.now() > Number(user.emailOtpExpiry))
    //                 throw new Error(msg.ERROR_OTP_EXPIRED);
    //             if (params.otp == user.otp) {
    //                 await User.update({ isEmailVerified: true, otp: null, emailOtpExpiry: null, isCompleted: true }, { where: query });
    //                 let userFinalData = await User.findOne({ where: query });
    //                 let token = await helperFunction.generateAuthToken(userFinalData, params.userType || constants.ROLE. , '7d')
    //                 return { userFinalData, token };
    //             }
    //             else
    //                 throw new Error(msg.INVALID_OTP);
    //         }
    //         else
    //             throw new Error(msg.INVALID_OTP);
    //     }
    //     catch (err) {
    //         AppLogger.error("error in email verify", JSON.stringify(err));
    //         throw new Error(err.message);
    //     }
    // }
    // public async otpverify(params: any) {
    //     try {
    //         let query: any = {};

    //         params.userType = Number(params.userType);
    //         if (params.userType == constants.ROLE.contentCreater) {
    //             query.role_id = { [Op.contains]: [constants.ROLE.contentCreater] };
    //         }
    //         else if (params.userType == constants.ROLE.counselor) {
    //             query.role_id = { [Op.contains]: [constants.ROLE.counselor] }
    //         }
    //         else {
    //             query.role_id = { [Op.contains]: [constants.ROLE.user] }
    //         }
    //         query.email = params.email.trim();
    //         let user = await User.findOne({ where: query });
    //         if (_.isEmpty(user)) {
    //             throw new Error(msg.INVALID_EMAIL);
    //         }
    //         if (user.emailOtpExpiry && params.otp) {
    //             if (Date.now() > Number(user.emailOtpExpiry))
    //                 throw new Error(msg.ERROR_OTP_EXPIRED);
    //             if (params.otp == user.otp) {
    //                 return {}
    //             }
    //             else
    //                 throw new Error(msg.INVALID_OTP);
    //         }
    //         else
    //             throw new Error(msg.INVALID_OTP);
    //     }
    //     catch (err) {
    //         AppLogger.error("error in otp verify for sign up", JSON.stringify(err));
    //         throw new Error(err.message);
    //     }
    // }