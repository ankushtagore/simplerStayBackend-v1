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
exports.Castcontroller = void 0;
const castService_1 = require("../services/castService");
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const message_1 = require("../utils/message");
const castService = new castService_1.castServices;
class Castcontroller {
    castList(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield castService.castList(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.CAST_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    addCast(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield castService.addCast(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.CAST_ADDED_SUCCESSFULLY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    requestCastList(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield castService.requestCastList(req.query, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.CAST_LIST_FETCHED);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    deleteCast(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield castService.deleteCast(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.CAST_DELETED_SUCCESSFULLY);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    updateStatus(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield castService.updateStatus(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.CAST_STATUS);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    updateVerification(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield castService.updateVerification(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.CAST_VERIFICATION);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
}
exports.Castcontroller = Castcontroller;
//# sourceMappingURL=castController.js.map