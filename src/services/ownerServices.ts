import { Owner } from "../models/ownerModel";
import { User } from "../models/user";
import { msg } from "../utils/message";
import * as appUtils from "./../utils/appUtils"
import * as helperFunction from "../utils/helperFunction"
const Sequelize = require('sequelize');
import _ from 'lodash';


export class OwnerService {


public async addOrUpdateOwnerDetails(params: any) {
    try {
        // Trim email if it exists
        if (params.email) {
            params.email = params.email.trim();
        }
        const tableName = Owner;
        // Check if an owner with the given user_id already exists
        const existingOwner = await tableName.findOne({ where: { user_id: params.user_id } });
        // if (existingOwner) {
        //     // Update the existing owner
        //     await tableName.update(params, { where: { user_id: params.user_id } });
        //     return { message: "Owner details updated successfully!" };
        // } else {
            // Create a new owner
            if (params.email) {
                // Check for existing email only when creating a new record
                const userEmailExist = await tableName.findOne({ where: { email: params.email } });
                if (userEmailExist) {
                    throw new Error(msg.EMAIL_ID_EXISTS);
                }
            }
            await tableName.create(params);
            return { message: existingOwner ? "Owner Details Updated" : "New owner account created successfully!" };
        
    } catch (err) {
        console.error(err);
        throw new Error(err.message);
    }
}
  public async signIn(params: any) {
    try {
      params.email = params.email.trim();
      helperFunction.sendEmail('a')
      // Check if user exists with the provided email
      const user = await User.findOne({ where: { email: params.email, status: 1 } });
      if (!user) {
        throw new Error('User not found');
      }

      // Compare the provided password with the stored hashed password
      const isPasswordValid = await appUtils.comparePassword(params.password, user.password);
      if (!isPasswordValid) {
        throw new Error('Wrong password');
      }

      // Sign in successful
      let token = await helperFunction.generateAuthToken(user, '365d')
      return { message: 'Sign in successful!', userDetail: { name: user.name, email: user.email, token, userId: user.id } };
    } catch (err) {
      throw new Error(err.message);
    }
  }


public async getOwner(ownerId: any) {
    try {
        const owner = await Owner.findOne({
            where: { user_id: ownerId },
            order: [['createdAt', 'DESC']],
        });
        if (!owner) {
            throw new Error('Owner not found');
        }
        return owner;
    } catch (error) {
        console.error(error);
        throw new Error('Failed to fetch owner');
    }
}


  public async getAllOwners() {
    try {
      const owners = await User.findOne({
        where: { role_id: 2 }
      });

      return owners;
    } catch (error) {
      throw new Error('Failed to fetch owners');
    }
  }

  public async getOwnerBySenderId(propertyId, ownerId) {
    try {
      const whereCondition = {};
      const parameters = [
        { key: 'property_id', value: propertyId },
        { key: 'owner_id', value: ownerId }
      ];

      parameters.forEach(param => {
        if (param.value) {
          whereCondition[param.key] = param.value;
        }
      });

      const owner = await User.findAll({
        where: whereCondition
      });

      if (!owner || owner.length === 0) {
        throw new Error("Owner not found");
      }

      return owner;
    } catch (error) {
      throw new Error("Failed to fetch Owners");
    }
  }


  public async updateOwner(ownerId, ownerData: any) {
    try {
      const owner = await Owner.findByPk(ownerId);
      if (!owner) {
        throw new Error('Owner not found');
      }
      await owner.update(ownerData);
      return owner;
    } catch (error) {
      throw new Error('Failed to update owner');
    }
  }

  public async deleteOwner(ownerId) {
    try {
      const owner = await Owner.findByPk(ownerId);
      if (!owner) {
        throw new Error('Owner not found');
      }
      await owner.destroy();
      return { message: 'Owner deleted successfully' };
    } catch (error) {
      throw new Error('Failed to delete owner');
    }
  }
}
