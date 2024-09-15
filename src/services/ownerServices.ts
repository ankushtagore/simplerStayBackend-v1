import { Owner } from "../models/ownerModel";
import { User } from "../models/user";
import { msg } from "../utils/message";
import * as appUtils from "./../utils/appUtils";
import * as helperFunction from "../utils/helperFunction";
const Sequelize = require("sequelize");
import _ from "lodash";
import { sequelize } from "../connection";

export class OwnerService {
  public async addOrUpdateOwnerDetails(params: any) {
    try {
      if (params.email) {
        params.email = params.email.trim();
      }

      const tableName = Owner;
      const existingOwner = await tableName.findOne({
        where: { user_id: params.user_id },
      });

      if (existingOwner) {
        // Update the existing owner
        await tableName.update(params, { where: { user_id: params.user_id } });
        const updatedOwner = await tableName.findOne({
          where: { user_id: params.user_id },
        });
        return {
          message: "Owner details updated successfully!",
          data: updatedOwner,
        };
      } else {
        // Create a new owner
        if (params.email) {
          // Check for existing email only when creating a new record
          const userEmailExist = await tableName.findOne({
            where: { email: params.email },
          });
          if (userEmailExist) {
            throw new Error(msg.EMAIL_ID_EXISTS);
          }
        }
        const newOwner = await tableName.create(params);
        return {
          message: "New owner account created successfully!",
          data: newOwner,
        };
      }
    } catch (err) {
      console.error(err);
      throw new Error(err.message);
    }
  }

  public async signIn(params: any) {
    try {
      params.email = params.email.trim();
      helperFunction.sendEmail("a");
      // Check if user exists with the provided email
      const user = await User.findOne({
        where: { email: params.email, status: 1 },
      });
      if (!user) {
        throw new Error("User not found");
      }

      // Compare the provided password with the stored hashed password
      const isPasswordValid = await appUtils.comparePassword(
        params.password,
        user.password
      );
      if (!isPasswordValid) {
        throw new Error("Wrong Email or Password");
      }

      // Sign in successful
      let token = await helperFunction.generateAuthToken(user, "365d");
      return {
        message: "Sign in successful!",
        userDetail: {
          name: user.name,
          email: user.email,
          token,
          userId: user.id,
        },
      };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  public async getOwner(ownerId: any) {
    try {
      const owner = await Owner.findOne({
        where: { user_id: ownerId },
        order: [["updatedAt", "DESC"]],
      });
      if (!owner) {
        throw new Error("Owner not found");
      }
      return owner;
    } catch (error) {
      console.error(error);
      throw new Error("Failed to fetch owner");
    }
  }

  public async getAllOwners() {
    try {
      const owners = await User.findOne({
        where: { role_id: 2 },
      });

      return owners;
    } catch (error) {
      throw new Error("Failed to fetch owners");
    }
  }

  public async getOwnerBySenderId(propertyId, ownerId) {
    try {
      const whereCondition = {};
      const parameters = [
        { key: "property_id", value: propertyId },
        { key: "owner_id", value: ownerId },
      ];

      parameters.forEach((param) => {
        if (param.value) {
          whereCondition[param.key] = param.value;
        }
      });

      const owner = await User.findAll({
        where: whereCondition,
      });

      if (owner || owner.length < 0) {
        return owner;
      }
      throw new Error("Owner not found");
    } catch (error) {
      throw new Error("Failed to fetch Owners");
    }
  }

  public async updateOwner(userId: number, ownerData: any) {
    const transaction = await sequelize.transaction();

    try {
      // Find the owner by userId
      const owner = await Owner.findOne({
        where: { user_id: userId },
        transaction,
      });

      if (!owner) {
        throw new Error("Owner not found for the given user");
      }

      // Update the owner data
      await owner.update(ownerData, { transaction });

      // Find the associated user record by owner ID (from the owner record found above)
      const user = await User.findByPk(userId, { transaction });

      if (user) {
        // Update the user record if found
        await user.update(ownerData, { transaction });
      } else {
        // Handle case where user is not found, if needed
        throw new Error("Associated user not found");
      }

      // Commit the transaction if all operations are successful
      await transaction.commit();
      return { owner, user }; // Return both owner and user for further use if necessary
    } catch (error) {
      // Rollback the transaction if anything goes wrong
      await transaction.rollback();
      throw new Error(`Failed to update owner and user: ${error.message}`);
    }
  }

  public async deleteOwner(ownerId) {
    try {
      const owner = await Owner.findByPk(ownerId);
      if (!owner) {
        throw new Error("Owner not found");
      }
      await owner.destroy();
      return { message: "Owner deleted successfully" };
    } catch (error) {
      throw new Error("Failed to delete owner");
    }
  }
}
