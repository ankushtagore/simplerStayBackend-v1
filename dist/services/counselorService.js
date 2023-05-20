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
exports.counselorService = void 0;
const lodash_1 = __importDefault(require("lodash"));
const appUtils = __importStar(require("../utils/appUtils"));
const message_1 = require("../utils/message");
const constants = __importStar(require("../utils/constant"));
const user_1 = require("../models/user");
const booking_1 = require("../models/booking");
const consellorCalenderModel_1 = require("../models/consellorCalenderModel");
const app_logger_1 = require("../utils/app-logger");
const moment_1 = __importDefault(require("moment"));
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const notifications_1 = require("../models/notifications");
const userFcmModel_1 = require("../models/userFcmModel");
const helperFunction = __importStar(require("../utils/helperFunction"));
class counselorService {
    deleteCounselor(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let counselorExist = yield user_1.userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } });
                if (!counselorExist) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                if (counselorExist && counselorExist.role.length > 1) {
                    let role = counselorExist.role;
                    let spliceIndex = role.findIndex(i => i == constants.ROLE.counselor);
                    role.splice(spliceIndex, 1);
                    const data = yield user_1.userModel.update({ role: role }, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } });
                    return data;
                }
                else {
                    const data = yield user_1.userModel.destroy({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } });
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
                let counselorExist = yield user_1.userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } });
                let status;
                if (!counselorExist) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                if (params.status == 1) {
                    status = constants.STATUS.active;
                }
                else if (params.status == 0) {
                    status = constants.STATUS.inActive;
                }
                let updateData = {};
                updateData.collaboratorStatus = status;
                let resp = yield user_1.userModel.update(updateData, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } });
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
                let response;
                if (!lodash_1.default.isEmpty(params.status) && lodash_1.default.isEmpty(params.searchKey)) {
                    let query = {
                        stepStatus: constants.STEP_STATUS.completed,
                        role: { [Op.contains]: [constants.ROLE.counselor] }
                    };
                    if (params.status == 1) {
                        query.collaboratorStatus = constants.STATUS.active;
                    }
                    else if (params.status == 0) {
                        query.collaboratorStatus = constants.STATUS.inActive;
                    }
                    response = yield user_1.userModel.findAndCountAll({
                        where: query,
                        limit, offset,
                        order: [["createdAt", "DESC"]]
                    });
                    return response;
                }
                if (params.searchKey) {
                    let query = {
                        collaboratorStatus: [constants.STATUS.active, constants.STATUS.inActive]
                    };
                    if (params.status == 1) {
                        query.collaboratorStatus = constants.STATUS.active;
                    }
                    else if (params.status == 0) {
                        query.collaboratorStatus = constants.STATUS.inActive;
                    }
                    return user_1.userModel.findAndCountAll({
                        where: {
                            [Op.and]: [
                                {
                                    collaboratorStatus: query.collaboratorStatus
                                },
                                {
                                    stepStatus: constants.STEP_STATUS.completed
                                },
                                {
                                    role: { [Op.contains]: [constants.ROLE.counselor] }
                                },
                                {
                                    [Op.or]: [{
                                            name: {
                                                [Op.iLike]: `%${params.searchKey}%`
                                            }
                                        },
                                        {
                                            email: {
                                                [Op.iLike]: `%${params.searchKey}%`
                                            }
                                        },
                                        {
                                            userName: {
                                                [Op.iLike]: `%${params.searchKey}%`
                                            }
                                        }],
                                }
                            ]
                        }, order: [["createdAt", "DESC"]], offset, limit,
                    });
                }
                response = yield user_1.userModel.findAndCountAll({
                    where: {
                        collaboratorStatus: [constants.STATUS.active, constants.STATUS.inActive],
                        stepStatus: constants.STEP_STATUS.completed,
                        role: { [Op.contains]: [constants.ROLE.counselor] }
                    },
                    order: [["createdAt", "DESC"]], limit, offset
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
                if (params.searchKey) {
                    let query = {
                        collaboratorStatus: [constants.STATUS.pending]
                    };
                    return user_1.userModel.findAndCountAll({
                        where: {
                            [Op.and]: [
                                {
                                    collaboratorStatus: query.collaboratorStatus
                                },
                                {
                                    stepStatus: constants.STEP_STATUS.completed
                                },
                                {
                                    role: { [Op.contains]: [constants.ROLE.counselor] }
                                },
                                {
                                    [Op.or]: [{
                                            name: {
                                                [Op.iLike]: `%${params.searchKey}%`
                                            }
                                        },
                                        {
                                            email: {
                                                [Op.iLike]: `%${params.searchKey}%`
                                            }
                                        },
                                        {
                                            userName: {
                                                [Op.iLike]: `%${params.searchKey}%`
                                            }
                                        }
                                    ],
                                }
                            ]
                        }, order: [["createdAt", "DESC"]], offset, limit,
                    });
                }
                response = yield user_1.userModel.findAndCountAll({
                    where: {
                        collaboratorStatus: [constants.STATUS.pending],
                        stepStatus: constants.STEP_STATUS.completed,
                        role: { [Op.contains]: [constants.ROLE.counselor] }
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
                let counselorExist = yield user_1.userModel.findOne({ where: { id: params.requestId, role: { [Op.contains]: [constants.ROLE.counselor] } } });
                if (!counselorExist) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                if (params.status == 1) {
                    status = constants.STATUS.active;
                }
                else if (params.status == 0) {
                    status = constants.STATUS.disapproved;
                }
                let updateData = {};
                updateData.collaboratorStatus = status;
                yield user_1.userModel.update(updateData, { where: { id: params.requestId, role: { [Op.contains]: [constants.ROLE.counselor] } } });
                if (params.status == 0) {
                    return false;
                }
                if (params.status == 1) {
                    let noti = {
                        notificationBody: "Congratulations! Your profile has been approved by the Admin. Login to your profile start helping those who need you.",
                        userId: counselorExist.id,
                        role: constants.ROLE.counselor,
                        readStatus: false,
                        // profilePic: userExist.profilePic
                    };
                    yield notifications_1.notificationModel.create(noti);
                    //push notification 
                    let push = yield userFcmModel_1.userFcmModel.findAll({
                        where: {
                            userId: Number(params.requestId),
                            role: constants.ROLE.counselor
                        }
                    });
                    push = JSON.parse(JSON.stringify(push));
                    let deviceToken = push.map(data => {
                        return data.fcmTokens;
                    });
                    let pushMessage = {};
                    pushMessage = {
                        title: "Profile request accepted",
                        body: "Congratulations! Your profile has been approved by the Admin. Login to your profile start helping those who need you.",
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
    upcomingBooking(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // decoded counselor id
                // userModel.belongsToMany(addictionModel, { foreignKey: 'addictionIds', sourceKey: 'id', targetKey: 'id' }); 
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
                            // include: [
                            //     {
                            //         model: addictionModel,
                            //         required: true,
                            //         attributes: ["name"],
                            //     },
                            // ],
                            required: true,
                            attributes: ["userName", "addictionIds"],
                        },
                    ],
                    order: [['bookingDate', 'ASC']],
                    limit: 5
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    getAllBooking(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // decoded counselor id
                let id = params.user.uid;
                let condition = {};
                if (params.query.status == 1) {
                    condition = {
                        bookingStatus: constants.BOOKING_TYPE.pending,
                        membersIds: {
                            [Sequelize.Op.contains]: [id]
                        }
                    };
                }
                else if (params.query.status == 2) {
                    condition = {
                        bookingStatus: constants.BOOKING_TYPE.completed,
                        membersIds: {
                            [Sequelize.Op.contains]: [id]
                        }
                    };
                }
                else if (params.query.status == 3) {
                    condition = {
                        bookingStatus: constants.BOOKING_TYPE.cancel,
                        membersIds: {
                            [Sequelize.Op.contains]: [id]
                        }
                    };
                }
                else {
                    condition = {
                        membersIds: {
                            [Sequelize.Op.contains]: [id]
                        }
                    };
                }
                let list = yield booking_1.bookingModel.findAndCountAll({
                    where: condition,
                    include: [
                        {
                            model: user_1.userModel,
                            required: true,
                            attributes: ["userName", "profilePic"],
                        },
                    ],
                    order: [['bookingDate', 'ASC']],
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    consellorGetAllBooking(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let id = params.id;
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
                            attributes: ["userName", "profilePic"],
                        },
                    ],
                    limit, offset,
                    order: [['bookingDate', 'ASC']],
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    // booking details
    getBookingDetails(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let counselorExist = yield booking_1.bookingModel.findOne({
                    where: { id: params.id },
                    include: [
                        {
                            model: user_1.userModel,
                            required: true,
                            attributes: ["userName", "profilePic"],
                        },
                    ]
                });
                if (!counselorExist) {
                    throw new Error(message_1.msg.BOOKING_NOT_FOUND);
                }
                return counselorExist;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    profileSetup(user, param) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info("consellor profile set up", JSON.stringify({ user, param }));
                let userInfo = yield user_1.userModel.findOne({ where: { id: user.uid } });
                userInfo = JSON.parse(JSON.stringify(userInfo));
                if (userInfo.stepStatus == constants.STEP_STATUS.completed)
                    throw new Error(message_1.msg.PROFILE_SETUP_ALREADY_DONE);
                let calenderSlots = [];
                if (!userInfo) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                let startDate = (0, moment_1.default)(param.calenderDate);
                let endDate = (0, moment_1.default)(param.calenderDate).endOf('month');
                let i = 0;
                while (startDate < endDate) {
                    let dowIndex = this.include(param.repitition, startDate.day());
                    if (dowIndex) {
                        for (const iterator of param.slot) {
                            calenderSlots.push({
                                createdBy: user.uid,
                                createdByRole: constants.ROLE.counselor,
                                fromTime: iterator.fromTime,
                                toTime: iterator.toTime,
                                slotDate: startDate.format("YYYY-MM-DD")
                            });
                        }
                    }
                    startDate.add(1, "day");
                }
                let update = Object.assign(Object.assign({}, param), { stepStatus: constants.STEP_STATUS.completed });
                if ((userInfo.profileSetup == constants.PROFILE_SETUP.profileInfo || update.profileSetup == constants.PROFILE_SETUP.profileInfo) && param.profilePic) {
                    update.profilePic = param.profilePic;
                }
                yield user_1.userModel.update(update, { where: { id: user.uid }, returning: true, new: true });
                yield consellorCalenderModel_1.collaboratorCalenderModel.bulkCreate(calenderSlots);
                return {};
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    getCalenderSlots(user, param) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info("conselor get calender slot", JSON.stringify({ user, param }));
                param.slotTime = Number(param.slotTime);
                let dynamicSlots = appUtils.generateSlots(param.startTime, param.endTime, param.slotTime);
                for (let index = 0; index < dynamicSlots.length; index++) {
                    dynamicSlots[index].fromTimeAbbr = appUtils.tConvertAMPMAbbrevation(dynamicSlots[index].fromTime);
                    dynamicSlots[index].toTimeAbbr = appUtils.tConvertAMPMAbbrevation(dynamicSlots[index].toTime);
                    dynamicSlots[index].id = index + 1;
                }
                return dynamicSlots;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    enableDisableReviewToggle(user, param) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let updateData = {
                    "reviewToggle": param.reviewToggle
                };
                app_logger_1.AppLogger.info("conselor enable/disable review toggle", JSON.stringify({ user, param }));
                yield user_1.userModel.update(updateData, { where: { id: user.uid } });
                return;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    include(arr, obj) {
        return __awaiter(this, void 0, void 0, function* () {
            for (const iterator of arr) {
                if (Number(iterator) == Number(obj))
                    return true;
            }
        });
    }
    counsellorDetail(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let counselorExist = yield user_1.userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } }, attributes: { exclude: ['password', 'forgotPasswordToken', 'otp', 'emailOtpExpiry'] } });
                if (!counselorExist) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                return counselorExist;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
}
exports.counselorService = counselorService;
//# sourceMappingURL=counselorService.js.map