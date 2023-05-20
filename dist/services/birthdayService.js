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
exports.BirthdayManagementService = void 0;
const timeLinePostModel_1 = require("../models/timeLinePostModel");
const appUtils = __importStar(require("../utils/appUtils"));
const constants = __importStar(require("../utils/constant"));
const message_1 = require("../utils/message");
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const user_1 = require("../models/user");
class BirthdayManagementService {
    wishBirthday(body, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                body.idPostBy = user.uid;
                /*********************Logic for putting role of wished by******************** */
                let existUser = yield user_1.userModel.findOne({
                    where: { id: user.uid },
                    attributes: ['role'],
                    raw: true
                });
                if (!existUser) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                existUser = JSON.parse(JSON.stringify(existUser));
                if (existUser.role.includes(constants.ROLE.user))
                    body.rolePostBy = [constants.ROLE.user];
                else
                    body.rolePostBy = [constants.ROLE.contentCreater];
                /*********************Logic for putting role of wished To******************** */
                existUser = yield user_1.userModel.findOne({
                    where: { id: body.idPostedTo },
                    attributes: ['role'],
                    raw: true
                });
                if (!existUser) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                existUser = JSON.parse(JSON.stringify(existUser));
                if (existUser.role.includes(constants.ROLE.user))
                    body.rolePostedTo = [constants.ROLE.user];
                else
                    body.rolePostedTo = [constants.ROLE.contentCreater];
                let data = yield timeLinePostModel_1.timelinePostModel.create(body);
                return data;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    deleteBirthday(body, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let query = { id: user.uid };
                query[Op.or] = [
                    {
                        role: { [Op.contains]: [constants.ROLE.user] }
                    },
                    {
                        role: { [Op.contains]: [constants.ROLE.contentCreater] }
                    }
                ];
                let existUser = yield user_1.userModel.findOne({
                    where: query,
                    attributes: ['role'],
                    raw: true
                });
                if (!existUser) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                let existPost = yield timeLinePostModel_1.timelinePostModel.findOne({ where: { id: body.id } });
                if (!existPost)
                    throw new Error(message_1.msg.BIRTHDAY_ID);
                existPost = JSON.parse(JSON.stringify(existPost));
                if (existPost.idPostedTo !== user.uid)
                    throw new Error(message_1.msg.BIRTHDAY_DELETE_PERMISSION);
                let data = yield timeLinePostModel_1.timelinePostModel.destroy({ where: { id: body.id } });
                return data;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    timelineBirthday(body, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (user.role == constants.ROLE.counselor)
                    throw new Error(message_1.msg.UNAUTHORISED_ACCOUNT);
                let query = { id: user.uid };
                if (body.id) {
                    query.id = body.id;
                    let existUser = yield user_1.userModel.findOne({
                        where: query,
                        attributes: ['role'],
                        raw: true
                    });
                    if (!existUser) {
                        throw new Error(message_1.msg.INVALID_BLOCK_USER_ID);
                    }
                }
                let [offset, limit] = appUtils.pagination(body.page, body.page_size);
                timeLinePostModel_1.timelinePostModel.hasOne(user_1.userModel, { foreignKey: 'id', sourceKey: 'idPostBy' });
                let existPost = yield timeLinePostModel_1.timelinePostModel.findAndCountAll({
                    where: { idPostedTo: query.id },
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
                return existPost;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
}
exports.BirthdayManagementService = BirthdayManagementService;
//# sourceMappingURL=birthdayService.js.map