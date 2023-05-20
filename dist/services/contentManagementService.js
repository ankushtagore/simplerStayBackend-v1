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
exports.ContentManagementService = void 0;
const contentManagement_1 = require("../models/contentManagement");
const hashtags_1 = require("../models/hashtags");
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const message_1 = require("../utils/message");
const gifModel_1 = require("../models/gifModel");
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
class ContentManagementService {
    privacyPolicy(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let query;
            query = {
                where: {
                    contentType: "privacyPolicy",
                }
            };
            let resp = yield contentManagement_1.contentManagement.findOrCreate(query);
            if (resp) {
                resp = yield contentManagement_1.contentManagement.update({ content: params.privacy_Policy }, { where: { id: resp[0].id }, returning: true });
            }
            return resp;
        });
    }
    aboutUs(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let query;
            query = {
                where: {
                    contentType: "aboutUs",
                }
            };
            let resp = yield contentManagement_1.contentManagement.findOrCreate(query);
            if (resp) {
                resp = yield contentManagement_1.contentManagement.update({ content: params.about_Us }, { where: { id: resp[0].id }, returning: true });
            }
            return resp;
        });
    }
    termAndCondition(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let query;
            query = {
                where: {
                    contentType: "termAndCondition",
                }
            };
            let resp = yield contentManagement_1.contentManagement.findOrCreate(query);
            if (resp) {
                resp = yield contentManagement_1.contentManagement.update({ content: params.term_Use }, { where: { id: resp[0].id }, returning: true });
            }
            return resp;
        });
    }
    soberDayQuote(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let query;
            query = {
                where: {
                    contentType: "soberDayQuote"
                }
            };
            let resp = yield contentManagement_1.contentManagement.findOrCreate(query);
            if (resp) {
                resp = yield contentManagement_1.contentManagement.update({ content: params.sober_days_quote }, { where: { id: resp[0].id }, returning: true });
            }
            return resp;
        });
    }
    getPrivacyPolicy() {
        return __awaiter(this, void 0, void 0, function* () {
            const privacyPolicy = yield contentManagement_1.contentManagement.findOne({ where: { contentType: "privacyPolicy" } });
            return privacyPolicy;
        });
    }
    getAboutUs() {
        return __awaiter(this, void 0, void 0, function* () {
            const aboutUs = yield contentManagement_1.contentManagement.findOne({ where: { contentType: "aboutUs" } });
            return aboutUs;
        });
    }
    getTermAndCondition() {
        return __awaiter(this, void 0, void 0, function* () {
            const termsUse = yield contentManagement_1.contentManagement.findOne({ where: { contentType: "termAndCondition" } });
            return termsUse;
        });
    }
    getSoberDayQuote() {
        return __awaiter(this, void 0, void 0, function* () {
            const sober_days_quote = yield contentManagement_1.contentManagement.findOne({ where: { contentType: "soberDayQuote" } });
            return sober_days_quote;
        });
    }
    deleteContent(contentType) {
        return __awaiter(this, void 0, void 0, function* () {
            let query;
            query = {
                where: {
                    contentType: contentType,
                }
            };
            let resp = yield contentManagement_1.contentManagement.findOrCreate(query);
            if (resp) {
                resp = yield contentManagement_1.contentManagement.update({ content: null }, { where: { id: resp[0].id } });
            }
            return resp;
        });
    }
    addTag(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let bulkAdd = [];
            params.tag.map(i => {
                let obj = {
                    tag: i
                };
                bulkAdd.push(obj);
            });
            const tag = yield hashtags_1.hashtagsModel.bulkCreate(bulkAdd);
            return tag;
        });
    }
    getAllTags(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let condition = {};
            if (params.searchKey) {
                condition.tag = { [Op.iLike]: '%' + params.searchKey + '%' };
            }
            const tag = yield hashtags_1.hashtagsModel.findAndCountAll({
                where: condition,
            });
            return tag;
        });
    }
    deleteTag(params) {
        return __awaiter(this, void 0, void 0, function* () {
            const tagExists = yield hashtags_1.hashtagsModel.findOne({
                where: { id: params.id }
            });
            if (!tagExists) {
                throw new Error(message_1.msg.TAG_NOT_FOUND);
            }
            const tag = yield hashtags_1.hashtagsModel.destroy({ where: { id: params.id } });
            return tag;
        });
    }
    /**************** ADMIN CAN CREATE SOBERCOUNT OR CELEBRATION ******************** */
    soberCountOrCelebration(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (params.type == constants.GIF_TYPE.soberCount) {
                    params.title = null;
                    params.gif = params.gif;
                    params.gifDate = null;
                    params.status = constants.GIF_STATUS.inActive;
                }
                if (params.type == constants.GIF_TYPE.celebration) {
                    params.title = params.title;
                    params.gif = params.gif;
                    params.gifDate = params.gifDate;
                    params.status = constants.GIF_STATUS.active;
                }
                let data = yield gifModel_1.gifModel.create(params);
                return data;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    /**************** ADMIN CAN SEE SOBERCOUNT ******************** */
    soberCountList(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = yield appUtils.pagination(params.page, params.page_size);
                let condition = {
                    status: { [Op.ne]: constants.GIF_STATUS.delete },
                    type: constants.GIF_TYPE.soberCount
                };
                let soberCountList = yield gifModel_1.gifModel.findAndCountAll({
                    where: condition,
                    offset: offset,
                    limit: limit,
                    order: [['createdAt', 'DESC']]
                });
                return soberCountList;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    /**************** ADMIN CAN SEE SOBERCOUNT ******************** */
    celebrationList(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = yield appUtils.pagination(params.page, params.page_size);
                let condition = {
                    type: constants.GIF_TYPE.celebration,
                    status: { [Op.ne]: constants.GIF_STATUS.delete },
                };
                if (params.searchKey1) {
                    condition = Object.assign(Object.assign({}, condition), { title: { [Op.iLike]: '%' + params.searchKey1 + '%' } });
                }
                if (params.searchKey2) {
                    condition = Object.assign(Object.assign({}, condition), { gifDate: params.searchKey2 });
                }
                // if (params.status) {
                //     condition = {
                //         ...condition,
                //         status: params.status == 0 ? constants.GIF_STATUS.inActive : params.status == 1 ? constants.GIF_STATUS.active : {
                //             [Op.ne]: constants.GIF_STATUS.delete
                //         }
                //     }
                // }
                let celebrationList = yield gifModel_1.gifModel.findAndCountAll({
                    where: condition,
                    offset: offset,
                    limit: limit,
                    order: [['createdAt', 'DESC']]
                });
                return celebrationList;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    /**************** ADMIN CAN DELETE SOBERCOUNT GIF ******************** */
    deleteSoberCountGif(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let soberCountExist = yield gifModel_1.gifModel.findOne({
                    where: {
                        type: constants.GIF_TYPE.soberCount, id: params.id, status: { [Op.ne]: constants.GIF_STATUS.delete }
                    }, raw: true
                });
                if (!soberCountExist) {
                    throw new Error(message_1.msg.SOBER_COUNT_NOT_FOUND);
                }
                // let deleteGif = await gifModel.destroy({ where: { type: constants.GIF_TYPE.soberCount, id: params.id } });
                let deleteGif = yield gifModel_1.gifModel.update({ status: constants.GIF_STATUS.delete }, { where: { type: constants.GIF_TYPE.soberCount, id: params.id } });
                return deleteGif;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    /**************** ADMIN CAN SEE CELEBRATION GIF ******************** */
    deleteCelebrationGif(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let celebrationExist = yield gifModel_1.gifModel.findOne({
                    where: {
                        type: constants.GIF_TYPE.celebration, id: params.id, status: { [Op.ne]: constants.GIF_STATUS.delete }
                    }, raw: true
                });
                if (!celebrationExist) {
                    throw new Error(message_1.msg.CELEBRATION_NOT_FOUND);
                }
                // let deleteGif = await gifModel.destroy({ where: { type: constants.GIF_TYPE.celebration, id: params.id } });
                let deleteGif = yield gifModel_1.gifModel.update({ status: constants.GIF_STATUS.delete }, { where: { type: constants.GIF_TYPE.celebration, id: params.id } });
                return deleteGif;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    /**************** ADMIN CAN UPDATE CELEBRATION GIF DATA ******************** */
    updateCelebration(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let celebrationExist = yield gifModel_1.gifModel.findOne({ where: { type: constants.GIF_TYPE.celebration, id: params.id, status: { [Op.ne]: constants.GIF_STATUS.delete } }, raw: true });
                if (!celebrationExist) {
                    throw new Error(message_1.msg.CELEBRATION_NOT_FOUND);
                }
                celebrationExist = JSON.parse(JSON.stringify(celebrationExist));
                let updateData = {};
                if (params.title)
                    updateData.title = params.title;
                if (params.gifDate)
                    updateData.gifDate = params.gifDate;
                if (params.gif)
                    updateData.gif = params.gif;
                let updateCelebration = yield gifModel_1.gifModel.update(updateData, { where: { type: constants.GIF_TYPE.celebration, id: params.id } });
                return updateCelebration;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    /**************** ADMIN CAN View GIF data ******************** */
    viewGif(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let viewGif = yield gifModel_1.gifModel.findOne({ where: { id: params.id, status: { [Op.ne]: constants.GIF_STATUS.delete } }, raw: true });
                if (!viewGif) {
                    throw new Error(message_1.msg.GIF_NOT_FOUND);
                }
                viewGif = JSON.parse(JSON.stringify(viewGif));
                return viewGif;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    activeSoberCount(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let soberCount = yield gifModel_1.gifModel.findOne({ where: { id: params.id, type: constants.GIF_TYPE.soberCount, status: { [Op.ne]: constants.GIF_STATUS.delete } } });
                if (!soberCount) {
                    throw new Error(message_1.msg.SOBER_COUNT_NOT_FOUND);
                }
                if (soberCount && soberCount.status == constants.GIF_STATUS.active) {
                    throw new Error(message_1.msg.SOBERCOUNT_ALREADY_ACTIVATED);
                }
                if (soberCount && soberCount.status == constants.GIF_STATUS.inActive) {
                    yield gifModel_1.gifModel.update({ status: constants.GIF_STATUS.inActive }, { where: { type: constants.GIF_TYPE.soberCount, status: constants.GIF_STATUS.active } });
                    return gifModel_1.gifModel.update({ status: constants.GIF_STATUS.active }, { where: { id: params.id } });
                }
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
}
exports.ContentManagementService = ContentManagementService;
//# sourceMappingURL=contentManagementService.js.map