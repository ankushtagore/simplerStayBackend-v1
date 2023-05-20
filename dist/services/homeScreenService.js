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
exports.HomeScreenService = void 0;
const lodash_1 = __importDefault(require("lodash"));
const message_1 = require("../utils/message");
const user_1 = require("../models/user");
const userAnswerHistory_1 = require("../models/userAnswerHistory");
const sequelize_1 = require("sequelize");
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const connection_1 = require("../connection");
const addressModel_1 = require("../models/addressModel");
const app_logger_1 = require("../utils/app-logger");
const questionModel_1 = require("../models/questionModel");
const moment = require('moment');
const appUtils = __importStar(require("../utils/appUtils"));
const constants = __importStar(require("../utils/constant"));
const content_1 = require("../models/content");
class HomeScreenService {
    home(user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (user.role == constants.ROLE.counselor)
                    throw new Error(message_1.msg.UNAUTHORISED_ACCOUNT);
                let userDetailsRawQuery = `
                    SELECT "id"
                    ,"name"
                    ,"email"
                    ,"userName"
                    ,"profilePic"
                FROM "users" AS "users"
                WHERE "users"."id" = ${user.uid}`;
                let userDetails = yield connection_1.sequelize.query(userDetailsRawQuery, { type: sequelize_1.QueryTypes.SELECT });
                let month = moment().month() + 1;
                let today = moment().date();
                let days = 0;
                let totalContents = 0;
                let totalEarned = 0;
                let totalSupporters = 0;
                let topContents = [];
                let attributes = [
                    Sequelize.literal(`(CURRENT_DATE::date - "soberDate") as soberDays`)
                ];
                let condition = { id: user.uid };
                let mySobarDays = yield user_1.userModel.findOne({
                    where: { [Op.and]: condition },
                    attributes: attributes,
                    raw: true
                });
                let allSobarDaysattributes = [
                    Sequelize.literal(`(CURRENT_DATE::date - "soberDate") as soberDays`),
                ];
                /*******************************For Users And Collaborators*********************/
                let allSobarDays = yield user_1.userModel.findAll({
                    where: {},
                    attributes: allSobarDaysattributes,
                    raw: true
                });
                allSobarDays = JSON.parse(JSON.stringify(allSobarDays));
                for (const iterator of allSobarDays) {
                    if (iterator.soberdays)
                        days = days + iterator.soberdays;
                }
                let rawCoustomerBirthdayQuery = `
                SELECT "users"."id"
                    ,"name"
                    ,"profilePic"
                    ,(date_part('year', CURRENT_DATE::DATE) - date_part('year', "soberDate")) * 12 + (date_part('month', CURRENT_DATE::DATE) - date_part('month', "soberDate")) AS noOfMonths
                    ,"soberDate"
                    ,"support"."send_by_role"
                FROM "users" AS "users"
                LEFT OUTER JOIN "support" AS "support" ON "users"."id" = "support"."send_to"
                    AND "support"."send_by" = ${user.uid}
                WHERE (
                        "users"."isCompleted" = true
                        AND "users"."id" != ${user.uid}
                        AND EXTRACT(Month FROM "soberDate") = (${month})
                        AND EXTRACT(Day FROM "soberDate") = (${today})
                        )
                    AND "support"."send_by_role" IS NOT NULL
                ORDER BY "users"."name" LIMIT 8`;
                let birthdays = yield connection_1.sequelize.query(rawCoustomerBirthdayQuery, { type: sequelize_1.QueryTypes.SELECT });
                /*******************************For all Cordinates *******************************/
                let coordinates = yield addressModel_1.addresssModel.findAll({ where: { isDefault: true }, attributes: ["point"] });
                if (user.role == constants.ROLE.contentCreater) {
                    /*******************total contents *****************************/
                    totalContents = yield connection_1.sequelize.query(`SELECT COUNT(*)
                FROM contents
                WHERE status = ${constants.STATUS.active};`);
                    totalContents = (JSON.parse(JSON.stringify(totalContents)))[0][0].count;
                    /*******************total supporters *****************************/
                    let followQuery = `Select followers,following from counts where user_id=${user.uid} AND role =${user.role}`;
                    totalSupporters = yield connection_1.sequelize.query(followQuery);
                    totalSupporters = JSON.parse(JSON.stringify(totalSupporters));
                    if (totalSupporters[0].length)
                        totalSupporters = totalSupporters[0][0].followers;
                    else
                        totalSupporters = 0;
                    /*******************top 5 Content *****************************/
                    topContents = yield content_1.contentModel.findAll({
                        where: { status: 1 },
                        attributes: ['contentTitle', 'thumbnail', 'createdAt', 'viewContent', 'views'],
                        order: [['views', 'DESC']],
                        limit: 5,
                        raw: true
                    });
                    let rawTopContentQuery = `
                SELECT "contentTitle"
                    ,"thumbnail"
                    ,"createdAt"
                    ,"viewContent"
                    ,"views"
                FROM "contents" AS "contents"
                WHERE "contents"."status" = 1 AND "contents"."views" IS NOT NULL
                ORDER BY "contents"."views" DESC LIMIT 5;`;
                    topContents = yield connection_1.sequelize.query(rawTopContentQuery, { type: sequelize_1.QueryTypes.SELECT });
                }
                return { birthdays, mySobarDays, allSobarDays: days, coordinates, totalContents: totalContents, totalEarned: totalEarned, totalSupporters: totalSupporters, topContents: topContents, userDetails };
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in getting home", err);
                throw new Error(err.message);
            }
        });
    }
    dailyCheckinHistory(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            params.createdByUserRole = user.uid;
            return userAnswerHistory_1.homeScreenHistory.create(params);
        });
    }
    UpdateProfileTags(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            let userInfo;
            userInfo = yield user_1.userModel.findOne({ where: { id: user.uid } });
            if (!userInfo) {
                throw new Error(message_1.msg.USERNOTFOUND);
            }
            let response = yield user_1.userModel.update({ tagsIds: params.tagsId }, { where: { id: userInfo.dataValues.id }, returning: true, new: true });
            return response;
        });
    }
    dailyCheckinQuestions(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let [offset, limit] = appUtils.pagination(params.page, params.page_size);
            let resp = yield questionModel_1.questionModel.findAndCountAll({ where: { isActive: true }, raw: true, limit: limit, offset: offset, order: [["createdAt", "DESC"]] });
            if (resp && resp.rows && resp.rows.length > 0) {
                let questionIds = resp.rows.map(x => x.id);
                let answerWithTags = yield connection_1.sequelize.query(`SELECT a.answer, a.id,"a"."questionId", a.tags,
                    array_agg(h.tag) AS tag_names FROM "answerModel" a LEFT JOIN "hastags" h ON h.id = ANY(a.tags) where "a"."questionId" IN(${questionIds}) GROUP BY a.answer, a.id; `);
                if (answerWithTags && answerWithTags.length > 0) {
                    let grouppedAnswerWithTags = lodash_1.default.groupBy(answerWithTags[0], "questionId");
                    for (let i of resp.rows) {
                        if (i.id in grouppedAnswerWithTags) {
                            i.answerModel = grouppedAnswerWithTags[i.id];
                        }
                    }
                }
            }
            return resp;
        });
    }
}
exports.HomeScreenService = HomeScreenService;
//# sourceMappingURL=homeScreenService.js.map