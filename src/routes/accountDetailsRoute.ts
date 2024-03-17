import express from 'express';
import { AccountDetailsController } from '../controllers/accountDetailsController';

const accountDetailsController = new AccountDetailsController();
const accountDetailsRoute = express.Router();

accountDetailsRoute.post('/', accountDetailsController.createAccountDetails);
accountDetailsRoute.get('/:userId', accountDetailsController.getAccountDetailsByUserId);
accountDetailsRoute.put('/:userId', accountDetailsController.updateAccountDetailsByUserId);
accountDetailsRoute.delete('/:userId', accountDetailsController.deleteAccountDetailsByUserId);

export default accountDetailsRoute;
