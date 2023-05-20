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
exports.UserRecentSearchManagementService = void 0;
const userRecentSearchModel_1 = require("../models/userRecentSearchModel");
const user_1 = require("../models/user");
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const event_1 = require("../models/event");
const content_1 = require("../models/content");
const app_logger_1 = require("../utils/app-logger");
const communityModel_1 = require("../models/communityModel");
const constants = __importStar(require("../utils/constant"));
const message_1 = require("../utils/message");
const appUtils = __importStar(require("../utils/appUtils"));
class UserRecentSearchManagementService {
    addNewSearch(body, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let query = {};
                query.tableId = body.tableId;
                query.tableName = body.tableName;
                body.createdBy = Number(user.uid);
                query.createdBy = Number(user.uid);
                let searchExist = yield userRecentSearchModel_1.userRecentSearchModel.findOne({ where: query });
                if (searchExist) {
                    yield userRecentSearchModel_1.userRecentSearchModel.update({ status: 1 }, { where: { id: searchExist.id } });
                    return {};
                }
                else {
                    yield userRecentSearchModel_1.userRecentSearchModel.create(body);
                    return {};
                }
            }
            catch (err) {
                throw new Error(err);
            }
        });
    }
    recentSearchlist(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.debug("passing query recentSearchlist service", JSON.stringify(params));
                let query = {};
                query.createdByRole = params.createdByRole;
                query.createdBy = Number(user.uid);
                let tableName;
                let limit = Number(params.limit);
                if (params.tableName === undefined || params.tableName === "" || params.tableName === "") {
                    let searchList = yield userRecentSearchModel_1.userRecentSearchModel.findAndCountAll({
                        where: query,
                        order: [["updatedAt", "DESC"]], limit
                    });
                    searchList = JSON.parse(JSON.stringify(searchList));
                    for (const iterator of searchList.rows) {
                        query = {};
                        tableName = this.findModelname(iterator.tableName);
                        query.id = iterator.tableId;
                        let data = yield tableName.findOne({ where: query });
                        data = JSON.parse(JSON.stringify(data));
                        iterator.detail = data;
                    }
                    return searchList;
                }
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    clearRecentSearchlist(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.debug("passing query clrar recent search", JSON.stringify(params));
                let query = {};
                query.createdByRole = params.createdByRole;
                query.createdBy = Number(user.uid);
                yield userRecentSearchModel_1.userRecentSearchModel.destroy({
                    where: query
                });
                return {};
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    searchlistByModel(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.debug("passing searchlistByModel query", JSON.stringify(params));
                let query = {};
                let tableName;
                let limit = Number(params.limit);
                let attributes = [];
                let include = [];
                if (params.tableName) {
                    tableName = this.findModelname(params.tableName);
                    if (params.tableName == 'eventModel') {
                        query[Op.or] = [{
                                name: {
                                    [Op.iLike]: `%${params.searchKey}%`
                                }
                            }];
                        attributes = ['id', 'name', 'image', 'eventDate'];
                    }
                    else if (params.tableName == 'peopleModel') {
                        query[Op.or] = [{
                                name: {
                                    [Op.iLike]: `%${params.searchKey}%`
                                },
                                userName: {
                                    [Op.iLike]: `%${params.searchKey}%`
                                }
                            }];
                        attributes = ['id', 'name', 'userName', 'profilePic', 'role'];
                    }
                    else if (params.tableName == 'contentModel') {
                        query.paidContent = false;
                        query[Op.or] = [{
                                contentTitle: {
                                    [Op.iLike]: `%${params.searchKey}%`
                                }
                            }];
                        attributes = ['id', 'contentTitle', 'createdBy', 'createdByRole', 'thumbnail', 'viewContent'];
                        content_1.contentModel.hasOne(user_1.userModel, { foreignKey: 'id', sourceKey: 'createdBy' });
                        include = [
                            {
                                model: user_1.userModel,
                                attributes: ['name', 'userName', 'profilePic', 'role'],
                                require: false
                            }
                        ];
                    }
                    else if (params.tableName == 'communityModel') {
                        query[Op.or] = [{
                                communityName: {
                                    [Op.iLike]: `%${params.searchKey}%`
                                }
                            }];
                        attributes = ['id', 'communityName', 'communityType', 'thumbnail'];
                    }
                    let searchList = yield tableName.findAndCountAll({
                        where: query,
                        attributes: attributes,
                        include: include,
                        order: [["updatedAt", "DESC"]],
                        limit
                    });
                    return searchList;
                }
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    searchProfileContent(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.debug("passing query searchProfileContent service", JSON.stringify(params));
                let exist = yield user_1.userModel.findOne({
                    where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } },
                    raw: true
                });
                if (!exist) {
                    throw new Error(message_1.msg.USER_NOT_FOUND);
                }
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let attribute = ['id', 'contentTitle', 'thumbnail', 'location', 'runTime', 'category', 'createdAt'];
                let contentList = yield content_1.contentModel.findAndCountAll({
                    where: {
                        createdByRole: Number(constants.ROLE.contentCreater),
                        createdBy: params.id,
                    },
                    attributes: attribute,
                    raw: true,
                    offset: offset,
                    limit: limit,
                    order: [['createdAt', 'DESC']]
                });
                return contentList;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    findModelname(name) {
        let modelName;
        if (name == "eventModel")
            modelName = event_1.eventModel;
        if (name == "peopleModel")
            modelName = user_1.userModel;
        if (name == "contentModel")
            modelName = content_1.contentModel;
        if (name == "communityModel")
            modelName = communityModel_1.communityModel;
        return modelName;
    }
}
exports.UserRecentSearchManagementService = UserRecentSearchManagementService;
//# sourceMappingURL=userRecentSearchService.js.map