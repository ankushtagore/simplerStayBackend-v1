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
exports.UserManagementService = void 0;
const user_1 = require("../models/user");
const addressModel_1 = require("../models/addressModel");
const lodash_1 = __importDefault(require("lodash"));
const appUtils = __importStar(require("../utils/appUtils"));
const constants = __importStar(require("../utils/constant"));
const message_1 = require("../utils/message");
const helperFunction = __importStar(require("../utils/helperFunction"));
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const connection_1 = require("../connection");
const moment = require('moment');
const app_logger_1 = require("../utils/app-logger");
const sequelize_1 = require("sequelize");
class UserManagementService {
    userList(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let attribute = ['id', 'name', 'userName', 'email', 'status', 'createdAt', 'role'];
                let whereStatement = {};
                whereStatement = {
                    role: { [Op.contains]: [constants.ROLE.user] },
                    isCompleted: true,
                    status: {
                        [Op.ne]: [constants.USER_STATUS.deleted]
                    },
                };
                if (params.status) {
                    whereStatement = Object.assign(Object.assign({}, whereStatement), { status: params.status == 0 ? constants.USER_STATUS.inActive : params.status == 1 ? constants.USER_STATUS.active : {
                            [Op.ne]: constants.USER_STATUS.deleted
                        } });
                }
                if (params.searchKey) {
                    whereStatement = Object.assign(Object.assign({}, whereStatement), { [Op.or]: [
                            {
                                name: { [Op.iLike]: '%' + params.searchKey + '%' }
                            },
                            {
                                email: { [Op.iLike]: '%' + params.searchKey + '%' }
                            },
                            {
                                userName: { [Op.iLike]: '%' + params.searchKey + '%' }
                            },
                            {
                                phoneNumber: { [Op.iLike]: '%' + params.searchKey + '%' }
                            }
                        ] });
                }
                let list = yield user_1.userModel.findAndCountAll({
                    where: whereStatement,
                    attributes: attribute,
                    limit: limit,
                    offset: offset,
                    order: [['createdAt', 'DESC']]
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    viewProfile(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let attributes = ['id', 'name', 'userName', 'email', 'aboutMe', 'role', 'status', 'profilePic', 'createdAt', 'addictionStory'];
                let condition = {
                    where: {
                        id: params.userId,
                        status: {
                            [Op.ne]: constants.USER_STATUS.deleted
                        },
                        role: { [Op.contains]: [constants.ROLE.user] },
                        isCompleted: true,
                    }, attributes: attributes, raw: true
                };
                let userExist = yield user_1.userModel.findOne(condition);
                if (!userExist) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                return userExist;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    deleteUser(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let userExist = yield user_1.userModel.findOne({
                    where: {
                        id: params.id, isCompleted: true, role: { [Op.contains]: [constants.ROLE.user] },
                    }
                });
                if (!userExist) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                else {
                    if (userExist && userExist.status == constants.USER_STATUS.deleted) {
                        throw new Error(message_1.msg.USER_ALREADY_DELETED);
                    }
                    else {
                        let updateData = {};
                        updateData.status = constants.USER_STATUS.deleted;
                        let userDeleted = yield user_1.userModel.update(updateData, { where: { id: params.id } });
                        return userDeleted;
                    }
                }
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    activateOrDeActivate(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let userExist = yield user_1.userModel.findOne({
                    where: {
                        id: params.id,
                        status: {
                            [Op.ne]: constants.USER_STATUS.deleted
                        },
                        role: { [Op.contains]: [constants.ROLE.user] },
                        isCompleted: true
                    }
                });
                if (!userExist) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                else {
                    if (userExist && userExist.status == constants.USER_STATUS.deleted) {
                        throw new Error(message_1.msg.USER_ALREADY_DELETED);
                    }
                    else {
                        let updateData = {};
                        if (params.status == 0) {
                            updateData.status = constants.USER_STATUS.inActive;
                        }
                        if (params.status == 1) {
                            updateData.status = constants.USER_STATUS.active;
                        }
                        yield user_1.userModel.update(updateData, { where: { id: params.id } });
                        if (params.status == 0) {
                            return false;
                        }
                        else if (params.status == 1) {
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
    signUp(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                params.email = params.email.trim();
                let tableName = user_1.userModel;
                let query = { isCompleted: true };
                query[Op.or] = [
                    {
                        email: params.email.trim()
                    },
                    {
                        userName: params.userName.trim()
                    },
                ];
                params.userType = Number(params.userType);
                /******************For Pop up between consellor and content creator if exist **********************/
                if (params.userType == constants.ROLE.contentCreater) {
                    params.role = [constants.ROLE.contentCreater];
                    params.contentCreatorStatus = constants.ContentCreator_Status.pending;
                    params.status = constants.STATUS.pending;
                    query.role = { [Op.contains]: [constants.ROLE.counselor] };
                    let userNameExist = yield tableName.findOne({ where: query });
                    if (userNameExist)
                        throw new Error(message_1.msg.ALREADY_EXIST_AS_CONSELLOR);
                }
                /******************For Pop up between consellor and content creator if exist **********************/
                else if (params.userType == constants.ROLE.counselor) {
                    params.role = [constants.ROLE.counselor];
                    params.collaboratorStatus = constants.STATUS.pending;
                    query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
                    let userNameExist = yield tableName.findOne({ where: query });
                    if (userNameExist)
                        throw new Error(message_1.msg.ALREADY_EXIST_AS_CONTENT_CREATOR);
                }
                else {
                    query.role = { [Op.contains]: [constants.ROLE.counselor] };
                    params.role = [constants.ROLE.user];
                }
                params.isCompleted = false;
                /******************For Hashing password **********************/
                let passwordHash = yield appUtils.bcryptPassword(params.password);
                params.password = passwordHash;
                /******************For Anonymus User **********************/
                if (params.anonymusUser) {
                    params.name = "Anonymous";
                }
                /******************check for existing email ****************************************/
                let userEmailExist = yield tableName.findOne({ where: { email: params.email, isCompleted: true } });
                if (userEmailExist)
                    throw new Error(message_1.msg.EMAIL_ID_EXISTS);
                /******************check for existing user Name ****************************************/
                let userNameExist = yield tableName.findOne({ where: { userName: params.userName, isCompleted: true } });
                if (userNameExist)
                    throw new Error(message_1.msg.USER_NAME);
                userEmailExist = yield tableName.findOne({ where: { email: params.email, isCompleted: false } });
                if (userEmailExist) {
                    userEmailExist = JSON.parse(JSON.stringify(userEmailExist));
                    if (params.userName == userEmailExist.userName) {
                        yield tableName.update({ role: params.role }, { where: { id: userEmailExist.id } });
                        yield this.resendOTP(params);
                    }
                    else {
                        let userNameExist = yield tableName.findOne({ where: { userName: params.userName } });
                        if (userNameExist)
                            throw new Error(message_1.msg.USER_NAME);
                        yield tableName.update({ userName: params.userName, role: params.role }, { where: { id: userEmailExist.id } });
                        yield this.resendOTP(params);
                    }
                }
                else {
                    let userNameExist = yield tableName.findOne({ where: { userName: params.userName } });
                    if (userNameExist)
                        throw new Error(message_1.msg.USER_NAME);
                    yield tableName.create(params);
                    yield this.resendOTP(params);
                }
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    resendOTP(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let query = {};
            query.email = params.email;
            params.userType = Number(params.userType);
            if (params.userType == constants.ROLE.contentCreater) {
                query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
            }
            else if (params.userType == constants.ROLE.counselor) {
                query.role = { [Op.contains]: [constants.ROLE.counselor] };
            }
            else {
                query.role = { [Op.contains]: [constants.ROLE.user] };
            }
            let user = yield user_1.userModel.findOne({ where: query });
            if (lodash_1.default.isEmpty(user)) {
                throw new Error(message_1.msg.INVALID_EMAIL);
            }
            let otp = appUtils.generateRandom(4);
            yield user_1.userModel.update({ otp: otp, emailOtpExpiry: Date.now() + 150000 }, { where: query });
            if (params.email) {
                const mailParams = {};
                mailParams.to = params.email;
                mailParams.html = `
         Your OTP for verification is ${otp}
         <br> Please Note: For security purposes, this link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.
         `;
                mailParams.subject = "Verify Email";
                mailParams.name = "SOBER";
                app_logger_1.AppLogger.debug("email", JSON.stringify(mailParams));
                yield helperFunction.sendEmail(mailParams);
            }
        });
    }
    emailverify(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let query = {};
                params.userType = Number(params.userType);
                if (params.userType == constants.ROLE.contentCreater) {
                    query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
                }
                else if (params.userType == constants.ROLE.counselor) {
                    query.role = { [Op.contains]: [constants.ROLE.counselor] };
                }
                else {
                    query.role = { [Op.contains]: [constants.ROLE.user] };
                }
                query.email = params.email.trim();
                let user = yield user_1.userModel.findOne({ where: query });
                if (lodash_1.default.isEmpty(user)) {
                    throw new Error(message_1.msg.INVALID_EMAIL);
                }
                if (user.isEmailVerified === true)
                    throw new Error(message_1.msg.EMAIL_ALREADY_VERIFIED);
                if (user.emailOtpExpiry && params.otp) {
                    if (Date.now() > Number(user.emailOtpExpiry))
                        throw new Error(message_1.msg.ERROR_OTP_EXPIRED);
                    if (params.otp == user.otp) {
                        yield user_1.userModel.update({ isEmailVerified: true, otp: null, emailOtpExpiry: null, isCompleted: true }, { where: query });
                        let userFinalData = yield user_1.userModel.findOne({ where: query });
                        let token = yield helperFunction.generateAuthToken(userFinalData, params.userType || constants.ROLE.user, '7d');
                        return { userFinalData, token };
                    }
                    else
                        throw new Error(message_1.msg.INVALID_OTP);
                }
                else
                    throw new Error(message_1.msg.INVALID_OTP);
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in email verify", JSON.stringify(err));
                throw new Error(err.message);
            }
        });
    }
    otpverify(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let query = {};
                params.userType = Number(params.userType);
                if (params.userType == constants.ROLE.contentCreater) {
                    query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
                }
                else if (params.userType == constants.ROLE.counselor) {
                    query.role = { [Op.contains]: [constants.ROLE.counselor] };
                }
                else {
                    query.role = { [Op.contains]: [constants.ROLE.user] };
                }
                query.email = params.email.trim();
                let user = yield user_1.userModel.findOne({ where: query });
                if (lodash_1.default.isEmpty(user)) {
                    throw new Error(message_1.msg.INVALID_EMAIL);
                }
                if (user.emailOtpExpiry && params.otp) {
                    if (Date.now() > Number(user.emailOtpExpiry))
                        throw new Error(message_1.msg.ERROR_OTP_EXPIRED);
                    if (params.otp == user.otp) {
                        return {};
                    }
                    else
                        throw new Error(message_1.msg.INVALID_OTP);
                }
                else
                    throw new Error(message_1.msg.INVALID_OTP);
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in otp verify for sign up", JSON.stringify(err));
                throw new Error(err.message);
            }
        });
    }
    signIn(request) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (lodash_1.default.isEmpty(request.body.email.trim()) || lodash_1.default.isEmpty(request.body.password)) {
                    throw new Error(message_1.msg.REQUEST_VALIDATION_MESSAGE);
                }
                let query = {};
                request.body.userType = Number(request.body.userType);
                if (request.body.userType == constants.ROLE.contentCreater) {
                    query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
                }
                else if (request.body.userType == constants.ROLE.counselor) {
                    query.role = { [Op.contains]: [constants.ROLE.counselor] };
                }
                else {
                    query.role = { [Op.contains]: [constants.ROLE.user] };
                }
                if (request.body.userType == constants.ROLE.counselor) {
                    query[Op.or] = [
                        {
                            collaboratorStatus: { [Op.eq]: [constants.STATUS.active] }
                        },
                        {
                            collaboratorStatus: { [Op.eq]: [constants.STATUS.pending] }
                        },
                    ];
                }
                if (request.body.userType == constants.ROLE.contentCreater) {
                    query[Op.or] = [
                        {
                            contentCreatorStatus: { [Op.eq]: [constants.STATUS.active] }
                        },
                        {
                            contentCreatorStatus: { [Op.eq]: [constants.STATUS.pending] }
                        },
                    ];
                }
                query[Op.or] = [
                    {
                        email: request.body.email.trim()
                    },
                    {
                        userName: request.body.email.trim()
                    },
                ];
                query.isCompleted = true;
                let attributes = ['id', 'name', 'email', 'userName', 'phoneNumber', 'anonymusUser', 'createdAt', 'updatedAt', 'password', 'role'];
                let userExist = yield user_1.userModel.findOne({
                    where: query,
                    attributes
                });
                if (lodash_1.default.isEmpty(userExist)) {
                    throw new Error(message_1.msg.INVALID_EMAIL_USERNAME);
                }
                const validPassword = yield appUtils.comparePassword(request.body.password, userExist.password);
                if (!validPassword) {
                    throw new Error(message_1.msg.WRONG_PASSWORD);
                }
                let token = yield helperFunction.generateAuthToken(userExist, request.body.userType || constants.ROLE.user, '7d');
                return { userExist, token };
            }
            catch (error) {
                app_logger_1.AppLogger.error('error in sigin', error);
                throw new Error(error.message);
            }
        });
    }
    SendforgotPasswordOtp(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let query = {};
                body.userType = Number(body.userType);
                if (body.userType == constants.ROLE.contentCreater) {
                    query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
                }
                else if (body.userType == constants.ROLE.counselor) {
                    query.role = { [Op.contains]: [constants.ROLE.counselor] };
                }
                else {
                    query.role = { [Op.contains]: [constants.ROLE.user] };
                }
                query.email = body.email.trim();
                query.isCompleted = true;
                let userDetails = yield user_1.userModel.findOne({ where: query });
                if (!userDetails) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                let otp = appUtils.generateRandom(4);
                let result = yield user_1.userModel.update({ otp: otp, emailOtpExpiry: Date.now() + 150000 }, { where: query });
                if (result) {
                    const mailParams = {};
                    mailParams.to = body.email;
                    mailParams.html = `Hi ${userDetails.name}
             <br> OTP to reset your password is ${otp} <br>
             <br> Please Note: For security purposes, th  is link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.
             `;
                    mailParams.subject = "Reset Password Request";
                    mailParams.name = "SOBER";
                    yield helperFunction.sendEmail(mailParams);
                }
            }
            catch (error) {
                app_logger_1.AppLogger.error("error in sending otp for forgot password", JSON.stringify(error));
                throw new Error(error);
            }
        });
    }
    setNewPassword(params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let query = {};
                params.userType = Number(params.userType);
                if (params.userType == constants.ROLE.contentCreater) {
                    query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
                }
                else if (params.userType == constants.ROLE.counselor) {
                    query.role = { [Op.contains]: [constants.ROLE.counselor] };
                }
                else {
                    query.role = { [Op.contains]: [constants.ROLE.user] };
                }
                query.email = params.email.trim();
                query.isCompleted = true;
                let userDetail;
                let comparePassword = params.password === params.confirm_Password;
                if (comparePassword) {
                    userDetail = yield user_1.userModel.findOne({ where: query });
                    if (!userDetail) {
                        throw new Error(message_1.msg.USERNOTFOUND);
                    }
                    if (userDetail.emailOtpExpiry) {
                        if (Date.now() > Number(userDetail.emailOtpExpiry))
                            throw new Error(message_1.msg.ERROR_OTP_EXPIRED);
                        if (params.otp != userDetail.otp)
                            throw new Error(message_1.msg.INVALID_OTP);
                        if (userDetail.otp == params.otp) {
                            const validPassword = yield appUtils.comparePassword(params.password, userDetail.password);
                            if (validPassword)
                                throw new Error(message_1.msg.CURRENT_PASSWORD_ALREADY_USED);
                            let passwordhash = yield appUtils.bcryptPassword(params.password);
                            let result = yield user_1.userModel.update({ password: passwordhash, otp: null, emailOtpExpiry: null }, { where: query });
                            return result;
                        }
                    }
                    else {
                        throw new Error(message_1.msg.ERROR_OTP_EXPIRED);
                    }
                }
                else {
                    throw new Error(message_1.msg.SAME_PASSWORD);
                }
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    addAddress(user, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                body.userType = Number(user.role);
                body.userId = user.uid;
                let userDetail = yield user_1.userModel.findOne({
                    where: {
                        id: body.userId,
                        isCompleted: true,
                        role: { [Op.contains]: [body.userType] }
                    }
                });
                if (!userDetail) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                let addAddressDetail = yield addressModel_1.addresssModel.findOne({ where: { userId: body.userId, userType: body.userType, address: body.address } });
                if (!addAddressDetail) {
                    body.point = {
                        type: 'Point',
                        coordinates: [body.latitude, body.longitude]
                    };
                    yield addressModel_1.addresssModel.update({ isDefault: false }, { where: { userId: body.userId, userType: body.userType } });
                    return addressModel_1.addresssModel.create(body);
                }
                else {
                    addAddressDetail = JSON.parse(JSON.stringify(addAddressDetail));
                    let updateObject = {
                        point: {
                            type: 'Point',
                            coordinates: [body.latitude, body.longitude]
                        },
                        city: body.city,
                        state: body.state,
                        zipCode: body.zipCode,
                        isDefault: true
                    };
                    yield addressModel_1.addresssModel.update({ isDefault: false }, { where: { userId: body.userId, userType: body.userType } });
                    let addreessUpdate = yield addressModel_1.addresssModel.update(updateObject, { where: { id: addAddressDetail.id } });
                    return addreessUpdate;
                }
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in set addresss", JSON.stringify(err));
                throw new Error(err);
            }
        });
    }
    getAddress(user, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                body.userType = Number(user.role);
                body.userId = user.uid;
                let userDetail = yield user_1.userModel.findOne({ where: { id: Number(body.userId), isCompleted: true } });
                if (!userDetail) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                let addressDetail = yield addressModel_1.addresssModel.findAll({
                    where: {
                        userId: Number(body.userId), userType: body.userType,
                    },
                    order: [['updatedAt', 'DESC']]
                });
                return addressDetail;
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in get addresss", JSON.stringify(err));
                throw new Error(err);
            }
        });
    }
    clearAddress(user, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                body.userType = Number(user.role);
                body.userId = user.uid;
                let userDetail = yield user_1.userModel.findOne({ where: { id: user.uid, isCompleted: true } });
                if (!userDetail) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                let clearAddressDetail = yield addressModel_1.addresssModel.destroy({ where: { userId: user.uid, userType: body.userType, isDefault: false } });
                return clearAddressDetail;
            }
            catch (err) {
                throw new Error(err);
            }
        });
    }
    profileSetup(user, param) {
        return __awaiter(this, void 0, void 0, function* () {
            let userInfo = yield user_1.userModel.findOne({ where: { id: user.uid } });
            if (!userInfo) {
                throw new Error(message_1.msg.USERNOTFOUND);
            }
            if (param && typeof (param.addictionIds) == "string") {
                param.addictionIds = param.addictionIds.split(",");
            }
            let update = Object.assign(Object.assign({}, param), { profileSetupStep: constants.PROFILE_SETUP.profileInfo });
            if ((userInfo.profileSetup == constants.PROFILE_SETUP.profileInfo || update.profileSetup == constants.PROFILE_SETUP.profileInfo) && param.profilePic) {
                update.profilePic = param.profilePic;
            }
            return user_1.userModel.update(update, { where: { id: user.uid }, returning: true, new: true });
        });
    }
    home(user, param) {
        return __awaiter(this, void 0, void 0, function* () {
            if (user.role == constants.ROLE.counselor)
                throw new Error(message_1.msg.UNAUTHORISED_ACCOUNT);
            /****************************Variable declarations ***********************************/
            param.type = Number(param.type);
            let month = moment().month() + 1;
            let today = moment().date();
            /************ Finding records of users who have birthday today************** */
            let [offset, limit] = appUtils.pagination(param.page, param.page_size);
            if (param.type === 1) {
                let rawCoustomerBirthdayQuery = `SELECT "users"."id", "name", "profilePic", 
        (date_part('year', CURRENT_DATE::date) - date_part('year', "soberDate")) * 12 +
        (date_part('month', CURRENT_DATE::date) - date_part('month',"soberDate")) as noOfMonths,
        "soberDate" ,"support"."send_by_role"  FROM "users" AS "users"
        LEFT OUTER JOIN "support" AS "support" ON "users"."id" = "support"."send_to" AND "support"."send_by" = ${user.uid}
        WHERE ("users"."isCompleted" = true AND "users"."id" != ${user.uid} AND EXTRACT(Month from "soberDate")=(${month}) AND EXTRACT(Day from "soberDate")=(${today})) AND "support"."send_by_role" IS NOT NULL ORDER BY "users"."name" LIMIT ${limit} OFFSET ${offset}`;
                let birthdays = yield connection_1.sequelize.query(rawCoustomerBirthdayQuery, { type: sequelize_1.QueryTypes.SELECT });
                return birthdays;
            }
            /**************************other Birthday List **************************/
            if (param.type === 2) {
                let rawCoustomerBirthdayQuery = `SELECT "users"."id", "name", "profilePic", 
            (date_part('year', CURRENT_DATE::date) - date_part('year', "soberDate")) * 12 +
            (date_part('month', CURRENT_DATE::date) - date_part('month',"soberDate")) as noOfMonths,
            "soberDate" ,"support"."send_by_role"  FROM "users" AS "users"
            LEFT OUTER JOIN "support" AS "support" ON "users"."id" = "support"."send_to" AND "support"."send_by" = ${user.uid}
            WHERE ("users"."isCompleted" = true AND "users"."id" != ${user.uid} AND EXTRACT(Month from "soberDate")=(${month}) AND EXTRACT(Day from "soberDate")=(${today})) AND "support"."send_by_role" IS NULL ORDER BY "users"."name" LIMIT ${limit} OFFSET ${offset}`;
                let birthdays = yield connection_1.sequelize.query(rawCoustomerBirthdayQuery, { type: sequelize_1.QueryTypes.SELECT });
                return birthdays;
            }
        });
    }
    /**************** DELETE MY ACCOUNT API ******************** */
    deleteMyAccount(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let userExist = yield user_1.userModel.findOne({ where: { id: user.uid } });
                if (!userExist) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                return user_1.userModel.destroy({ where: { id: user.uid } });
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    changePassword(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let userExist = yield user_1.userModel.findOne({ where: { id: user.uid } });
                if (!userExist) {
                    throw new Error(message_1.msg.USERNOTFOUND);
                }
                let compare = params.newPassword === params.confirmPassword;
                if (compare) {
                    let comparePassword = yield appUtils.comparePassword(params.currentPassword, userExist.password);
                    if (comparePassword) {
                        if (params.newPassword !== params.currentPassword) {
                            let passwordhash = yield appUtils.bcryptPassword(params.newPassword);
                            let updateData = {};
                            updateData.password = passwordhash;
                            return user_1.userModel.update(updateData, { where: { id: user.uid } });
                        }
                        else {
                            throw new Error(message_1.msg.NOT_SAME_PASSWORD);
                        }
                    }
                    else {
                        throw new Error(message_1.msg.CURRENT_PASSWORD_DOES_NOT_MATCH);
                    }
                }
                else {
                    throw new Error(message_1.msg.NOT_SAME_PASSWORD);
                }
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
}
exports.UserManagementService = UserManagementService;
//# sourceMappingURL=userManagementService.js.map