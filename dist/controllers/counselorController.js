"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.counselorController = void 0;
const counselorService_1 = require("../services/counselorService");
const message_1 = require("../utils/message");
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const userManagementService_1 = require("../services/userManagementService");
const userManagementService = new userManagementService_1.UserManagementService();
const CounselorService = new counselorService_1.counselorService();
class counselorController {
    deleteCounselor(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.deleteCounselor(req.params);
                appUtils.successRes(res, responseFromService, message_1.msg.COUNSELOR_DELETED_SUCCESSFULLY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    updateStatus(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.updateStatus(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.COUNSELOR_UPDATED_SUCCESSFULLY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    counselorlist(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.counselorlist(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.COUNSELOR_LIST_FETCEHD);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    counselorRequestlist(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.counselorRequestlist(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.COUNSELOR_LIST_FETCEHD);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    counselorRequestlistStatus(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.counselorRequestlistStatus(req.query);
                if (responseFromService) {
                    appUtils.successRes(res, responseFromService, message_1.msg.COUNSELOR_REQUEST_ACCEPTED_SUCCESSFULLY);
                }
                else if (!responseFromService) {
                    appUtils.successRes(res, responseFromService, message_1.msg.COUNSELOR_REQUEST_REJECTED_SUCCESSFULLY);
                }
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    upcomingBooking(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.upcomingBooking(req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.BOOKING_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getAllBooking(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.getAllBooking(req);
                appUtils.successRes(res, responseFromService, message_1.msg.All_BOOKING_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getBookingDetails(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.getBookingDetails(req.params);
                appUtils.successRes(res, responseFromService, message_1.msg.BOOKING_DETAILS_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    profileSetup(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.profileSetup(req.user, req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.PROFILE_SETUP_DONE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getCalenderSlots(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.getCalenderSlots(req.user, req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.SLOT);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getLanguages(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = constants.languageSpeaks;
                appUtils.successRes(res, responseFromService, message_1.msg.LANGUAGES);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getSpecialities(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = constants.COLLABORATOR_SPECIALITY_TYPE;
                appUtils.successRes(res, responseFromService, message_1.msg.SPECIALITIES);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    counselorDetail(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.counsellorDetail(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.COUNSELOR_LIST_FETCEHD);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    consellorGetAllBooking(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield CounselorService.consellorGetAllBooking(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.All_BOOKING_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
}
exports.counselorController = counselorController;
//# sourceMappingURL=counselorController.js.map