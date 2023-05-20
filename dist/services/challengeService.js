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
exports.ChallengeServices = void 0;
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const challengeModel_1 = require("../models/challengeModel");
const challengeCommentsModel_1 = require("../models/challengeCommentsModel");
const message_1 = require("../utils/message");
const appUtils = __importStar(require("../utils/appUtils"));
const app_logger_1 = require("../utils/app-logger");
const constants = __importStar(require("../utils/constant"));
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
class ChallengeServices {
    addChallenge(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.debug("Payload", JSON.stringify(body));
                let newChallenge = yield challengeModel_1.challengeModel.create(body);
                return newChallenge;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    listOfChallenge(req) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info('List of Chalenge Function', JSON.stringify(req));
                let [offset, limit] = appUtils.pagination(req.page, req.pageSize);
                let attribute = ["id", "title", "category", "description", "content", "contentType", "createdAt"];
                let condition = { isDeleted: false };
                if (req.category)
                    condition.category = req.category;
                if (req.searchKey) {
                    condition = Object.assign(Object.assign({}, condition), { [Op.or]: [
                            {
                                title: { [Op.iLike]: '%' + req.searchKey + '%' },
                            }
                        ] });
                }
                let allChalllenges = yield challengeModel_1.challengeModel.findAndCountAll({ where: condition, attributes: attribute, offset: offset, limit: limit, raw: true });
                return allChalllenges;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    viewChallenge(query) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let challenge = yield challengeModel_1.challengeModel.findOne({ where: { id: Number(query.id) } });
                if (!challenge)
                    throw new Error(message_1.msg.INCORRECT_CHALLENGE);
                else
                    return challenge;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    updateChallenge(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.debug('Update Chalenge Function', JSON.stringify(body));
                let { title, category, description, content, contentType } = body;
                let existChallenge = yield challengeModel_1.challengeModel.findOne({ where: { id: Number(body.id) } });
                if (!existChallenge)
                    throw new Error(message_1.msg.INCORRECT_CHALLENGE);
                let upDateObj = {};
                if (title)
                    upDateObj.title = title;
                if (category)
                    upDateObj.category = category;
                if (description)
                    upDateObj.description = description;
                if (content)
                    upDateObj.content = content;
                if (contentType)
                    upDateObj.contentType = contentType;
                yield challengeModel_1.challengeModel.update(upDateObj, { where: { id: body.id } });
                return {};
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    deleteChallenge(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let existChallenge = yield challengeModel_1.challengeModel.findOne({ where: { id: Number(body.id) } });
                if (!existChallenge)
                    throw new Error(message_1.msg.INCORRECT_CHALLENGE);
                let upDateObj = { isDeleted: true };
                let challenge = yield challengeModel_1.challengeModel.update(upDateObj, { where: { id: body.id } });
                return challenge;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    markAsCompleteChalenge(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let existChallenge = yield challengeModel_1.challengeModel.findOne({ where: { id: Number(body.id) } });
                if (!existChallenge)
                    throw new Error(message_1.msg.INCORRECT_CHALLENGE);
                let upDateObj = { isCompleted: true };
                let challenge = yield challengeModel_1.challengeModel.update(upDateObj, { where: { id: body.id } });
                return challenge;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    addComment(body, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let existChallenge = yield challengeModel_1.challengeModel.findOne({ where: { id: Number(body.challengeId) } });
                if (!existChallenge)
                    throw new Error(message_1.msg.INCORRECT_CHALLENGE);
                body.addedBy = user.uid;
                app_logger_1.AppLogger.info('Add Comment Function in', { body, user });
                let newChallenge = yield challengeCommentsModel_1.challengeCommentModel.create(body);
                return newChallenge;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    listOfComments(req) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info('List of comments Function', req);
                let existChallenge = yield challengeModel_1.challengeModel.findOne({ where: { id: Number(req.challengeId) } });
                if (!existChallenge)
                    throw new Error(message_1.msg.INCORRECT_CHALLENGE);
                let rawDataQuery = `
                SELECT "challengeComments"."id"
                    ,"challengeComments"."comment"
                    ,"challengeComments"."challengeId"
                    ,"challengeComments"."addedByRole"
                    ,"challengeComments"."createdAt"
                    ,"user"."id" AS "user.id"
                    ,"user"."name" AS "user.name"
                    ,"user"."profilePic" AS "user.profilePic"
                    ,"collaborator"."id" AS "collaborator.id"
                    ,"collaborator"."name" AS "collaborator.name"
                    ,"collaborator"."profilePic" AS "collaborator.profilePic"
                    ,"admin"."id" AS "admin.id"
                    ,"admin"."name" AS "admin.name"
                    ,"admin"."profilePic" AS "admin.profilePic"
                FROM "challengeComments" AS "challengeComments"
                LEFT OUTER JOIN "users" AS "user" ON "challengeComments"."addedByRole" = ${constants.ROLE.user}
                    AND "challengeComments"."addedBy" = "user"."id"
                LEFT OUTER JOIN "collaborator" AS "collaborator" ON (
                        "challengeComments"."addedByRole" = ${constants.ROLE.contentCreater}
                        OR "challengeComments"."addedByRole" = ${constants.ROLE.counselor}
                        )
                    AND "challengeComments"."addedBy" = "collaborator"."id"
                LEFT OUTER JOIN "admins" AS "admin" ON "challengeComments"."addedByRole" = ${constants.ROLE.admin}
                    AND "challengeComments"."addedBy" = "admin"."id"
                WHERE "challengeComments"."isDeleted" = false
                    AND "challengeComments"."challengeId" = ${req.challengeId}`;
                let allComments = yield connection_1.sequelize.query(rawDataQuery, { type: sequelize_1.QueryTypes.SELECT });
                allComments = {
                    count: allComments.length,
                    rows: allComments
                };
                /****************************converting for Final  response  *****************/
                let finalData = {
                    count: allComments.count,
                    rows: []
                };
                for (const iterator of allComments.rows) {
                    let dataObject = {};
                    dataObject.id = iterator.id;
                    dataObject.comment = iterator.comment;
                    dataObject.challengeId = iterator.challengeId;
                    dataObject.addedByRole = iterator.addedByRole;
                    dataObject.createdAt = iterator.createdAt;
                    if (iterator.addedByRole == constants.ROLE.user) {
                        dataObject.name = iterator["user.name"];
                        dataObject.profilePic = iterator["user.profilePic"];
                    }
                    if (iterator.addedByRole == constants.ROLE.contentCreater || iterator.addedByRole == constants.ROLE.counselor) {
                        dataObject.name = iterator["collaborator.name"];
                        dataObject.profilePic = iterator["collaborator.profilePic"];
                    }
                    if (iterator.addedByRole == constants.ROLE.admin) {
                        dataObject.name = iterator["admin.name"];
                        dataObject.profilePic = iterator["admin.profilePic"];
                    }
                    finalData.rows.push(dataObject);
                }
                return finalData;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
}
exports.ChallengeServices = ChallengeServices;
//# sourceMappingURL=challengeService.js.map