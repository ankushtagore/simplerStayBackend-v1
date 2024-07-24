// import { OnboardingService } from "../services/onboarding";
// import * as constants from '../utils/constant';
// import * as appUtils from '../utils/appUtils';
// import { msg } from '../utils/message';


// const onboardingService = new OnboardingService();
// export class OnboardingController {

//     /**
//         * login API
//         * @param req :['email','password']
//         * @param res 
//     */
//     public async login(req: any, res: any) {
//         console.log(req)
//         try {
//             const responseFromService = await onboardingService.signIn(req);
//             appUtils.successRes(res, responseFromService, msg.LOGIN);
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code);
//         }
//     }

//     public async SendforgotPasswordToken(req: any, res: any) {
//         try {
//             const responseFromService = await onboardingService.SendforgotPasswordToken(req.body);
//             appUtils.successRes(res, responseFromService, msg.FORGOT_PASSWORD_URL);
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code);
//         }
//     }

//     public async setNewPassword(req: any, res: any) {
//         try {
//             const responseFromService = await onboardingService.setNewPassword(req.body);
//             appUtils.successRes(res, responseFromService, msg.PASSWORD_CHANGE_SUCCESS);
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code);
//         }
//     }


// }