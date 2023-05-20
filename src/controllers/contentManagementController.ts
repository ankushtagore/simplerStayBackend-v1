import { ContentManagementService } from "../services/contentManagementService";
import { msg } from '../utils/message';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';


const contentManagementService = new ContentManagementService();

export class ContentManagementController {

    public async privacyPolicy(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.privacyPolicy(req.body);
            appUtils.successRes(res, responseFromService, msg.UPDATED_PRIVACY_POLICY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async aboutUs(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.aboutUs(req.body);
            appUtils.successRes(res, responseFromService, msg.UPDATED_ABOUT_US);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async termAndCondition(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.termAndCondition(req.body);
            appUtils.successRes(res, responseFromService, msg.UPDATED_TERMS_AND_CONDITION);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async soberDayQuotes(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.soberDayQuote(req.body);
            appUtils.successRes(res, responseFromService, msg.UPDATED_SOBER_DAY_QUOTE);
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

    public async getAboutUs(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.getAboutUs();
            appUtils.successRes(res, responseFromService, msg.ABOUT_US);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }


    public async getTermAndCondition(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.getTermAndCondition();
            appUtils.successRes(res, responseFromService, msg.TERMS_AND_CONDITION);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }

    public async getSoberDaysQuote(req: any, res: any) {

        try {
            const responseFromService = await contentManagementService.getSoberDayQuote();
            appUtils.successRes(res, responseFromService, msg.SOBER_DAY_QUOTE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }

    public async deletePrivacyPolicy(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.deleteContent("privacyPolicy");
            appUtils.successRes(res, responseFromService, msg.DELETED_PRIVACY_POLICY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }

    public async deleteAboutUs(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.deleteContent("aboutUs");
            appUtils.successRes(res, responseFromService, msg.DELETED_ABOUT_US);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }


    public async deleteTermsAndCondition(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.deleteContent("termAndCondition")
            appUtils.successRes(res, responseFromService, msg.DELETED_TERMS_AND_CONDITION);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }
    public async deleteSoberDayQuote(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.deleteContent("soberDayQuote");
            appUtils.successRes(res, responseFromService, msg.DELETED_SOBER_DAY_DELETED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }

    public async addTag(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.addTag(req.body);
            appUtils.successRes(res, responseFromService, msg.TAG_ADDED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }
    public async getAllTags(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.getAllTags(req.query);
            appUtils.successRes(res, responseFromService, msg.TAG_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }

    public async deleteTag(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.deleteTag(req.query);
            appUtils.successRes(res, responseFromService, msg.TAG_DELETED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }


    /**
     * Admin can create soberCount OR Celebrations
     * @param req :[ type, title , gifDate, gif ]
     * @param res { soberCount or Celebration created }
    */
    public async soberCountOrCelebration(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.soberCountOrCelebration(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.ADDED_SUCCESS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }


    /**
     * Admin can see soberCount listing
     * @param req :[ page, page_size ]
     * @param res { sober count listing }
    */
    public async soberCountList(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.soberCountList(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.SOBER_COUNT_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }


    /**
     * Admin can see celebration listing
     * @param req :[ page, page_size ]
     * @param res { celebration listing }
    */
    public async celebrationList(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.celebrationList(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.CELEBRATION_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }


    /**
     * Admin can delete celebration gif
     * @param req :[ id, page, page_size ]
     * @param res { delete celebration gif }
    */
    public async deleteCelebrationGif(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.deleteCelebrationGif(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.DELETED_CELEBRATION);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }


    /**
     * Admin can delete soberCount gif
     * @param req :[ id, page, page_size ]
     * @param res { delete soberCount gif }
    */
    public async deleteSoberCountGif(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.deleteSoberCountGif(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.DELETED_SOBER_COUNT);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }


    /**
     * Admin can update celebration gif
     * @param req :[ id,title, gif, gifDate ]
     * @param res { updated celebration  }
    */
    public async updateCelebration(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.updateCelebration(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.CELEBRATION_UPDATED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }


    /**
     * Admin can view gif
     * @param req :[ id ]
     * @param res { gif details fetched }
    */
    public async viewGif(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.viewGif(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.GIF_FETCHED_SUCCESS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }

    /**
     * Admin can edit sober count
     * @param req :[ id ]
     * @param res { soberCount updated  }
    */
    public async activeSoberCount(req: any, res: any) {
        try {
            const responseFromService = await contentManagementService.activeSoberCount(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.SOBERCOUNT_UPDATED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);

        }
    }




}