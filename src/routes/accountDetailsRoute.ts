import express from 'express';
import { AccountDetailsController } from '../controllers/accountDetailsController';
import * as auth from "../middleware/auth";

const accountDetailsController = new AccountDetailsController();
const accountDetailsRoute = express.Router();

accountDetailsRoute.post('/', auth.validateUserToken,  accountDetailsController.createAccountDetails);
accountDetailsRoute.get('/owner-id/:ownerId', auth.validateUserToken,  accountDetailsController.getAccountDetailsByUserId);
accountDetailsRoute.get('/', auth.validateUserToken,  accountDetailsController.getAccountDetailsByUserId);

accountDetailsRoute.put('/', auth.validateUserToken,  accountDetailsController.updateAccountDetailsByUserId);
accountDetailsRoute.delete('/:userId', auth.validateUserToken,  accountDetailsController.deleteAccountDetailsByUserId);

export default accountDetailsRoute;
