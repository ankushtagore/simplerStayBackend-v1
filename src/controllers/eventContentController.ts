import { EventContentService } from "../services/eventContentService";

import { msg } from '../utils/message';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';

const eventContentService = new EventContentService();

export class EventContentController {


    public async eventList(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.eventList(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.EVENT_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async eventHistory(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.eventHistory(req.query);
            appUtils.successRes(res, responseFromService, msg.EVENT_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }



    public async viewEvent(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.viewEvent(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.EVENT_DETAILS_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async contentList(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.contentList(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.CONTENT_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async deleteContent(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.deleteContent(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.CONTENT_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async viewContent(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.viewContent(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.CONTENT_DETAILS_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async paidFreeContent(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.paidFreeContent(req.query);
            if (responseFromService) {
                appUtils.successRes(res, "", msg.CONTENT_PAID);
            }
            else if (!responseFromService) {
                appUtils.successRes(res, "", msg.CONTENT_FREE);
            }
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async eventNotify(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.eventNotify(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.NOTIFICATION_SENT);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async contentNotify(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.contentNotify(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.NOTIFICATION_SENT);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async deleteEvent(req: any, res: any) {
        try {
            const responseFromService = await eventContentService.deleteEvent(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.EVENT_DELETED_SUCCESS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


}