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
exports.SosService = void 0;
const user_1 = require("../models/user");
const sosModel_1 = require("../models/sosModel");
const appUtils = __importStar(require("../utils/appUtils"));
const constants = __importStar(require("../utils/constant"));
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const notifications_1 = require("../models/notifications");
const userFcmModel_1 = require("../models/userFcmModel");
const helperFunction = __importStar(require("../utils/helperFunction"));
const message_1 = require("../utils/message");
class SosService {
    constructor() {
        sosModel_1.sosModel.hasOne(user_1.userModel, { foreignKey: 'id', sourceKey: 'createdBy', as: 'users' });
    }
    soslist(params, type) {
        return __awaiter(this, void 0, void 0, function* () {
            let [offset, limit] = appUtils.pagination(params.page, params.page_size);
            let response;
            let status = null;
            if (type == constants.SOS_TYPE.message) {
                status = constants.SOS_STATUS.attended;
            }
            let innerConditions = {};
            if (params.search_key) {
                innerConditions = {
                    [Op.or]: [
                        { '$users.name$': { [Op.iLike]: '%' + params.search_key + '%' } },
                        { '$users.userName$': { [Op.iLike]: '%' + params.search_key + '%' } },
                        { '$users.email$': { [Op.iLike]: '%' + params.search_key + '%' } },
                        { 'title': { [Op.iLike]: '%' + params.search_key + '%' } },
                    ]
                };
            }
            response = yield sosModel_1.sosModel.findAndCountAll({
                where: {
                    [Op.and]: Object.assign({ sosType: type, status }, innerConditions)
                },
                include: [
                    {
                        model: user_1.userModel,
                        as: 'users',
                        attributes: ["name", "id", "email", "userName"],
                        require: false
                    }
                ],
                order: [['createdAt', 'DESC']],
                offset,
                limit
            });
            return response;
        });
    }
    sosMessageDetails(params) {
        return __awaiter(this, void 0, void 0, function* () {
            sosModel_1.sosModel.hasOne(user_1.userModel, { foreignKey: 'id', sourceKey: 'createdBy', targetKey: 'id' });
            return sosModel_1.sosModel.findOne({
                where: { id: params.id },
                include: [
                    {
                        model: user_1.userModel,
                        attributes: ["name", "id", "email", "userName"],
                        require: true
                    }
                ]
            });
        });
    }
    addSosPost(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            let postCreator = yield user_1.userModel.findOne({
                where: {
                    id: user.uid, [Op.or]: [
                        {
                            collaboratorStatus: constants.STATUS.active
                        },
                        {
                            status: constants.USER_STATUS.active,
                        }
                    ],
                }
            });
            params.createdBy = user.uid;
            params.sosType = constants.SOS_TYPE.post;
            let post = yield sosModel_1.sosModel.create(params);
            // In app notification 
            let users = yield user_1.userModel.findAll({
                where: {
                    [Op.or]: [
                        {
                            collaboratorStatus: constants.STATUS.active
                        },
                        {
                            status: constants.USER_STATUS.active,
                        }
                    ],
                }, attributes: ['id', 'name', 'role']
            });
            users = JSON.parse(JSON.stringify(users));
            let usersId = [];
            let notificationToCreate = [];
            users.forEach((element) => __awaiter(this, void 0, void 0, function* () {
                let notification = {
                    notificationTitle: "Post created",
                    notificationBody: postCreator.userName + " " + "is sending out an SOS. Help them with" + " " + params.title,
                    userId: element.id,
                    // role: element.role,
                    readStatus: false,
                    // profilePic: userExist.profilePic,
                    createdAt: Date.now(),
                    updatedAt: Date.now()
                };
                notificationToCreate.push(notification);
                notification = {};
                usersId.push(element.id);
            }));
            yield notifications_1.notificationModel.bulkCreate(notificationToCreate);
            let fcmToken = yield userFcmModel_1.userFcmModel.findAll({ where: { userId: { [Op.in]: usersId } } });
            let findToken = {};
            findToken = fcmToken.map(data => {
                return data.fcmTokens;
            });
            let pushMessage = {};
            pushMessage = {
                title: "Post created",
                body: postCreator.userName + " " + "is sending out an SOS. Help them with" + " " + params.title,
                data: {
                    senderName: 'SOBER'
                }
            };
            pushMessage.to = [...new Set(findToken)];
            yield helperFunction.sendPushNotification(pushMessage);
            return post;
        });
    }
    speakToCounsellor(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            let userExist = yield user_1.userModel.findOne({ where: { id: user.uid } });
            if (!userExist) {
                throw new Error(message_1.msg.USERNOTFOUND);
            }
            let prefredCounsellor = {};
            params.createdBy = user.uid;
            params.sosType = constants.SOS_TYPE.message;
            params.status = constants.SOS_STATUS.unAttended;
            let messagesAdded = yield sosModel_1.sosModel.create(params);
            if (params.gender == 1) {
                params.genderPreferred = [constants.GENDER.Male];
            }
            if (params.gender == 2) {
                params.genderPreferred = [constants.GENDER.Female];
            }
            if (params.gender == 3) {
                params.genderPreferred = [constants.GENDER.Male, constants.GENDER.Female, constants.GENDER.other, constants.GENDER.declineToAnswer];
            }
            let condition = {
                [Op.or]: [
                    {
                        status: constants.STATUS.active,
                    },
                    {
                        stepStatus: constants.STEP_STATUS.completed,
                    }
                ],
                [Op.or]: [
                    {
                        role: { [Op.contains]: [constants.ROLE.contentCreater] }
                    },
                    {
                        role: { [Op.contains]: [constants.ROLE.counselor] }
                    }
                ]
            };
            if (params.gender != 3) {
                condition = Object.assign(Object.assign({}, condition), { gender: {
                        [Op.eq]: params.gender == 1 ? constants.GENDER.Male : params.gender == 2 ? constants.GENDER.Female : {}
                    } });
            }
            if (params.gender == 3) {
                prefredCounsellor = yield user_1.userModel.findAll({
                    where: {
                        [Op.or]: [
                            {
                                collaboratorStatus: constants.STATUS.active
                            },
                            {
                                stepStatus: constants.STEP_STATUS.completed,
                            }
                        ],
                        [Op.or]: [
                            {
                                role: { [Op.contains]: [constants.ROLE.contentCreater] }
                            },
                            {
                                role: { [Op.contains]: [constants.ROLE.counselor] }
                            }
                        ]
                    },
                    attributes: ['id', 'name', 'userName']
                });
            }
            if (params.gender != 3) {
                prefredCounsellor = yield user_1.userModel.findAll({ where: condition, attributes: ['id', 'name', 'userName'] });
            }
            prefredCounsellor = JSON.parse(JSON.stringify(prefredCounsellor));
            if (prefredCounsellor && prefredCounsellor.length > 0) {
                // fetch and send Notification to all prefredCounsellor
                let usersId = [];
                let notificationToCreate = [];
                prefredCounsellor.forEach((element) => __awaiter(this, void 0, void 0, function* () {
                    let notification = {
                        notificationTitle: "Message added",
                        notificationBody: userExist.userName + " " + "is in dire need of help. Click here to be connected.",
                        userId: element.id,
                        // role: element.role,
                        readStatus: false,
                        // profilePic: userExist.profilePic,
                        createdAt: Date.now(),
                        updatedAt: Date.now()
                    };
                    notificationToCreate.push(notification);
                    notification = {};
                    usersId.push(element.id);
                }));
                yield notifications_1.notificationModel.bulkCreate(notificationToCreate);
                let fcmToken = yield userFcmModel_1.userFcmModel.findAll({ where: { userId: { [Op.in]: usersId } } });
                let findToken = {};
                findToken = fcmToken.map(data => {
                    return data.fcmTokens;
                });
                let pushMessage = {};
                pushMessage = {
                    title: "Message added",
                    body: userExist.userName + " " + "is in dire need of help. Click here to be connected.",
                    data: {
                        senderName: 'SOBER'
                    }
                };
                pushMessage.to = [...new Set(findToken)];
                yield helperFunction.sendPushNotification(pushMessage);
            }
            return messagesAdded;
        });
    }
}
exports.SosService = SosService;
//# sourceMappingURL=sosService.js.map