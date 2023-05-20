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
exports.EventContentController = void 0;
const eventContentService_1 = require("../services/eventContentService");
const message_1 = require("../utils/message");
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const eventContentService = new eventContentService_1.EventContentService();
class EventContentController {
    eventList(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.eventList(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.EVENT_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    eventHistory(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.eventHistory(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.EVENT_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    viewEvent(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.viewEvent(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.EVENT_DETAILS_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    contentList(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.contentList(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    deleteContent(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.deleteContent(req.body, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    viewContent(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.viewContent(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.CONTENT_DETAILS_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    paidFreeContent(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.paidFreeContent(req.query);
                if (responseFromService) {
                    appUtils.successRes(res, "", message_1.msg.CONTENT_PAID);
                }
                else if (!responseFromService) {
                    appUtils.successRes(res, "", message_1.msg.CONTENT_FREE);
                }
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    eventNotify(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.eventNotify(req.body, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.NOTIFICATION_SENT);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    contentNotify(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.contentNotify(req.body, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.NOTIFICATION_SENT);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    deleteEvent(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield eventContentService.deleteEvent(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.EVENT_DELETED_SUCCESS);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
}
exports.EventContentController = EventContentController;
//# sourceMappingURL=eventContentController.js.map