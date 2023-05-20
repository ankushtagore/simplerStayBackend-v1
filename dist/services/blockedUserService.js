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
exports.BlockedUserService = void 0;
const blockedUserModel_1 = require("../models/blockedUserModel");
const user_1 = require("../models/user");
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const connection_1 = require("../connection");
const app_logger_1 = require("../utils/app-logger");
const message_1 = require("../utils/message");
const appUtils = __importStar(require("../utils/appUtils"));
const support_1 = require("../models/support");
class BlockedUserService {
    blockUsers(body, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info('block user Service', { body, user });
                let insertObj = {
                    blockedTo: body.blockedTo,
                    blockeddBy: user.uid,
                    blockedByRole: user.role,
                    blockToRole: []
                };
                let blockToUserDetail = yield user_1.userModel.findOne({
                    where: {
                        id: body.blockedTo
                    }
                });
                if (!blockToUserDetail)
                    throw new Error(message_1.msg.INVALID_BLOCK_USER_ID);
                blockToUserDetail = JSON.parse(JSON.stringify(blockToUserDetail));
                insertObj.blockToRole = blockToUserDetail.role;
                if (user.uid == body.blockedTo)
                    throw new Error(message_1.msg.BLOCK_USER_SELF);
                let alreadyBlocked = yield blockedUserModel_1.blockedUserModel.findOne({
                    where: {
                        blockedTo: body.blockedTo,
                        blockeddBy: user.uid
                    }
                });
                if (alreadyBlocked)
                    throw new Error(message_1.msg.ALREADY_BLOCK_USER);
                let supportToDetail = yield support_1.supportModel.findOne({ where: { send_by: user.uid, send_by_role: user.role, send_to: body.blockedTo } });
                let supportByDetail = yield support_1.supportModel.findOne({ where: { send_by: body.blockedTo, send_to: user.uid, send_to_role: user.role } });
                if (supportToDetail) {
                    yield support_1.supportModel.destroy({ where: { send_by: user.uid, send_by_role: user.role, send_to: body.blockedTo } });
                    yield Promise.all([
                        connection_1.sequelize.query(`UPDATE counts SET following = following - 1 WHERE user_id =${user.uid}  AND role = ${user.role} AND following > 0`),
                        connection_1.sequelize.query(`UPDATE counts SET followers = followers - 1 WHERE user_id =${body.blockedTo} AND followers > 0`)
                    ]);
                }
                if (supportByDetail) {
                    yield support_1.supportModel.destroy({ where: { send_by: body.blockedTo, send_to: user.uid, send_to_role: user.role } });
                    yield Promise.all([
                        connection_1.sequelize.query(`UPDATE counts SET following = following - 1 WHERE user_id =${body.blockedTo}  AND following > 0`),
                        connection_1.sequelize.query(`UPDATE counts SET followers = followers - 1 WHERE user_id =${user.uid}  AND role = ${user.role}  AND followers > 0`)
                    ]);
                }
                let addBlockUser = yield blockedUserModel_1.blockedUserModel.create(insertObj);
                return addBlockUser;
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in block user", JSON.stringify(err));
                throw new Error(err.message);
            }
        });
    }
    myBoundary(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info('my block user List Service', { params, user });
                let cond = {};
                cond.blockeddBy = user.uid;
                blockedUserModel_1.blockedUserModel.hasOne(user_1.userModel, { foreignKey: 'id', sourceKey: 'blockedTo' });
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let resp = yield blockedUserModel_1.blockedUserModel.findAndCountAll({
                    where: cond,
                    include: [
                        {
                            model: user_1.userModel,
                            attributes: ['name', 'userName', 'profilePic'],
                            require: false
                        }
                    ],
                    limit: limit,
                    offset: offset,
                    order: [["createdAt", "DESC"]]
                });
                return resp;
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in block user", JSON.stringify(err));
                throw new Error(err.message);
            }
        });
    }
    unblockUsers(body, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info('block user Service', { body, user });
                let cond = {
                    blockedTo: body.blockedTo,
                    blockeddBy: user.uid,
                    blockedByRole: user.role,
                };
                let blockToUserDetail = yield user_1.userModel.findOne({
                    where: {
                        id: body.blockedTo
                    }
                });
                if (!blockToUserDetail)
                    throw new Error(message_1.msg.INVALID_BLOCK_USER_ID);
                if (user.uid == body.blockedTo)
                    throw new Error(message_1.msg.UN_BLOCK_USER_SELF);
                let alreadyBlocked = yield blockedUserModel_1.blockedUserModel.findOne({
                    where: {
                        blockedTo: body.blockedTo,
                        blockeddBy: user.uid
                    }
                });
                if (!alreadyBlocked)
                    throw new Error(message_1.msg.ALREADY_UN_BLOCK_USER);
                let addBlockUser = yield blockedUserModel_1.blockedUserModel.destroy({ where: cond });
                return addBlockUser;
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in block user", JSON.stringify(err));
                throw new Error(err.message);
            }
        });
    }
}
exports.BlockedUserService = BlockedUserService;
//# sourceMappingURL=blockedUserService.js.map