import { AccountDetails } from "./../models/accountDetailsModel";
import { msg } from "../utils/message";
const { Op } = require("sequelize");

export class AccountDetailsService {
  public async createAccountDetails(data) {
    try {
      if (data.user_type === "tenant") {
        data.tenant_id = data.user_id;
      }
      if (data.user_type === "owner") {
        data.owner_id = data.user_id;
      }

      return await AccountDetails.create(data);
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async getAccountDetailsByUserId(userId: number) {
    try {
      // if (!Number.isInteger(userId) || userId <= 0) {
      //   throw new Error('Invalid user ID');
      // }
      // Fetch only the latest account details
      const accountDetails = await AccountDetails.findOne({
        where: { user_id: userId },
        order: [["updatedAt", "DESC"]],
        // attributes: ['*'] // Adjust attributes as necessary
      });

      // if (!accountDetails) {
      //   throw new Error('Account details not found');
      // }

      return accountDetails;
    } catch (error) {
      console.error(
        `Error fetching account details for user ID ${userId}: ${error.message}`
      );
      throw new Error("Error fetching account details");
    }
  }

  public async updateAccountDetailsByUserId(user_id, data) {
    try {
      // Try to update existing details
      const [updatedRowsCount, updatedRows] = await AccountDetails.update(
        data,
        {
          where: { user_id },
          returning: true,
        }
      );

      if (updatedRowsCount === 0) {
        // If no rows were updated, try to create new details
        const [accountDetails, created] = await AccountDetails.findOrCreate({
          where: { user_id },
          defaults: data,
        });
        return {
          message: "Details updated successfully",
          status: "active",
          accountDetails,
        };
      } else {
        // If rows were updated, return the updated row
        return updatedRows[0];
      }
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async deleteAccountDetailsByUserId(user_id) {
    try {
      const deletedRowCount = await AccountDetails.destroy({
        where: { user_id },
      });
      if (deletedRowCount === 0) throw new Error("Account details not found");
    } catch (error) {
      throw new Error(error.message);
    }
  }
}
