import { HomeScreenService } from '../services/homeScreenService';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { msg } from '../utils/message';

const homeScreenService = new HomeScreenService;

export class HomeScreenController {

    public async home(req: any, res: any) {
        try {
            const responseFromService = await homeScreenService.home(req.user)
            appUtils.successRes(res,responseFromService , msg.HOME_DATA);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async dailyCheckin(req: any, res: any) {
        try {
            await homeScreenService.dailyCheckinHistory(req.user,req.body)
            const UpdateProfileTags = await homeScreenService.UpdateProfileTags(req.user,req.body)

            appUtils.successRes(res,UpdateProfileTags, msg.CHECKIN_COMPLETE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async dailyCheckinQuestions(req: any, res: any) {
        try {
            const resp = await homeScreenService.dailyCheckinQuestions(req.query)

            appUtils.successRes(res,resp, msg.CHECK_IN_QUESTIONS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
}
