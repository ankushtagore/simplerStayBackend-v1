import { msg } from '../utils/message';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { UserRecentSearchManagementService } from "../services/userRecentSearchService";

const searchManagementService = new UserRecentSearchManagementService()

export class UserRecentSearchManagementController {

    public async addRecentSearch(req: any, res: any) {
        try {
            const responseFromService = await searchManagementService.addNewSearch(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.RECENT_SEARCH_ADD);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async recentSearchlist(req: any, res: any) {
        try {
            const responseFromService = await searchManagementService.recentSearchlist(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.RECENT_SEARCH_LIST);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async clearRecentSearchlist(req: any, res: any) {
        try {
            const responseFromService = await searchManagementService.clearRecentSearchlist(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.RECENT_SEARCH_CLEAR);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async searchlistByModel(req: any, res: any) {
        try {
            const responseFromService = await searchManagementService.searchlistByModel(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.SEARCH_LIST);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async searchProfileContent(req: any, res: any) {
        try {
            const responseFromService = await searchManagementService.searchProfileContent(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.PROFILE_CONTENTS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
}