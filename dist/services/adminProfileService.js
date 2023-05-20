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
exports.AdminProfileServices = void 0;
const Sequelize = require('sequelize');
const admin_1 = require("../models/admin");
const message_1 = require("../utils/message");
const helperFunction = __importStar(require("../utils/helperFunction"));
const appUtils = __importStar(require("../utils/appUtils"));
class AdminProfileServices {
    viewProfile(user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let condition = { where: { id: user.uid }, attributes: ['id', 'name', 'adminRole', 'email', 'adminRole', 'moduleWisePermissions', 'status', 'createdAt', 'updatedAt', 'profilePic'] };
                let adminExist = yield admin_1.adminModel.findOne(condition);
                if (!adminExist) {
                    throw new Error(message_1.msg.ADMIN_NOT_FOUND);
                }
                return adminExist;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    updateProfile(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let adminDetails = yield admin_1.adminModel.findOne({ where: { id: user.uid }, raw: true });
                let update = {};
                let token;
                if (params.name) {
                    update.name = params.name;
                }
                if (params.profilePic) {
                    update.profilePic = params.profilePic;
                }
                if (params.email && params.email != adminDetails.email) {
                    update.email = params.email;
                    // update.profilePic = params.profilePic
                    token = yield helperFunction.generateForgotPasswordToken(user.uid, process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES);
                    // update.emailVerificationToken = token.
                }
                let condition = { where: { id: user.uid } };
                yield admin_1.adminModel.update(update, condition);
                if (params.email && params.email != adminDetails.email) {
                    const mailParams = {};
                    mailParams.to = params.email;
                    mailParams.html = `
             Email sent please follow the verification link sent to your email address to verify the email id.
             <br> url ?token=${token.token}
             <br> Please Note: For security purposes, this link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.
             `;
                    mailParams.subject = "Verify Email";
                    mailParams.name = "SOBER";
                    yield helperFunction.sendEmail(mailParams);
                }
                return true;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    changePassword(params, userId) {
        return __awaiter(this, void 0, void 0, function* () {
            if (params.newPassword !== params.confirmNewPassword) {
                throw new Error(message_1.msg.SAME_PASSWORD);
            }
            let userDetail = yield admin_1.adminModel.findOne({ where: { id: userId.uid } });
            let comparePassword = yield appUtils.comparePassword(params.oldPassword, userDetail.password);
            if (comparePassword) {
                let passwordhash = yield appUtils.bcryptPassword(params.newPassword);
                let newpassvalidation = yield appUtils.comparePassword(params.newPassword, userDetail.password);
                if (newpassvalidation) {
                    throw new Error(message_1.msg.NEW_PASSWORD_SAME);
                }
                return admin_1.adminModel.update({ password: passwordhash }, { where: { id: userId.uid } });
            }
            else {
                throw new Error(message_1.msg.ENTER_VALID_PASSWORD);
            }
        });
    }
}
exports.AdminProfileServices = AdminProfileServices;
//# sourceMappingURL=adminProfileService.js.map