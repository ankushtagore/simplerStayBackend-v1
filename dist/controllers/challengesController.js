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
exports.ChallengeController = void 0;
const challengeService_1 = require("../services/challengeService");
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const message_1 = require("../utils/message");
const { uploadFileAWS } = require('../utils/awsS3Upload');
const challengeServices = new challengeService_1.ChallengeServices;
class ChallengeController {
    /** API to Add Challenge by Admin
    * @param req :['title','category','description','content','thumbnail']
    * @param res
    */
    addChalenge(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield challengeServices.addChallenge(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.ADD_CHALLENGE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /** API to get list of Challenges  by Admin using pagination
    * @param req :['searchKey','category','page','pageSize']
    * @param res
    */
    listOfChalenge(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield challengeServices.listOfChallenge(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.LIST_CHALLENGE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /** API to get detail of particular challenges  by Admin
    * @param req :['id']
    * @param res
    */
    viewChalenge(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield challengeServices.viewChallenge(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.DETAIL_CHALLENGE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /** API to update data of particular challenges  by Admin
    * @param req :['id','title','category','description','content']
    * @param res
    */
    updateChalenge(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield challengeServices.updateChallenge(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.UPDATE_CHALLENGE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /** API to delete data of particular challenges  by Admin
    * @param req :['id']
    * @param res
    */
    deleteChalenge(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield challengeServices.deleteChallenge(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.DELETE_CHALLENGE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /** API to mark as complete of particular challenges  by Admin
    * @param req :['id']
    * @param res
    */
    markAsCompleteChalenge(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield challengeServices.markAsCompleteChalenge(req.body);
                appUtils.successRes(res, responseFromService, message_1.msg.MARK_AS_COMPLETED_CHALLENGE);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /** API to add comment of particular challenges  by Admin
    * @param req :['comment','addedByRole','challengeId']
    * @param res
    */
    addComment(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield challengeServices.addComment(req.body, req.user);
                appUtils.successRes(res, responseFromService, message_1.msg.ADD_COMMENTS);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /** API to get all comments of particular challenges  by Admin
    * @param req :['challengeId']
    * @param res
    */
    listOfComments(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const responseFromService = yield challengeServices.listOfComments(req.query);
                appUtils.successRes(res, responseFromService, message_1.msg.LIST_COMMENTS);
            }
            catch (error) {
                appUtils.errorRes(res, error, constants.code.error_code);
            }
        });
    }
    /** File Upload For AnyWhere in api use
    * @param req :['profile']
    * @param res
    */
    uploadFile(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (req.file) {
                    let baseUrl = process.env.AWS_S3_BASE;
                    let result = yield uploadFileAWS('profile', req.file, false);
                    result.Location = `${baseUrl}${result.Location}`;
                    appUtils.successRes(res, result, message_1.msg.FILE_UPLOAD);
                }
            }
            catch (err) {
                appUtils.errorRes(res, err, constants.code.error_code);
            }
        });
    }
}
exports.ChallengeController = ChallengeController;
//# sourceMappingURL=challengesController.js.map