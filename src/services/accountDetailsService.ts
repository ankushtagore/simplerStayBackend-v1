import { AccountDetails } from "./../models/accountDetailsModel";
import { msg } from "../utils/message";

export class AccountDetailsService {

  public async createAccountDetails(data) {
    try {
      if (data.user_type === "tenant") {
        data.tenant_id = data.user_id
      }
       if (data.user_type === "owner") {
        data.owner_id = data.user_id
      }
      
      return await AccountDetails.create(data);
    } catch (error) {
      throw new Error(error.message);
    }
  }

async getAccountDetailsByUserId(userId) {
  try {
    console.log("userId--------", userId)
    const accountDetails = await AccountDetails.findAll({
      where: { user_id: userId }
    });
        console.log("userId-------nimmd- accountDetails", accountDetails)

    return accountDetails;
  } catch (error) {
    throw new Error('Error fetching account details');
  }
}

  public async updateAccountDetailsByUserId(user_id, data) {
    try {
      const [updatedRowsCount, updatedRows] = await AccountDetails.update(data, {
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
      const deletedRowCount = await AccountDetails.destroy({ where: { user_id } });
      if (deletedRowCount === 0) throw new Error('Account details not found');
    } catch (error) {
      throw new Error(error.message);
    }
  }
}
