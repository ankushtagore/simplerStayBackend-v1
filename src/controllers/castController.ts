
import { castServices } from '../services/castService';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { msg } from '../utils/message';


const castService = new castServices;

export class Castcontroller {

    public async castList(req: any, res: any) {
        try {
            const responseFromService = await castService.castList(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.CAST_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    public async addCast(req: any, res: any) {
        try {
            const responseFromService = await castService.addCast(req.body);
            appUtils.successRes(res, responseFromService, msg.CAST_ADDED_SUCCESSFULLY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async requestCastList(req: any, res: any) {
        try {
            const responseFromService = await castService.requestCastList(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.CAST_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async deleteCast(req: any, res: any) {
        try {
            const responseFromService = await castService.deleteCast(req.query);
            appUtils.successRes(res, responseFromService, msg.CAST_DELETED_SUCCESSFULLY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async updateStatus(req: any, res: any) {
        try {
            const responseFromService = await castService.updateStatus(req.query);
            appUtils.successRes(res, responseFromService, msg.CAST_STATUS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async updateVerification(req: any, res: any) {
        try {
            const responseFromService = await castService.updateVerification(req.body);
            appUtils.successRes(res, responseFromService, msg.CAST_VERIFICATION);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }




}