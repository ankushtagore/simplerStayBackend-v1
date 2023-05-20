"use strict";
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
exports.favouriteService = void 0;
const Sequelize = require('sequelize');
var Op = Sequelize.Op;
const moment = require('moment');
const message_1 = require("../utils/message");
const favourite_1 = require("../models/favourite");
const content_1 = require("../models/content");
class favouriteService {
    constructor() { }
    myList(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let list = yield favourite_1.favouriteModel.findOne({
                    where: {
                        userId: user.uid
                    },
                    raw: true
                });
                list.contentList = [];
                let searchQuery = {};
                if (params.searchKey) {
                    searchQuery = {
                        contentTitle: {
                            [Op.iLike]: `%${params.searchKey}%`
                        }
                    };
                }
                if (list && list.contentIds.length > 0) {
                    let contentList = yield content_1.contentModel.findAll({
                        where: {
                            [Op.and]: [
                                { id: { [Op.in]: list.contentIds } },
                                searchQuery
                            ]
                        }
                    });
                    list.contentList = contentList;
                    if (list.contentIds.length != contentList.length && !params.searchKey) {
                        let arr = contentList.filter(e => {
                            return !list.contentIds.some(item => item.id === e);
                        });
                        let updatedArr = arr.map(i => i.id);
                        let reverseArr = updatedArr.reverse();
                        yield favourite_1.favouriteModel.update({ contentIds: reverseArr }, { where: { id: list.id } });
                        list.contentIds = reverseArr;
                    }
                }
                return list;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    addFavourite(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let list = yield favourite_1.favouriteModel.findOne({
                    where: {
                        userId: user.uid
                    },
                    raw: true
                });
                console.log(list);
                if (list && list.contentIds.length > 0) {
                    list.contentIds.push(params.id);
                    console.log(list);
                    yield favourite_1.favouriteModel.update({ contentIds: list.contentIds }, { where: { id: list.id } });
                    return 'updated';
                }
                else {
                    let object = {
                        userId: user.uid,
                        contentIds: [params.id]
                    };
                    let resp = yield favourite_1.favouriteModel.create(object);
                    console.log(resp);
                    return 'added';
                }
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    deleteFavourite(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let list = yield favourite_1.favouriteModel.findOne({
                    where: {
                        userId: user.uid
                    },
                    raw: true
                });
                if (list && list.contentIds.length > 0) {
                    let index = list.contentIds.findIndex(i => i == params.id);
                    if (index >= 0) {
                        list.contentIds.splice(index, 1);
                    }
                    else {
                        throw new Error(message_1.msg.ITEM_DOES_NOT_EXIST_FAVOURITE);
                    }
                    console.log(list);
                    yield favourite_1.favouriteModel.update({ contentIds: list.contentIds }, { where: { id: list.id } });
                    return 'deleted';
                }
                else {
                    throw new Error(message_1.msg.FAVOURITE_EMPTY);
                }
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
}
exports.favouriteService = favouriteService;
//# sourceMappingURL=favouriteService.js.map