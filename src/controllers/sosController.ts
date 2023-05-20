
import { SosService } from '../services/propertyService';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { msg } from '../utils/message';


const sosService = new SosService;

export class SosController {


    public async sosMessagelist(req: any, res: any) {
        try {
            const responseFromService = await sosService.soslist(req.query, constants.SOS_TYPE.message);
            appUtils.successRes(res, responseFromService, msg.SOS_MEESAGE_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async sosDetail(req: any, res: any) {
        try {

            const responseFromService = await sosService.sosMessageDetails(req.query);
            appUtils.successRes(res, responseFromService, msg.SOS_FETCHED);

        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async sosPostlist(req: any, res: any) {
        try {
            const responseFromService = await sosService.soslist(req.query, constants.SOS_TYPE.post);
            appUtils.successRes(res, responseFromService, msg.SOS_POST_ADDED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async addSosPost(req: any, res: any) {
        try {
            const responseFromService = await sosService.addSosPost(req.user, req.body);
            appUtils.successRes(res, responseFromService, msg.SOS_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async speakToCounsellor(req: any, res: any) {
        try {
            const responseFromService = await sosService.speakToCounsellor(req.user, req.body);
            appUtils.successRes(res, responseFromService, msg.SOS_MESSAGE_ADDED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


}