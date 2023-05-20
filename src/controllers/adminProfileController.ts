
import { AdminProfileServices } from '../services/adminProfileService';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { msg } from '../utils/message';


const adminProfileServices = new AdminProfileServices;

export class AdminProfileController {

    public async viewProfile(req: any, res: any) {
        try {
            const responseFromService = await adminProfileServices.viewProfile(req.user);
            appUtils.successRes(res, responseFromService, msg.profile_fetched);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async updateProfile(req: any, res: any) {
        try {
            const responseFromService = await adminProfileServices.updateProfile(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.PROFILE_UPDATED_SUCCESSFULLY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async changePassword(req: any, res: any) {
        try {
            const responseFromService = await adminProfileServices.changePassword(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.PASSWORD_CHANGED_SUCCESSFULLY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


}