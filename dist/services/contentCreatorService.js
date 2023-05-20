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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.contentCreatorService = void 0;
const lodash_1 = __importDefault(require("lodash"));
const appUtils = __importStar(require("../utils/appUtils"));
const message_1 = require("../utils/message");
const constants = __importStar(require("../utils/constant"));
const user_1 = require("../models/user");
const event_1 = require("../models/event");
const content_1 = require("../models/content");
const Sequelize = require('sequelize');
const app_logger_1 = require("../utils/app-logger");
const Op = Sequelize.Op;
const cast_1 = require("../models/cast");
const notifications_1 = require("../models/notifications");
const userFcmModel_1 = require("../models/userFcmModel");
const helperFunction = __importStar(require("../utils/helperFunction"));
class contentCreatorService {
    deleteCounselor(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let counselorExist = yield user_1.userModel.findOne({
                    where: {
                        id: params.id,
                        role: { [Op.contains]: [constants.ROLE.contentCreater] }
                    }
                });
                if (!counselorExist) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                if (counselorExist && counselorExist.role.length > 1) {
                    let role = counselorExist.role;
                    let spliceIndex = role.findIndex(i => i == constants.ROLE.contentCreater);
                    role.splice(spliceIndex, 1);
                    const data = yield user_1.userModel.update({ role: role }, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
                    return data;
                }
                else {
                    const data = yield user_1.userModel.destroy({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
                    return data;
                }
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    updateStatus(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let counselorExist = yield user_1.userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
                let status;
                if (!counselorExist) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                if (params.status == 1) {
                    status = constants.ContentCreator_Status.active;
                }
                else if (params.status == 0) {
                    status = constants.ContentCreator_Status.inActive;
                }
                let updateData = {};
                updateData.contentCreatorStatus = status;
                let resp = yield user_1.userModel.update(updateData, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
                return resp;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    counselorlist(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let query = {
                    stepStatus: constants.STEP_STATUS.completed,
                    role: { [Op.contains]: [constants.ROLE.contentCreater] },
                    contentCreatorStatus: [constants.ContentCreator_Status.active, constants.ContentCreator_Status.inActive]
                };
                if (!lodash_1.default.isEmpty(params.status)) {
                    params.status = Number(params.status);
                    if (params.status == 1) {
                        query.contentCreatorStatus = constants.ContentCreator_Status.active;
                    }
                    else if (params.status == 0) {
                        query.contentCreatorStatus = constants.ContentCreator_Status.inActive;
                    }
                }
                if (!lodash_1.default.isEmpty(params.search_key)) {
                    query[Op.or] = [
                        {
                            name: {
                                [Op.iLike]: `%${params.search_key}%`
                            }
                        },
                        {
                            email: {
                                [Op.iLike]: `%${params.search_key}%`
                            }
                        },
                        {
                            userName: {
                                [Op.iLike]: `%${params.search_key}%`
                            }
                        }
                    ];
                }
                let response = yield user_1.userModel.findAndCountAll({
                    where: query,
                    order: [["createdAt", "DESC"]], limit, offset,
                });
                return response;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    counselorRequestlist(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let response;
                if (params.search_key) {
                    return user_1.userModel.findAndCountAll({
                        where: {
                            [Op.and]: [
                                {
                                    contentCreatorStatus: constants.ContentCreator_Status.pending
                                },
                                {
                                    stepStatus: constants.STEP_STATUS.completed
                                },
                                {
                                    role: { [Op.contains]: [constants.ROLE.contentCreater] }
                                },
                                {
                                    [Op.or]: [{
                                            name: {
                                                [Op.iLike]: `%${params.search_key}%`
                                            }
                                        },
                                        {
                                            email: {
                                                [Op.iLike]: `%${params.search_key}%`
                                            }
                                        },
                                        {
                                            userName: {
                                                [Op.iLike]: `%${params.search_key}%`
                                            }
                                        }],
                                }
                            ]
                        }, order: [["createdAt", "DESC"]], offset, limit,
                    });
                }
                response = yield user_1.userModel.findAndCountAll({
                    where: {
                        contentCreatorStatus: [constants.ContentCreator_Status.pending],
                        role: { [Op.contains]: [constants.ROLE.contentCreater] },
                        stepStatus: constants.STEP_STATUS.completed
                    },
                    order: [["createdAt", "DESC"]], limit, offset,
                });
                return response;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    counselorRequestlistStatus(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let status;
                let counselorExist = yield user_1.userModel.findOne({ where: { id: Number(params.requestId), role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
                if (!counselorExist) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                if (params.status == 1) {
                    status = constants.ContentCreator_Status.active;
                }
                else if (params.status == 0) {
                    status = constants.ContentCreator_Status.disapproved;
                }
                let updateData = {};
                updateData.contentCreatorStatus = status;
                yield user_1.userModel.update(updateData, { where: { id: Number(params.requestId), role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
                if (params.status == 0) {
                    return false;
                }
                else if (params.status == 1) {
                    // In app notification 
                    let noti = {
                        notificationBody: "Congratulations! Your profile has been approved by the Admin. Login to your profile and get access to the amazing features.",
                        userId: counselorExist.id,
                        role: constants.ROLE.contentCreater,
                        readStatus: false,
                        // profilePic: userExist.profilePic
                    };
                    yield notifications_1.notificationModel.create(noti);
                    // push notification 
                    let push = yield userFcmModel_1.userFcmModel.findAll({
                        where: {
                            userId: Number(params.requestId),
                            role: constants.ROLE.contentCreater
                        }
                    });
                    push = JSON.parse(JSON.stringify(push));
                    let deviceToken = push.map(data => {
                        return data.fcmTokens;
                    });
                    let pushMessage = {};
                    pushMessage = {
                        title: "Profile request accepted",
                        body: "Congratulations! Your profile has been approved by the Admin. Login to your profile and get access to the amazing features.",
                        type: constants.notificationType.acceptProfileRequest
                    };
                    pushMessage.to = [...new Set(deviceToken)];
                    helperFunction.sendPushNotification(pushMessage);
                    return true;
                }
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    activateDeActivate(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let exist = yield user_1.userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
                if (!exist) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                else {
                    if (exist && exist.contentCreatorStatus == constants.STATUS.deleted) {
                        throw new Error(message_1.msg.USER_ALREADY_DELETED);
                    }
                    else {
                        let updateData = {};
                        if (params.status == 1) {
                            updateData.contentCreatorStatus = constants.ContentCreator_Status.active;
                        }
                        else if (params.status == 0) {
                            updateData.contentCreatorStatus = constants.ContentCreator_Status.inActive;
                        }
                        yield user_1.userModel.update(updateData, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
                        if (updateData.contentCreatorStatus == constants.ContentCreator_Status.inActive) {
                            return false;
                        }
                        else if (updateData.contentCreatorStatus == constants.ContentCreator_Status.active) {
                            return true;
                        }
                    }
                }
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    contentCreatorProfileRequest(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let attribute = ['id', 'name', 'userName', 'email', 'soberDate', 'dateOfBirth', 'aboutMe', 'profilePic'];
                let contentCreatorExist = yield user_1.userModel.findOne({ where: { id: Number(params.id), role: { [Op.contains]: [constants.ROLE.contentCreater] } }, attributes: attribute });
                if (!contentCreatorExist) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                contentCreatorExist = JSON.parse(JSON.stringify(contentCreatorExist));
                let contents = yield content_1.contentModel.findOne({ where: { createdBy: Number(params.id), createdByRole: constants.ROLE.counselor } });
                contents = JSON.parse(JSON.stringify(contents));
                contentCreatorExist.contents = contents;
                contentCreatorExist = JSON.parse(JSON.stringify(contentCreatorExist));
                if (contentCreatorExist && contentCreatorExist.contents && contentCreatorExist.contents.cast) {
                    let data = yield cast_1.castModel.findAll({ where: { id: { [Op.in]: contentCreatorExist.contents.cast } }, attributes: ['id', 'name', 'image'], raw: true });
                    data = JSON.parse(JSON.stringify(data));
                    contentCreatorExist.cast = data;
                }
                return contentCreatorExist;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    contentCreatorProfile(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let attribute = ['id', 'name', 'email', 'aboutMe', 'userName', 'soberDate', 'dateOfBirth', 'thumbnail', 'gender', 'createdAt', 'collaboratorStatus', 'status', 'contentCreatorStatus'];
                let exist = yield user_1.userModel.findOne({
                    where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } },
                    attributes: attribute,
                    raw: true
                });
                if (!exist) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                return exist;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    contentCreatorEvent(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let exist = yield user_1.userModel.findOne({
                    where: { id: params.contentCreatorId, role: { [Op.contains]: [constants.ROLE.contentCreater] } },
                    raw: true
                });
                if (!exist) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let attribute = ['id', 'name', 'type', 'image', 'createdBy', 'link', 'eventDate', 'createdAt'];
                let eventList = yield event_1.eventModel.findAndCountAll({
                    where: {
                        [Op.or]: [
                            { createdBy: params.contentCreatorId }
                        ]
                    },
                    attributes: attribute,
                    raw: true,
                    offset: offset,
                    limit: limit,
                    order: [['createdAt', 'DESC']]
                });
                return eventList;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    contentCreatorContent(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let exist = yield user_1.userModel.findOne({
                    where: { id: params.contentCreatorId, role: { [Op.contains]: [constants.ROLE.contentCreater] } },
                    raw: true
                });
                if (!exist) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let attribute = ['id', 'contentTitle', 'thumbnail', 'location', 'runTime', 'category', 'createdAt'];
                let contentList = yield content_1.contentModel.findAndCountAll({
                    where: {
                        createdByRole: Number(params.createdByRole),
                        createdBy: params.contentCreatorId,
                    },
                    attributes: attribute,
                    raw: true,
                    offset: offset,
                    limit: limit,
                    order: [['createdAt', 'DESC']]
                });
                return contentList;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    /***************Service for profile set up   *********************** */
    profileSetup(user, param) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info("content creator profile set up", JSON.stringify({ user, param }));
                let userInfo = yield user_1.userModel.findOne({ where: { id: user.uid, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
                if (!userInfo) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                userInfo = JSON.parse(JSON.stringify(userInfo));
                if (userInfo.stepStatus == constants.STEP_STATUS.completed)
                    throw new Error(message_1.msg.PROFILE_SETUP_ALREADY_DONE);
                let update = Object.assign(Object.assign({}, param), { profileSetupStep: constants.PROFILE_SETUP.profileInfo, stepStatus: constants.STEP_STATUS.completed });
                yield user_1.userModel.update(update, { where: { id: user.uid }, returning: true, new: true });
                if (param.isContent) {
                    let contentObject = {
                        contentTitle: param.contentTitle,
                        description: param.description,
                        thumbnail: param.thumbnail,
                        cast: param.cast,
                        tags: param.tags,
                        addictionIds: param.addictionIds,
                        contentType: param.contentType,
                        category: param.category,
                        createdByRole: constants.ROLE.contentCreater,
                        createdBy: user.uid,
                        viewContent: param.viewContent
                    };
                    yield content_1.contentModel.create(contentObject);
                }
                return {};
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
}
exports.contentCreatorService = contentCreatorService;
//# sourceMappingURL=contentCreatorService.js.map