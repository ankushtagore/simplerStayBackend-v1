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
exports.ContentManagementController = void 0;
const contentManagementService_1 = require("../services/contentManagementService");
const message_1 = require("../utils/message");
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const contentManagementService = new contentManagementService_1.ContentManagementService();
class ContentManagementController {
    privacyPolicy(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.privacyPolicy(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.UPDATED_PRIVACY_POLICY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    aboutUs(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.aboutUs(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.UPDATED_ABOUT_US);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    termAndCondition(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.termAndCondition(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.UPDATED_TERMS_AND_CONDITION);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    soberDayQuotes(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.soberDayQuote(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.UPDATED_SOBER_DAY_QUOTE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getPrivacyPolicy(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.getPrivacyPolicy();
                appUtils.successRes(res, responseFromService, message_1.msg.PRIVACY_POLICY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getAboutUs(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.getAboutUs();
                appUtils.successRes(res, responseFromService, message_1.msg.ABOUT_US);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getTermAndCondition(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.getTermAndCondition();
                appUtils.successRes(res, responseFromService, message_1.msg.TERMS_AND_CONDITION);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getSoberDaysQuote(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.getSoberDayQuote();
                appUtils.successRes(res, responseFromService, message_1.msg.SOBER_DAY_QUOTE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    deletePrivacyPolicy(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.deleteContent("privacyPolicy");
                appUtils.successRes(res, responseFromService, message_1.msg.DELETED_PRIVACY_POLICY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    deleteAboutUs(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.deleteContent("aboutUs");
                appUtils.successRes(res, responseFromService, message_1.msg.DELETED_ABOUT_US);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    deleteTermsAndCondition(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.deleteContent("termAndCondition");
                appUtils.successRes(res, responseFromService, message_1.msg.DELETED_TERMS_AND_CONDITION);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    deleteSoberDayQuote(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.deleteContent("soberDayQuote");
                appUtils.successRes(res, responseFromService, message_1.msg.DELETED_SOBER_DAY_DELETED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    addTag(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.addTag(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.TAG_ADDED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getAllTags(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.getAllTags(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.TAG_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    deleteTag(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.deleteTag(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.TAG_DELETED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /**
     * Admin can create soberCount OR Celebrations
     * @param req :[ type, title , gifDate, gif ]
     * @param res { soberCount or Celebration created }
    */
    soberCountOrCelebration(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.soberCountOrCelebration(req.body, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.ADDED_SUCCESS);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /**
     * Admin can see soberCount listing
     * @param req :[ page, page_size ]
     * @param res { sober count listing }
    */
    soberCountList(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.soberCountList(req.body, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.SOBER_COUNT_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /**
     * Admin can see celebration listing
     * @param req :[ page, page_size ]
     * @param res { celebration listing }
    */
    celebrationList(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.celebrationList(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.CELEBRATION_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /**
     * Admin can delete celebration gif
     * @param req :[ id, page, page_size ]
     * @param res { delete celebration gif }
    */
    deleteCelebrationGif(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.deleteCelebrationGif(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.DELETED_CELEBRATION);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /**
     * Admin can delete soberCount gif
     * @param req :[ id, page, page_size ]
     * @param res { delete soberCount gif }
    */
    deleteSoberCountGif(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.deleteSoberCountGif(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.DELETED_SOBER_COUNT);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /**
     * Admin can update celebration gif
     * @param req :[ id,title, gif, gifDate ]
     * @param res { updated celebration  }
    */
    updateCelebration(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.updateCelebration(req.body, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.CELEBRATION_UPDATED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /**
     * Admin can view gif
     * @param req :[ id ]
     * @param res { gif details fetched }
    */
    viewGif(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.viewGif(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.GIF_FETCHED_SUCCESS);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /**
     * Admin can edit sober count
     * @param req :[ id ]
     * @param res { soberCount updated  }
    */
    activeSoberCount(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield contentManagementService.activeSoberCount(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.SOBERCOUNT_UPDATED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
}
exports.ContentManagementController = ContentManagementController;
//# sourceMappingURL=contentManagementController.js.map