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
exports.contentCreatorController = void 0;
const contentCreatorService_1 = require("../services/contentCreatorService");
const message_1 = require("../utils/message");
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const ContentCreatorService = new contentCreatorService_1.contentCreatorService();
class contentCreatorController {
    deleteCounselor(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.deleteCounselor(req.params);
                appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_CREATOR_DELETED_SUCCESSFULLY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    updateStatus(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.updateStatus(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_CREATOR_STATUS);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    counselorlist(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.counselorlist(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_CREATOR_LIST_FETCEHD);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    counselorRequestlist(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.counselorRequestlist(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_CREATOR_REQUEST_LIST);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    counselorRequestlistStatus(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.counselorRequestlistStatus(req.query);
                if (responseFromService) {
                    appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_CREATOR_REQUEST_ACCEPTED_SUCCESSFULLY);
                }
                else if (!responseFromService) {
                    appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_CREATOR_REQUEST_REJECTED_SUCCESSFULLY);
                }
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    contentCreatorProfile(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.contentCreatorProfile(req.params);
                appUtils.successRes(res, responseFromService, message_1.msg.profile_fetched);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    activateDeActivate(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.activateDeActivate(req.query);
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
    contentCreatorProfileRequest(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.contentCreatorProfileRequest(req.params);
                appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_CREATOR_PROFILE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    contentCreatorEvent(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.contentCreatorEvent(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.EVENT_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    contentCreatorContent(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.contentCreatorContent(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    profileSetup(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield ContentCreatorService.profileSetup(req.user, req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.PROFILE_SETUP_DONE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
}
exports.contentCreatorController = contentCreatorController;
//# sourceMappingURL=contentCreatorController.js.map