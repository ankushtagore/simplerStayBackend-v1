import {AccountDetailsService} from '../services/accountDetailsService';
const accountDetailsService = new AccountDetailsService();

export class AccountDetailsController {

  public async createAccountDetails(req, res) {
    try {
      req.body.user_id = req.user.user_id
      const accountDetails = await accountDetailsService.createAccountDetails(req.body);
      res.status(201).json(accountDetails);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

 public async getAccountDetailsByUserId(req, res) {
  try {
    const userId = req.user.user_id;
    console.log(   "userId     accountDetails",userId)

    const accountDetails = await accountDetailsService.getAccountDetailsByUserId(userId);
    console.log("accountDetails",accountDetails)
    if (!accountDetails || accountDetails.length === 0) {
      return res.status(404).json({ message: 'Account details not found' });
    }

    res.status(200).json(accountDetails);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

  public async updateAccountDetailsByUserId(req, res) {
    try {
      const { userId } = req.params;
      const updatedAccountDetails = await accountDetailsService.updateAccountDetailsByUserId(userId, req.body);
      res.status(200).json(updatedAccountDetails);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  public async deleteAccountDetailsByUserId(req, res) {
    try {
      const { userId } = req.params;
      await accountDetailsService.deleteAccountDetailsByUserId(userId);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}
