import { AccountDetails } from "./../models/accountDetailsModel";
import { msg } from "../utils/message";
import { Rental } from "../models/rental";

export class AccountDetailsService {

  public async createAccountDetails(data) {
    try {
      if (data.user_type === "tenant") {
        data.tenant_id = data.user_id
      }
       if (data.user_type === "owner") {
        data.owner_id = data.user_id
      }
      
      return await Rental.create(data);
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async getAccountDetailsByUserId(user_id) {
    try {
      return await Rental.findOne({ where: { user_id} });
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async updateAccountDetailsByUserId(user_id, data) {
    try {
      const [updatedRowsCount, updatedRows] = await Rental.update(data, {
        where: { user_id },
        returning: true,
      });
      if (updatedRowsCount === 0) throw new Error('Account details not found');
      return updatedRows[0];
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async deleteAccountDetailsByUserId(user_id) {
    try {
      const deletedRowCount = await Rental.destroy({ where: { user_id } });
      if (deletedRowCount === 0) throw new Error('Account details not found');
    } catch (error) {
      throw new Error(error.message);
    }
  }
}
