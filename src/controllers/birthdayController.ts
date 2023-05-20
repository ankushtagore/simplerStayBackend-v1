import {  BirthdayManagementService} from "../services/birthdayService";

import { msg } from '../utils/message';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';

const birthdayManagementService = new BirthdayManagementService()

export class BirthdayManagementController {

    /** wish birthday
    * @param req :['idPostedTo','message']
    * @param res
    */
    public async wishBirthday(req: any, res: any) {
        try {
            const responseFromService = await birthdayManagementService.wishBirthday(req.body,req.user);
            appUtils.successRes(res, responseFromService, msg.BIRTHDAY_WISH);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** Delete Birthday  API
    * @param req :['id']
    * @param res
    */
    public async deleteBirthday(req: any, res: any) {
        try {
            const responseFromService = await birthdayManagementService.deleteBirthday(req.body,req.user);
            appUtils.successRes(res, responseFromService, msg.BIRTHDAY_DELETE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** User/content creator timeline  Birthday  API
    * @param req :['page','page_size']
    * @param res
    */
    public async timelineBirthday(req: any, res: any) {
        try {
            const responseFromService = await birthdayManagementService.timelineBirthday(req.query,req.user);
            appUtils.successRes(res, responseFromService, msg.BIRTHDAY_TIMELINE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
}