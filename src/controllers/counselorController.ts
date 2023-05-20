import { counselorService } from "../services/counselorService";

import { msg } from '../utils/message';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { UserManagementService } from "../services/userManagementService";
const userManagementService = new UserManagementService();
const CounselorService = new counselorService()

export class counselorController {

    public async deleteCounselor(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.deleteCounselor(req.params);
            appUtils.successRes(res, responseFromService, msg.COUNSELOR_DELETED_SUCCESSFULLY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async updateStatus(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.updateStatus(req.query);
            appUtils.successRes(res, responseFromService, msg.COUNSELOR_UPDATED_SUCCESSFULLY);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async counselorlist(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.counselorlist(req.query);
            appUtils.successRes(res, responseFromService, msg.COUNSELOR_LIST_FETCEHD);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


    public async counselorRequestlist(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.counselorRequestlist(req.query);
            appUtils.successRes(res, responseFromService, msg.COUNSELOR_LIST_FETCEHD);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async counselorRequestlistStatus(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.counselorRequestlistStatus(req.query);
            if (responseFromService) {
                appUtils.successRes(res, responseFromService, msg.COUNSELOR_REQUEST_ACCEPTED_SUCCESSFULLY);
            }
            else if (!responseFromService) {
                appUtils.successRes(res, responseFromService, msg.COUNSELOR_REQUEST_REJECTED_SUCCESSFULLY);
            }
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async upcomingBooking(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.upcomingBooking(req.user);
            appUtils.successRes(res, responseFromService, msg.BOOKING_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async getAllBooking(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.getAllBooking(req);
            appUtils.successRes(res, responseFromService, msg.All_BOOKING_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async getBookingDetails(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.getBookingDetails(req.params);
            appUtils.successRes(res, responseFromService, msg.BOOKING_DETAILS_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async profileSetup(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.profileSetup(req.user, req.body)
            appUtils.successRes(res, responseFromService, msg.PROFILE_SETUP_DONE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async getCalenderSlots(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.getCalenderSlots(req.user, req.query)
            appUtils.successRes(res, responseFromService, msg.SLOT);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async getLanguages(req: any, res: any) {
        try {
            const responseFromService = constants.languageSpeaks;
            appUtils.successRes(res, responseFromService, msg.LANGUAGES);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async getSpecialities(req: any, res: any) {
        try {
            const responseFromService = constants.COLLABORATOR_SPECIALITY_TYPE;
            appUtils.successRes(res, responseFromService, msg.SPECIALITIES);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async counselorDetail(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.counsellorDetail(req.query);
            appUtils.successRes(res, responseFromService, msg.COUNSELOR_LIST_FETCEHD);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async consellorGetAllBooking(req: any, res: any) {
        try {
            const responseFromService = await CounselorService.consellorGetAllBooking(req.query);
            appUtils.successRes(res, responseFromService, msg.All_BOOKING_LIST_FETCHED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
}