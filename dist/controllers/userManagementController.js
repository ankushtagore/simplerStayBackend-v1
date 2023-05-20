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
exports.UserManagementController = void 0;
const userManagementService_1 = require("../services/userManagementService");
const message_1 = require("../utils/message");
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const contentManagementService_1 = require("../services/contentManagementService");
const userManagementService = new userManagementService_1.UserManagementService();
const contentManagementService = new contentManagementService_1.ContentManagementService();
class UserManagementController {
    userList(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.userList(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.USER_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    deleteUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.deleteUser(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.USER_DELETED_SUCCESSFULLY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    viewProfile(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.viewProfile(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.profile_fetched);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    activateOrDeActivate(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.activateOrDeActivate(req.query, req.user);
                if (responseFromService) {
                    appUtils.successRes(res, responseFromService, message_1.msg.ACTIVATED);
                }
                else if (!responseFromService) {
                    appUtils.successRes(res, responseFromService, message_1.msg.DEACTIVATED);
                }
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    userSignUp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.signUp(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.OTP_SEND);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    resendOtp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.resendOTP(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.OTP_SEND);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    verifyEmail(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.emailverify(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.OTP_VERIFIED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    verifyOtp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.otpverify(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.OTP_VERIFIED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    signIn(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.signIn(req);
                appUtils.successRes(res, responseFromService, message_1.msg.LOGIN);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    SendforgotPasswordOTP(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.SendforgotPasswordOtp(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.OTP_SEND);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    SetNewPassword(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.setNewPassword(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.PASSWORD_CHANGE_SUCCESS);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    SetNewAddress(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.addAddress(req.user, req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.ADDRESS_ADD);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getAddress(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.getAddress(req.user, req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.ADDRESS_GET);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    clearAddress(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.clearAddress(req.user, req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.ADDRESS_DELETE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    profileSetup(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.profileSetup(req.user, req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.PROFILE_SETUP_DONE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    home(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.home(req.user, req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.HOME_DATA);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    getTermsAndConditions(req, res) {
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
    getSoberDayQuotes(req, res) {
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
    deleteMyAccount(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield userManagementService.deleteMyAccount(req.body, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.USER_DELETED_SUCCESSFULLY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    changePassword(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let responseFromService;
                responseFromService = yield userManagementService.changePassword(req.body, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.PASSWORD_CHANGED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
}
exports.UserManagementController = UserManagementController;
//# sourceMappingURL=userManagementController.js.map