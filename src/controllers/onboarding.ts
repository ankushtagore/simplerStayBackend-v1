import { OnboardingService } from "../services/onboarding";
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { msg } from '../utils/message';


const onboardingService = new OnboardingService();
export class OnboardingController {

    /**
        * login API
        * @param req :['email','password']
        * @param res 
    */
    public async login(req: any, res: any) {
        try {
            const responseFromService = await onboardingService.signIn(req);
            appUtils.successRes(res, responseFromService, msg.LOGIN);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async SendforgotPasswordToken(req: any, res: any) {
        try {
            const responseFromService = await onboardingService.SendforgotPasswordToken(req.body);
            appUtils.successRes(res, responseFromService, msg.FORGOT_PASSWORD_URL);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async setNewPassword(req: any, res: any) {
        try {
            const responseFromService = await onboardingService.setNewPassword(req.body);
            appUtils.successRes(res, responseFromService, msg.PASSWORD_CHANGE_SUCCESS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async addSubadmin(req: any, res: any) {
        try {
            const responseFromService = await onboardingService.addSubAdmin(req.body);
            appUtils.successRes(res, responseFromService, msg.SUB_ADMIN_ADDED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    public async emailNotificationToUser(req: any, res: any) {
        try {
            const responseFromService = await onboardingService.emailNotificationToUser(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.NOTIFICATION_SENT);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async viewSubAdmin(req: any, res: any) {
        try {
            const responseFromService = await onboardingService.viewSubAdmin(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.SUB_AMDIN_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    public async deactivateSubAdmin(req: any, res: any) {
        try {
            const responseFromService = await onboardingService.deactivateSubAdmin(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.DEACTIVATE_SUB_ADMIN);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    public async deleteSubAdmin(req: any, res: any) {
        try {
            const responseFromService = await onboardingService.deleteSubAdmin(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.DELETE_SUB_ADMIN);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async subAdminList(req: any, res: any) {
        try {
            const responseFromService = await onboardingService.subAdminList(req.query);
            appUtils.successRes(res, responseFromService, msg.SUB_ADMIN_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

}