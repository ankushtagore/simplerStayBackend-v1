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
exports.AdminQuestionSevice = void 0;
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const questionModel_1 = require("../models/questionModel");
const message_1 = require("../utils/message");
const appUtils = __importStar(require("../utils/appUtils"));
const answerModel_1 = require("../models/answerModel");
const hashtags_1 = require("../models/hashtags");
const connection_1 = require("../connection");
class AdminQuestionSevice {
    addQuestion(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let data = {};
            data.question = params.question;
            data.multiChoice = params.multiChoice;
            data.descriptive = params.descriptive;
            let questionDetails = yield questionModel_1.questionModel.create(data);
            if (params.descriptive == false) {
                if (questionDetails) {
                    let finalObj = [];
                    for (let i of params.options) {
                        let obj = {
                            questionId: questionDetails.id,
                            answer: i
                        };
                        finalObj.push(obj);
                    }
                    yield answerModel_1.answerModel.bulkCreate(finalObj);
                }
            }
        });
    }
    questionList(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let [offset, limit] = appUtils.pagination(params.page, params.page_size);
            let resp = yield questionModel_1.questionModel.findAndCountAll({ where: { isActive: true }, limit: limit, offset: offset, order: [["createdAt", "DESC"]] });
            if (resp.length > 0) {
                for (let x of resp) {
                    let totalCount = 0;
                    for (let i of x.options) {
                        totalCount += i.count;
                    }
                    x.totalCount = totalCount;
                }
                for (let x of resp) {
                    for (let i of x.options) {
                        let percentage;
                        percentage = (i.count / x.totalCount) * 100;
                        i.percentage = parseFloat(percentage).toFixed(2);
                    }
                }
            }
            return resp;
        });
    }
    newQuestionList(params) {
        return __awaiter(this, void 0, void 0, function* () {
            questionModel_1.questionModel.hasMany(answerModel_1.answerModel, { foreignKey: 'questionId', sourceKey: 'id' });
            let [offset, limit] = appUtils.pagination(params.page, params.page_size);
            let resp = yield questionModel_1.questionModel.findAndCountAll({
                where: { isActive: true },
                include: [
                    {
                        model: answerModel_1.answerModel,
                        require: false
                    }
                ],
                limit: limit,
                offset: offset,
                order: [["createdAt", "DESC"]]
            });
            return resp;
        });
    }
    deleteQuestion(params) {
        return __awaiter(this, void 0, void 0, function* () {
            //check id exists or not 
            let condition = { where: { id: params.id } };
            let isQuestionExists = yield questionModel_1.questionModel.findOne({ where: { id: params.id } });
            if (!isQuestionExists) {
                throw new Error(message_1.msg.QUESTION_DOES_NOT_EXISTS);
            }
            if (isQuestionExists && isQuestionExists.dataValues.isActive == false) {
                throw new Error(message_1.msg.QUESTION_ALREADY_DELETED);
            }
            return questionModel_1.questionModel.update({ isActive: false }, condition);
        });
    }
    OLDmapTagWithQuestion(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let questionDetail = yield questionModel_1.questionModel.findOne({ where: { id: params.id, isActive: true } });
            if (!questionDetail) {
                throw new Error(message_1.msg.QUESTION_DOES_NOT_EXISTS);
            }
            if (questionDetail && questionDetail.dataValues && questionDetail.dataValues.options.length > 0) {
                let index = questionDetail.dataValues.options.findIndex(i => i.id == params.optionId);
                if (index >= 0) {
                    questionDetail.dataValues.options[index].tags = params.tagsId;
                    let updatedOptions = questionDetail.dataValues.options;
                    yield questionModel_1.questionModel.update({ options: updatedOptions }, { where: { id: params.id }, returning: true, new: true });
                }
                else {
                    throw new Error(message_1.msg.OPTION_NOT_EXISTS);
                }
            }
        });
    }
    mapTagWithQuestion(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let answerExists = yield answerModel_1.answerModel.findOne({
                where: {
                    id: params.id
                }
            });
            if (!answerExists) {
                throw new Error(message_1.msg.OPTION_NOT_FOUND);
            }
            let questionExists = yield questionModel_1.questionModel.findOne({
                where: {
                    id: params.questionId,
                    isActive: true
                }
            });
            if (!questionExists) {
                throw new Error(message_1.msg.QUESTION_DOES_NOT_EXISTS);
            }
            return answerModel_1.answerModel.update({ tags: params.tagsId }, {
                where: {
                    id: params.id
                }, returning: true, new: true
            });
        });
    }
    getQuestion(params) {
        return __awaiter(this, void 0, void 0, function* () {
            questionModel_1.questionModel.hasMany(answerModel_1.answerModel, { foreignKey: 'questionId', sourceKey: 'id' });
            let questionExists = yield questionModel_1.questionModel.findOne({ where: { id: params.id, isActive: true }, include: [{ model: answerModel_1.answerModel, require: false }] });
            if (!questionExists) {
                throw new Error(message_1.msg.QUESTION_DOES_NOT_EXISTS);
            }
            if (questionExists.dataValues && questionExists.dataValues.answerModels && questionExists.dataValues.answerModels.length > 0) {
                let tagsIds = [];
                for (let i of questionExists.dataValues.answerModels) {
                    if (i.dataValues.tags != null) {
                        tagsIds.push(i.dataValues.tags);
                    }
                }
                let uniqueTagIds = [...new Set(tagsIds.flat())];
                if (uniqueTagIds.length > 0) {
                    let tagInfo = yield hashtags_1.hashtagsModel.findAll({ where: { id: { [Op.in]: uniqueTagIds } } });
                    tagInfo = tagInfo.map(i => {
                        let obj = {
                            id: i.id,
                            tag: i.tag
                        };
                        return obj;
                    });
                    for (let i of questionExists.dataValues.answerModels) {
                        let tagsName = [];
                        if (i.dataValues.tags != null) {
                            for (let j of i.dataValues.tags) {
                                tagsName.push(tagInfo.find(x => x.id == j));
                            }
                        }
                        i.dataValues.tagsName = tagsName;
                    }
                }
            }
            return questionExists;
        });
    }
    NewgetQuestion(params) {
        return __awaiter(this, void 0, void 0, function* () {
            questionModel_1.questionModel.hasMany(answerModel_1.answerModel, { foreignKey: 'questionId', sourceKey: 'id' });
            let questionExists = yield questionModel_1.questionModel.findOne({ where: { id: params.id, isActive: true } });
            if (!questionExists) {
                throw new Error(message_1.msg.QUESTION_DOES_NOT_EXISTS);
            }
            let answers = yield connection_1.sequelize.query(`SELECT a.answer,a.id,"a"."questionId",a.tags,  
        array_agg(h.tag) AS tag_names FROM "answerModel" a JOIN "hastags" h ON h.id = ANY(a.tags) where "a"."questionId" = ${params.id} GROUP BY a.answer,a.id`);
            questionExists.dataValues.answerModels = answers[0];
            return questionExists;
        });
    }
}
exports.AdminQuestionSevice = AdminQuestionSevice;
//# sourceMappingURL=adminQuestionServices.js.map