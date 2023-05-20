import { contentCreatorService } from "../services/contentCreatorService";

import { msg } from '../utils/message';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';

const ContentCreatorService = new contentCreatorService()

export class contentCreatorController {

    public async deleteCounselor(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.deleteCounselor(req.params);
            appUtils.successRes(res, responseFromService, msg.CONTENT_CREATOR_DELETED_SUCCESSFULLY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async updateStatus(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.updateStatus(req.query);
            appUtils.successRes(res, responseFromService, msg.CONTENT_CREATOR_STATUS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async counselorlist(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.counselorlist(req.query);
            appUtils.successRes(res, responseFromService, msg.CONTENT_CREATOR_LIST_FETCEHD);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async counselorRequestlist(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.counselorRequestlist(req.query);
            appUtils.successRes(res, responseFromService, msg.CONTENT_CREATOR_REQUEST_LIST);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async counselorRequestlistStatus(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.counselorRequestlistStatus(req.query);
            if (responseFromService) {
                appUtils.successRes(res, responseFromService, msg.CONTENT_CREATOR_REQUEST_ACCEPTED_SUCCESSFULLY);
            }
            else if (!responseFromService) {
                appUtils.successRes(res, responseFromService, msg.CONTENT_CREATOR_REQUEST_REJECTED_SUCCESSFULLY);
            }
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async contentCreatorProfile(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.contentCreatorProfile(req.params);
            appUtils.successRes(res, responseFromService, msg.profile_fetched);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async activateDeActivate(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.activateDeActivate(req.query);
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

    public async contentCreatorProfileRequest(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.contentCreatorProfileRequest(req.params);
            appUtils.successRes(res, responseFromService, msg.CONTENT_CREATOR_PROFILE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async contentCreatorEvent(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.contentCreatorEvent(req.query);
            appUtils.successRes(res, responseFromService, msg.EVENT_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async contentCreatorContent(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.contentCreatorContent(req.query);
            appUtils.successRes(res, responseFromService, msg.CONTENT_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async profileSetup(req: any, res: any) {
        try {
            const responseFromService = await ContentCreatorService.profileSetup(req.user, req.body)
            appUtils.successRes(res, responseFromService, msg.PROFILE_SETUP_DONE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

}