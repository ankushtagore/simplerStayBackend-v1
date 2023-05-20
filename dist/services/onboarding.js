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
exports.OnboardingService = void 0;
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const lodash_1 = __importDefault(require("lodash"));
const admin_1 = require("../models/admin");
const message_1 = require("../utils/message");
const appUtils_1 = require("../utils/appUtils");
const helperFunction = __importStar(require("../utils/helperFunction"));
const constant_1 = require("../utils/constant");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const user_1 = require("../models/user");
const notifications_1 = require("../models/notifications");
const userFcmModel_1 = require("../models/userFcmModel");
class OnboardingService {
    signIn(request) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (lodash_1.default.isEmpty(request.body.email.toLowerCase().trim()) || lodash_1.default.isEmpty(request.body.password)) {
                    throw new Error(message_1.msg.REQUEST_VALIDATION_MESSAGE);
                }
                let attributes = ['id', 'name', 'adminRole', 'email', 'adminRole', 'moduleWisePermissions', 'password', 'status', 'createdAt', 'updatedAt'];
                let userExist = yield admin_1.adminModel.findOne({ where: { email: request.body.email.toLowerCase().trim(), }, attributes });
                if (lodash_1.default.isEmpty(userExist)) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                const validPassword = yield (0, appUtils_1.comparePassword)(request.body.password, userExist.password);
                if (!validPassword) {
                    throw new Error(message_1.msg.INVALID_CREDENTIALS);
                }
                let token = yield helperFunction.generateAuthToken(userExist, constants.ROLE.admin, '7d');
                yield admin_1.adminModel.update({ token: token }, { where: { email: request.body.email } });
                return { userExist, token };
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    SendforgotPasswordToken(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let adminDetails = yield admin_1.adminModel.findOne({ where: { email: body.email } });
                if (!adminDetails) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                let token = yield helperFunction.generateForgotPasswordToken(adminDetails, process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES);
                let result = yield admin_1.adminModel.update({ forgotPasswordToken: token }, { where: { email: body.email } });
                if (result) {
                    const mailParams = {};
                    mailParams.to = body.email;
                    mailParams.html = `Hi ${adminDetails.name}
             <br> Click on the link below to reset your password
             <br><a href= "http://d1p6y9zirgkxlx.cloudfront.net/#/reset-password"?${token}>click Here</a><br>
             <br> LINK?token=${token} <br>
             <br> Please Note: For security purposes, th  is link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.`;
                    mailParams.subject = "Reset Password Request";
                    mailParams.name = "SOBER";
                    yield helperFunction.sendEmail(mailParams);
                }
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    setNewPassword(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let adminDetail;
            let comparePassword = params.password === params.confirm_Password;
            if (comparePassword) {
                const decoded = jsonwebtoken_1.default.verify(params.forgotPasswordToken, process.env.FORGOT_PASSWORD_SECRET_KEY);
                adminDetail = yield admin_1.adminModel.findOne({ where: { id: decoded.id } });
                if (!adminDetail) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                if (!adminDetail.forgotPasswordToken) {
                    throw new Error(message_1.msg.INVALID_TOKEN);
                }
                if (adminDetail.forgotPasswordToken == params.forgotPasswordToken) {
                    let passwordhash = yield (0, appUtils_1.bcryptPassword)(params.password);
                    let result = yield admin_1.adminModel.update({ password: passwordhash, forgotPasswordToken: null }, { where: { id: decoded.id } });
                    return result;
                }
                else {
                    throw new Error(message_1.msg.INVALID_TOKEN);
                }
            }
            else {
                throw new Error(message_1.msg.SAME_PASSWORD);
            }
        });
    }
    addSubAdmin(params) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!params.email) {
                throw new Error(message_1.msg.INVALID_EMAIL);
            }
            if (params.email) {
                let emailExists = yield admin_1.adminModel.findOne({ where: { email: params.email } });
                if (emailExists) {
                    throw new Error(message_1.msg.EMAIL_ID_EXISTS);
                }
            }
            if (!params.tempPassword) {
                throw new Error(message_1.msg.TEMP_PASSWORD);
            }
            if (typeof (params.moduleWisePermissions) == "string") {
                params.moduleWisePermissions = params.moduleWisePermissions.split(",");
            }
            const tempPass = params.tempPassword;
            let passwordHash = yield (0, appUtils_1.bcryptPassword)(params.tempPassword);
            params.password = passwordHash;
            params.adminRole = constant_1.ADMIN_ROLE.subAdmin;
            let subAdmin = yield admin_1.adminModel.create(params);
            if (subAdmin) {
                const mailParams = {};
                mailParams.to = params.email;
                mailParams.html = `Hi ${params.name},<br>
         <br> LOGIN CREDS:
         <br>Email:${params.email}
         <br>Password: ${tempPass}
         `;
                mailParams.subject = "Login credentials";
                mailParams.name = "SOBER";
                yield helperFunction.sendEmail(mailParams);
            }
            return subAdmin;
        });
    }
    emailNotificationToUser(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            let roleDetails;
            if (params.role == 1) {
                roleDetails = yield user_1.userModel.findAll({ where: { status: constants.USER_STATUS.active, role: { [Op.contains]: [constants.ROLE.user] } } });
            }
            else if (params.role == 2) {
                roleDetails = yield user_1.userModel.findAll({ where: { collaboratorStatus: constant_1.STATUS.active, role: { [Op.contains]: [constants.ROLE.counselor] } } });
            }
            else if (params.role == 3) {
                roleDetails = yield user_1.userModel.findAll({ where: { collaboratorStatus: constant_1.STATUS.active, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
            }
            else {
                roleDetails = yield user_1.userModel.findAll({
                    where: {
                        [Op.or]: [
                            {
                                collaboratorStatus: constant_1.STATUS.active
                            },
                            {
                                status: constants.USER_STATUS.active
                            }
                        ]
                    }
                });
            }
            roleDetails = JSON.parse(JSON.stringify(roleDetails));
            if (params.notificationType == 1) { //for email  
                let attribute = {
                    subject: params.notificationTitle,
                    text: params.notificationBody,
                    html: `Hi<br>
                <br> working notification`,
                    name: 'Sober'
                };
                yield helperFunction.sendMailNotification(roleDetails, attribute);
            }
            if (params.notificationType == 2) { //for send push
                let usersId = [];
                roleDetails.forEach((element) => __awaiter(this, void 0, void 0, function* () {
                    // push notification
                    usersId.push(element.id);
                }));
                let fcmToken = yield userFcmModel_1.userFcmModel.findAll({ where: { userId: { [Op.in]: usersId } } });
                let findToken = {};
                findToken = fcmToken.map(data => {
                    return data.fcmTokens;
                });
                const fcmTokenArray = findToken.flat();
                let pushMessage = {};
                pushMessage = {
                    title: params.notificationTitle,
                    body: params.notificationBody,
                    data: {
                        senderName: 'SOBER'
                    }
                };
                pushMessage.to = [...new Set(fcmTokenArray)];
                helperFunction.sendPushNotification(pushMessage);
            }
            let userIds = {};
            userIds = roleDetails.map(data => {
                return data.id;
            });
            let notificationToCreate = [];
            for (const element of userIds) {
                let notification = {
                    notificationTitle: params.notificationTitle,
                    notificationBody: params.notificationBody,
                    notificationType: params.notificationType,
                    userId: element,
                    // role: params.role,
                    readStatus: false,
                    createdAt: Date.now(),
                    updatedAt: Date.now()
                };
                notificationToCreate.push(notification);
            }
            yield notifications_1.notificationModel.bulkCreate(notificationToCreate);
        });
    }
    viewSubAdmin(params, userId) {
        return __awaiter(this, void 0, void 0, function* () {
            let adminDetails = yield admin_1.adminModel.findOne({ where: { id: userId.uid, adminRole: constant_1.ADMIN_ROLE.admin } });
            if (!adminDetails) {
                throw new Error(message_1.msg.NOT_ALLOWED);
            }
            let subAdmin = yield admin_1.adminModel.findOne({ where: { id: params.id, adminRole: constant_1.ADMIN_ROLE.subAdmin }, attributes: { exclude: ['password', 'forgotPasswordToken'] }, });
            if (!subAdmin) {
                throw new Error(message_1.msg.USERNOTFOUND);
            }
            return subAdmin;
        });
    }
    deactivateSubAdmin(params, userId) {
        return __awaiter(this, void 0, void 0, function* () {
            let adminDetails = yield admin_1.adminModel.findOne({ where: { id: userId.uid, adminRole: constant_1.ADMIN_ROLE.admin } });
            if (!adminDetails) {
                throw new Error(message_1.msg.NOT_ALLOWED);
            }
            let subAdmin = yield admin_1.adminModel.update({ status: params.status }, { where: { id: params.id }, returning: true, new: true });
            if (!subAdmin) {
                throw new Error(message_1.msg.USERNOTFOUND);
            }
            return subAdmin;
        });
    }
    deleteSubAdmin(params, userId) {
        return __awaiter(this, void 0, void 0, function* () {
            let adminDetails = yield admin_1.adminModel.findOne({ where: { id: userId.uid, adminRole: constant_1.ADMIN_ROLE.admin } });
            if (!adminDetails) {
                throw new Error(message_1.msg.NOT_ALLOWED);
            }
            let subadminDetails = yield admin_1.adminModel.findOne({ where: { id: params.id } });
            if (subadminDetails && subadminDetails.status == constant_1.SUB_ADMIN_STATUS.deleted) {
                throw new Error(message_1.msg.USER_ALREADY_DELETED);
            }
            let subAdmin = yield admin_1.adminModel.update({ status: constant_1.SUB_ADMIN_STATUS.deleted }, { where: { id: params.id }, returning: true, new: true });
            if (!subAdmin) {
                throw new Error(message_1.msg.USERNOTFOUND);
            }
            return subAdmin;
        });
    }
    // subAdminList 
    subAdminList(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let attributes = ['id', 'name', 'email', 'moduleWisePermissions', 'phoneNumber', 'status'];
                let condition = {};
                condition = {
                    adminRole: constants.ADMIN_ROLE.subAdmin,
                    status: { [Op.ne]: constants.SUB_ADMIN_STATUS.deleted }
                };
                if (params.status) {
                    condition = Object.assign(Object.assign({}, condition), { status: { [Op.eq]: params.status == 0 ? constants.SUB_ADMIN_STATUS.inActive : constants.SUB_ADMIN_STATUS.active } });
                }
                if (params.searchKey) {
                    condition = Object.assign(Object.assign({}, condition), { [Op.or]: [
                            {
                                name: { [Op.iLike]: '%' + params.searchKey + '%' },
                            },
                            {
                                email: { [Op.iLike]: '%' + params.searchKey + '%' }
                            },
                            {
                                phoneNumber: { [Op.iLike]: '%' + params.searchKey + '%' }
                            }
                        ] });
                }
                let list = yield admin_1.adminModel.findAndCountAll({
                    where: condition,
                    attributes: attributes,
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
}
exports.OnboardingService = OnboardingService;
//# sourceMappingURL=onboarding.js.map