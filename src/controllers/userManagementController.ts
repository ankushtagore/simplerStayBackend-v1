import { UserManagementService } from "../services/userManagementService";

import { msg } from '../utils/message';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { ContentManagementService } from "../services/contentManagementService";

const userManagementService = new UserManagementService()
const contentManagementService = new ContentManagementService();

export class UserManagementController {

    public async userList(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.userList(req.query);
            appUtils.successRes(res, responseFromService, msg.USER_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async deleteUser(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.deleteUser(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.USER_DELETED_SUCCESSFULLY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async viewProfile(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.viewProfile(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.profile_fetched);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async activateOrDeActivate(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.activateOrDeActivate(req.query, req.user);
            if (responseFromService) {
                appUtils.successRes(res, responseFromService, msg.ACTIVATED);
            }
            else if (!responseFromService) {
                appUtils.successRes(res, responseFromService, msg.DEACTIVATED);
            }
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async userSignUp(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.signUp(req.body);
            appUtils.successRes(res, responseFromService, msg.OTP_SEND);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async resendOtp(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.resendOTP(req.body);
            appUtils.successRes(res, responseFromService, msg.OTP_SEND);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async verifyEmail(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.emailverify(req.body);
            appUtils.successRes(res, responseFromService, msg.OTP_VERIFIED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async verifyOtp(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.otpverify(req.body);
            appUtils.successRes(res, responseFromService, msg.OTP_VERIFIED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async signIn(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.signIn(req);
            appUtils.successRes(res, responseFromService, msg.LOGIN);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async SendforgotPasswordOTP(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.SendforgotPasswordOtp(req.body);
            appUtils.successRes(res, responseFromService, msg.OTP_SEND);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async SetNewPassword(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.setNewPassword(req.body);
            appUtils.successRes(res, responseFromService, msg.PASSWORD_CHANGE_SUCCESS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async SetNewAddress(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.addAddress(req.user, req.body);
            appUtils.successRes(res, responseFromService, msg.ADDRESS_ADD);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    
    public async getAddress(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.getAddress(req.user, req.query);
            appUtils.successRes(res, responseFromService, msg.ADDRESS_GET);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async clearAddress(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.clearAddress(req.user, req.body);
            appUtils.successRes(res, responseFromService, msg.ADDRESS_DELETE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    public async profileSetup(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.profileSetup(req.user, req.body)
            appUtils.successRes(res, responseFromService, msg.PROFILE_SETUP_DONE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    public async home(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.home(req.user, req.query)
            appUtils.successRes(res, responseFromService, msg.HOME_DATA);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    public async getTermsAndConditions(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.getTermAndCondition()
            appUtils.successRes(res, responseFromService, msg.TERMS_AND_CONDITION);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    public async getAboutUs(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.getAboutUs();
            appUtils.successRes(res, responseFromService, msg.ABOUT_US);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async getSoberDayQuotes(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.getSoberDayQuote();
            appUtils.successRes(res, responseFromService, msg.SOBER_DAY_QUOTE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async getPrivacyPolicy(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.getPrivacyPolicy();
            appUtils.successRes(res, responseFromService, msg.PRIVACY_POLICY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }

    public async deleteMyAccount(req: any, res: any) {
        try {
            const responseFromService = await userManagementService.deleteMyAccount(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.USER_DELETED_SUCCESSFULLY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }

    public async changePassword(req: any, res: any) {
        try {
            let responseFromService: any;
            responseFromService = await userManagementService.changePassword(req.body, req.user)
            appUtils.successRes(res, responseFromService, msg.PASSWORD_CHANGED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }



}