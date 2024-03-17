import { AccountDetails } from "./../models/accountDetailsModel";
import { msg } from "../utils/message";

export class AccountDetailsService {

  public async createAccountDetails(data) {
    try {
      console.log("data---------", data)
      return await AccountDetails.create(data);
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async getAccountDetailsByUserId(userId) {
    try {
      return await AccountDetails.findOne({ where: { userId } });
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async updateAccountDetailsByUserId(userId, data) {
    try {
      const [updatedRowsCount, updatedRows] = await AccountDetails.update(data, {
        where: { userId },
        returning: true,
      });
      if (updatedRowsCount === 0) throw new Error('Account details not found');
      return updatedRows[0];
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async deleteAccountDetailsByUserId(userId) {
    try {
      const deletedRowCount = await AccountDetails.destroy({ where: { userId } });
      if (deletedRowCount === 0) throw new Error('Account details not found');
    } catch (error) {
      throw new Error(error.message);
    }
  }
}
