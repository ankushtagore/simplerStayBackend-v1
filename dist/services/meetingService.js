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
exports.MeetingServices = void 0;
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const message_1 = require("../utils/message");
const meetingModel_1 = require("../models/meetingModel");
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const user_1 = require("../models/user");
const booking_1 = require("../models/booking");
const userFcmModel_1 = require("../models/userFcmModel");
const notifications_1 = require("../models/notifications");
const helperFunction = __importStar(require("../utils/helperFunction"));
class MeetingServices {
    addMeeting(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            params.createdBy = user.uid;
            params.isCreatedByAdmin = true;
            return meetingModel_1.meetingModel.create(params);
        });
    }
    meetingList(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let condition = {};
                condition = {
                    meetingType: [constants.MEETING_TYPE.virtual, constants.MEETING_TYPE.local]
                };
                if (params.meetingType == 0) {
                    condition.meetingType = constants.MEETING_TYPE.virtual;
                }
                else if (params.meetingType == 1) {
                    condition.meetingType = constants.MEETING_TYPE.local;
                }
                if (params.searchKey) {
                    condition = Object.assign(Object.assign({}, condition), { title: { [Op.iLike]: '%' + params.searchKey + '%' } });
                }
                let list = yield meetingModel_1.meetingModel.findAndCountAll({
                    where: {
                        [Op.and]: [
                            { isActive: true },
                            condition
                        ]
                    },
                    order: [['createdAt', 'DESC']],
                    limit: limit,
                    offset: offset
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    meetingHistory(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let condition = {};
                condition = {
                    meetingType: [constants.MEETING_TYPE.virtual, constants.MEETING_TYPE.local],
                    membersIds: {
                        [Sequelize.Op.contains]: [params.userId]
                    }
                };
                if (params.meetingType == 0) {
                    condition.meetingType = constants.MEETING_TYPE.virtual;
                }
                else if (params.meetingType == 1) {
                    condition.meetingType = constants.MEETING_TYPE.local;
                }
                if (params.search_key) {
                    condition = Object.assign(Object.assign({}, condition), { [Op.or]: [
                            {
                                title: { [Op.iLike]: params.search_key + '%' },
                            }
                        ] });
                }
                let list = yield meetingModel_1.meetingModel.findAndCountAll({
                    where: condition,
                    order: [['createdAt', 'DESC']],
                    limit: limit,
                    offset: offset
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    updateMeetingStatus(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let status;
                let message;
                let meetingDetails = yield meetingModel_1.meetingModel.findOne({ where: { id: params.id } });
                if (!meetingDetails) {
                    throw new Error(message_1.msg.MEETING_DETAILS_NOT_FOUND);
                }
                if (params.status == 1) {
                    status = constants.MEETING_STATUS.active;
                    message = "active";
                }
                else if (params.status == 0) {
                    status = constants.MEETING_STATUS.inactive;
                    message = "cancel";
                }
                if (meetingDetails && meetingDetails.dataValues.isActive == status) {
                    throw new Error(message_1.msg.SAME_STATUS(message));
                }
                let resp = yield meetingModel_1.meetingModel.update({ isActive: status }, { where: { id: params.id }, returning: true, new: true });
                return resp;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    meetingInfo(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let meetingDetails = yield meetingModel_1.meetingModel.findOne({ where: { id: params.id } });
                if (!meetingDetails) {
                    throw new Error(message_1.msg.MEETING_DETAILS_NOT_FOUND);
                }
                return meetingDetails;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    addMember(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let whereStatement = {};
                whereStatement = {
                    status: {
                        [Op.ne]: [constants.STATUS.deleted]
                    },
                    // role: {
                    //     [Op.contains]: [constants.ROLE.user, constants.ROLE.contentCreater]
                    // },
                    stepStatus: constants.STEP_STATUS.completed
                };
                if (params.searchKey) {
                    whereStatement = Object.assign(Object.assign({}, whereStatement), { [Op.or]: [
                            {
                                name: { [Op.iLike]: '%' + params.searchKey + '%' }
                            },
                            {
                                email: { [Op.iLike]: '%' + params.searchKey + '%' }
                            },
                        ] });
                }
                let list = yield user_1.userModel.findAndCountAll({
                    where: whereStatement,
                    order: [['createdAt', 'DESC']]
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    newBookings(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let id = params.uid;
                let condition = {};
                condition = {
                    bookingStatus: constants.BOOKING_TYPE.pending,
                    membersIds: {
                        [Sequelize.Op.contains]: [id]
                    }
                };
                let list = yield booking_1.bookingModel.findAndCountAll({
                    where: condition,
                    include: [
                        {
                            model: user_1.userModel,
                            required: true,
                            attributes: ["userName", "addictionIds"],
                        },
                    ],
                    // attributes: ["userName","addictionIds"],
                    order: [['bookingDate', 'ASC']]
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    counsellorMeetingSchedule(params) {
        return __awaiter(this, void 0, void 0, function* () {
            params.isCreatedByAdmin = false;
            return meetingModel_1.meetingModel.create(params);
        });
    }
    meetingNotify(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let meetingDetails = yield meetingModel_1.meetingModel.findOne({ where: { id: params.id, isActive: true } });
                if (!meetingDetails) {
                    throw new Error(message_1.msg.MEETING_DETAILS_NOT_FOUND);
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
                let meetingNotify = yield meetingModel_1.meetingModel.update({ isNotify: true }, { where: { id: params.id, isActive: true } });
                /************ then send IN-APP NOTIFICATION ************** */
                let usersId = [];
                let notificationToCreate = [];
                roleDetails.forEach((element) => __awaiter(this, void 0, void 0, function* () {
                    if (element.role != 1) {
                        element.role = 3;
                    }
                    let notification = {
                        notificationTitle: "Metting Notify",
                        notificationBody: meetingDetails.name,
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
                    title: "Metting Notify",
                    body: meetingDetails.name,
                    data: {
                        senderName: 'SOBER'
                    }
                };
                pushMessage.to = [...new Set(findToken)];
                yield helperFunction.sendPushNotification(pushMessage);
                return meetingNotify;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
}
exports.MeetingServices = MeetingServices;
//# sourceMappingURL=meetingService.js.map