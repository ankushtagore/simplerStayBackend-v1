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
exports.EventContentService = void 0;
const event_1 = require("../models/event");
const appUtils = __importStar(require("../utils/appUtils"));
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const content_1 = require("../models/content");
const message_1 = require("../utils/message");
const user_1 = require("../models/user");
const cast_1 = require("../models/cast");
const constants = __importStar(require("../utils/constant"));
const notifications_1 = require("../models/notifications");
const userFcmModel_1 = require("../models/userFcmModel");
const helperFunction = __importStar(require("../utils/helperFunction"));
class EventContentService {
    constructor() {
        event_1.eventModel.hasOne(user_1.userModel, { foreignKey: 'id', sourceKey: 'createdBy', as: 'users' });
    }
    eventList(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let condition = { status: constants.event_status.active };
                if (params.eventType) {
                    condition = Object.assign(Object.assign({}, condition), { type: params.eventType == 1 ? constants.eventType.local : params.eventType == 2 ? constants.eventType.virtual : {} });
                }
                if (params.searchKey) {
                    condition = Object.assign(Object.assign({}, condition), { [Op.or]: [
                            { name: { [Op.iLike]: '%' + params.searchKey + '%' } },
                        ] });
                }
                let attribute = ["id", "name", "status", "image", "type", "description", "isNotify", "link", "createdAt", "eventDate",
                ];
                let exist = yield event_1.eventModel.findAndCountAll({
                    where: condition,
                    include: [
                        {
                            model: user_1.userModel,
                            as: 'users',
                            attributes: ['name'],
                            require: false
                        },
                        // {
                        //     model: collaboratorModel,
                        //     as: 'collaborators',
                        //     attributes: ['name'],
                        //     require: false
                        // }
                    ],
                    attributes: attribute,
                    offset: offset,
                    limit: limit,
                    order: [['createdAt', 'DESC']]
                });
                return exist;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    eventHistory(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let condition = {};
                condition = {
                    type: [constants.EVENT_TYPE.virtual, constants.EVENT_TYPE.local],
                    [Op.or]: [
                        { createdBy: params.userId }
                    ],
                };
                if (params.eventType == 0) {
                    condition.type = constants.EVENT_TYPE.virtual;
                }
                else if (params.eventType == 1) {
                    condition.type = constants.EVENT_TYPE.local;
                }
                if (params.search_key) {
                    condition = Object.assign(Object.assign({}, condition), { [Op.or]: [
                            {
                                name: { [Op.iLike]: params.search_key + '%' },
                            }
                        ] });
                }
                let list = yield event_1.eventModel.findAndCountAll({
                    where: condition,
                    order: [['createdAt', 'DESC']],
                    limit: limit,
                    skip: offset
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    viewEvent(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let eventExist = yield event_1.eventModel.findOne({ where: { id: params.id, status: constants.event_status.active } });
                if (!eventExist) {
                    throw new Error(message_1.msg.EVENT_NOT_FOUND);
                }
                let attribute = ["id", "name", "status", "image", "type", "description", "createdAt", "eventDate", "isNotify", "link", "createdByRole", "createdBy"];
                let exist = yield event_1.eventModel.findOne({
                    where: { id: params.id, status: constants.event_status.active },
                    include: [
                        {
                            model: user_1.userModel,
                            as: 'users',
                            attributes: ['id', 'name', 'userName', 'email'],
                            require: false
                        }
                    ],
                    attributes: attribute,
                });
                return exist;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    contentList(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                content_1.contentModel.hasOne(user_1.userModel, { foreignKey: 'id', sourceKey: 'createdBy', targetKey: 'id' });
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let attribute = ["id", "contentTitle", "description", "thumbnail", "location", 'runTime', "status", "isNotify", "paidContent", "createdAt", "updatedAt", [Sequelize.col('user.name'), 'createdBy']];
                let whereStatement = { status: 1 };
                if (params.searchKey) {
                    whereStatement = Object.assign(Object.assign({}, whereStatement), { [Op.or]: [
                            {
                                name: Sequelize.where(Sequelize.fn('LOWER', Sequelize.col('name')), 'LIKE', '%' + params.searchKey.toLowerCase() + '%')
                            },
                            { contentTitle: { [Op.iLike]: '%' + params.searchKey + '%' } },
                        ] });
                }
                if (params.status) {
                    whereStatement = Object.assign(Object.assign({}, whereStatement), { status: params.status == 1 ? 1 : params.status == 2 ? 2 : {} });
                }
                let contentList = yield content_1.contentModel.findAndCountAll({
                    where: whereStatement,
                    include: [
                        {
                            model: user_1.userModel,
                            attributes: [],
                            require: false
                        }
                    ],
                    attributes: attribute,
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
    deleteContent(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let contentExist = yield content_1.contentModel.findOne({ where: { id: params.id } });
                if (!contentExist) {
                    throw new Error(message_1.msg.CONTENT_DOES_NOT_EXISTS);
                }
                if (contentExist && contentExist.status == 2) {
                    throw new Error(message_1.msg.CONTENT_ALREADY_DELETED);
                }
                let updateData = {};
                updateData.status = 2;
                return content_1.contentModel.update(updateData, { where: { id: params.id } });
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    viewContent(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let attribute = ["id", "contentTitle", "description", "location", "thumbnail", "paidContent", "isNotify", "viewContent", "createdAt", "contentType", "runTime", "views", "createdBy", "cast", "createdByRole"];
                let contentExist = yield content_1.contentModel.findOne({ where: { id: params.contentId }, attributes: attribute, raw: true });
                if (!contentExist) {
                    throw new Error(message_1.msg.CONTENT_DOES_NOT_EXISTS);
                }
                contentExist = JSON.parse(JSON.stringify(contentExist));
                let data = {};
                if (contentExist && contentExist.cast) {
                    data = yield cast_1.castModel.findAll({ where: { id: { [Op.in]: contentExist.cast } }, attributes: ['id', 'name', 'image'], raw: true });
                    contentExist.cast = data;
                }
                return contentExist;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    //  fuction for content 
    paidFreeContent(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let contentExist = yield content_1.contentModel.findOne({ where: { id: params.contentId } });
                if (!contentExist) {
                    throw new Error(message_1.msg.CONTENT_DOES_NOT_EXISTS);
                }
                else {
                    if (params.paidContent == 1) {
                        if (contentExist && contentExist.paidContent == true) {
                            throw new Error("This content is already paid.");
                        }
                        else {
                            let updateData = {};
                            updateData.paidContent = true;
                            yield content_1.contentModel.update(updateData, { where: { id: params.contentId } });
                            return true;
                        }
                    }
                    if (params.paidContent == 0) {
                        if (contentExist && contentExist.paidContent == false) {
                            throw new Error("This content is already free.");
                        }
                        else {
                            let updateData = {};
                            updateData.paidContent = false;
                            yield content_1.contentModel.update(updateData, { where: { id: params.contentId } });
                            return false;
                        }
                    }
                }
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    eventNotify(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let eventExist = yield event_1.eventModel.findOne({ where: { id: params.id, status: constants.event_status.active } });
                if (!eventExist) {
                    throw new Error(message_1.msg.EVENT_NOT_FOUND);
                }
                // return eventExist
                let roleDetails;
                /************ ROLE-->1 FOR ALL USERS ************** */
                if (params.role == 1) {
                    roleDetails = yield user_1.userModel.findAll({
                        where: {
                            status: constants.USER_STATUS.active,
                            role: { [Op.contains]: [constants.ROLE.user] }
                        }
                    });
                }
                /************ ROLE-->2 FOR ALL CONTENT CREATER ************** */
                if (params.role == 2) {
                    roleDetails = yield user_1.userModel.findAll({
                        where: {
                            collaboratorStatus: constants.STATUS.active,
                            role: { [Op.contains]: [constants.ROLE.contentCreater] }
                        }
                    });
                }
                /************ ROLE-->3 FOR ALL USERS & CONTENT CREATER ************** */
                if (params.role == 3) {
                    roleDetails = yield user_1.userModel.findAll({
                        where: {
                            [Op.or]: [
                                {
                                    collaboratorStatus: constants.STATUS.active,
                                },
                                {
                                    status: constants.USER_STATUS.active,
                                }
                            ],
                            [Op.or]: [
                                {
                                    role: { [Op.contains]: [constants.ROLE.contentCreater] }
                                },
                                {
                                    role: { [Op.contains]: [constants.ROLE.user] }
                                }
                            ]
                        }
                    });
                }
                let eventNotify = yield event_1.eventModel.update({ isNotify: true }, { where: { id: params.id, status: constants.event_status.active } });
                /************ then send IN-APP NOTIFICATION ************** */
                // return eventNotify;
                let usersId = [];
                let notificationToCreate = [];
                roleDetails.forEach((element) => __awaiter(this, void 0, void 0, function* () {
                    if (element.role != 1) {
                        element.role = 3;
                    }
                    let notification = {
                        notificationTitle: "Event Notify",
                        notificationBody: eventExist.name,
                        userId: element.id,
                        role: element.role,
                        readStatus: false,
                        // profilePic: userExist.profilePic
                    };
                    notificationToCreate.push(notification);
                    notification = {};
                    usersId.push(element.id);
                }));
                yield notifications_1.notificationModel.bulkCreate(notificationToCreate);
                // push notification 
                let fcmToken = yield userFcmModel_1.userFcmModel.findAll({ where: { userId: { [Op.in]: usersId } } });
                let findToken = {};
                findToken = fcmToken.map(data => {
                    return data.fcmTokens;
                });
                let pushMessage = {};
                pushMessage = {
                    title: "Event Notify",
                    body: eventExist.name,
                    data: {
                        senderName: 'SOBER'
                    }
                };
                pushMessage.to = [...new Set(findToken)];
                yield helperFunction.sendPushNotification(pushMessage);
                return eventNotify;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    contentNotify(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let contentExist = yield content_1.contentModel.findOne({ where: { id: params.id, status: constants.event_status.active } });
                if (!contentExist) {
                    throw new Error(message_1.msg.CONTENT_DOES_NOT_EXISTS);
                }
                let roleDetails;
                /************ ROLE-->1 FOR ALL USERS ************** */
                if (params.role == 1) {
                    roleDetails = yield user_1.userModel.findAll({
                        where: {
                            status: constants.USER_STATUS.active,
                            role: { [Op.contains]: [constants.ROLE.user] }
                        }
                    });
                }
                /************ ROLE-->2 FOR ALL CONTENT CREATER ************** */
                if (params.role == 2) {
                    roleDetails = yield user_1.userModel.findAll({
                        where: {
                            collaboratorStatus: constants.STATUS.active,
                            role: { [Op.contains]: [constants.ROLE.contentCreater] }
                        }
                    });
                }
                /************ ROLE-->3 FOR ALL USERS & CONTENT CREATER ************** */
                if (params.role == 3) {
                    roleDetails = yield user_1.userModel.findAll({
                        where: {
                            [Op.or]: [
                                {
                                    collaboratorStatus: constants.STATUS.active,
                                },
                                {
                                    status: constants.USER_STATUS.active,
                                }
                            ],
                            [Op.or]: [
                                {
                                    role: { [Op.contains]: [constants.ROLE.contentCreater] }
                                },
                                {
                                    role: { [Op.contains]: [constants.ROLE.user] }
                                }
                            ]
                        }
                    });
                }
                let contentNotify = yield content_1.contentModel.update({ isNotify: true }, { where: { id: params.id, status: constants.event_status.active } });
                /************ then send IN-APP NOTIFICATION ************** */
                let usersId = [];
                let notificationToCreate = [];
                roleDetails.forEach((element) => __awaiter(this, void 0, void 0, function* () {
                    if (element.role != 1) {
                        element.role = 3;
                    }
                    let notification = {
                        notificationTitle: "Content Notify",
                        notificationBody: contentExist.contentTitle,
                        userId: element.id,
                        role: element.role,
                        readStatus: false,
                        // profilePic: userExist.profilePic
                    };
                    notificationToCreate.push(notification);
                    notification = {};
                    usersId.push(element.id);
                }));
                yield notifications_1.notificationModel.bulkCreate(notificationToCreate);
                // push notification 
                let fcmToken = yield userFcmModel_1.userFcmModel.findAll({ where: { userId: { [Op.in]: usersId } } });
                let findToken = {};
                findToken = fcmToken.map(data => {
                    return data.fcmTokens;
                });
                let pushMessage = {};
                pushMessage = {
                    title: "Content Notify",
                    body: contentExist.contentTitle,
                    data: {
                        senderName: 'SOBER'
                    }
                };
                pushMessage.to = [...new Set(findToken)];
                yield helperFunction.sendPushNotification(pushMessage);
                return contentNotify;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    deleteEvent(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let eventExist = yield event_1.eventModel.findOne({ where: { id: params.id, status: constants.event_status.active } });
                if (!eventExist) {
                    throw new Error(message_1.msg.EVENT_NOT_FOUND);
                }
                let deleteEvent = yield event_1.eventModel.update({ status: constants.event_status.deleted }, { where: { id: params.id } });
                return deleteEvent;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
}
exports.EventContentService = EventContentService;
//# sourceMappingURL=eventContentService.js.map