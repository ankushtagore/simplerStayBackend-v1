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
exports.playlistService = void 0;
const Sequelize = require('sequelize');
var Op = Sequelize.Op;
const moment = require('moment');
const message_1 = require("../utils/message");
const favourite_1 = require("../models/favourite");
const content_1 = require("../models/content");
const playlist_1 = require("../models/playlist");
class playlistService {
    constructor() { }
    list(user, params) {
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
    myPlaylist(user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let myPlayLists = yield playlist_1.playlistModel.findAndCountAll({
                    where: { userId: user.uid }
                });
                return myPlayLists;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    addPlayList(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let object = {
                    title: params.title,
                    description: params.description,
                    userId: user.uid,
                    contentIds: []
                };
                if (params.image) {
                    object.image = params.image;
                }
                let add = yield playlist_1.playlistModel.create(object);
                return add;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    addToPlayList(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let list = yield playlist_1.playlistModel.findOne({
                    where: {
                        id: params.id,
                        userId: user.uid
                    },
                    raw: true
                });
                if (!list) {
                    throw new Error(message_1.msg.PLAYLIST_NOT_FOUND);
                }
                let contentDetail = yield content_1.contentModel.findAll({
                    where: { id: { [Op.in]: params.contentIds } },
                    raw: true
                });
                if (contentDetail.length > 0) {
                    let validContentIds = contentDetail.map(i => i.id);
                    for (let x of validContentIds) {
                        let contentIndex = list.contentIds.findIndex(i => i == x);
                        if (contentIndex < 0) {
                            list.contentIds.push(x);
                        }
                    }
                }
                else {
                    throw new Error(message_1.msg.CONTENT_DOES_NOT_EXISTS);
                }
                console.log(list.contentIds);
                yield playlist_1.playlistModel.update({ contentIds: list.contentIds }, { where: { id: list.id } });
                return;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    deletePlaylist(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let deletePlaylist = yield playlist_1.playlistModel.destroy({ where: {
                        id: params.id,
                        userId: user.uid
                    } });
                if (!deletePlaylist) {
                    throw new Error(message_1.msg.PLAYLIST_NOT_FOUND);
                }
                return deletePlaylist;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    deleteFromPlaylist(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let list = yield playlist_1.playlistModel.findOne({
                    where: {
                        id: params.id,
                        userId: user.uid
                    },
                    raw: true
                });
                if (list && list.contentIds.length > 0) {
                    let contentIndex = list.contentIds.findIndex(i => i == params.contentId);
                    if (contentIndex >= 0) {
                        list.contentIds.splice(contentIndex, 1);
                        yield playlist_1.playlistModel.update({ contentIds: list.contentIds }, { where: { id: list.id } });
                    }
                    else {
                        throw new Error(message_1.msg.CONTENT_NOT_FOUND);
                    }
                }
                else {
                    throw new Error(message_1.msg.PLAYLIST_NOT_FOUND);
                }
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    updatePlaylist(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let playlist = yield playlist_1.playlistModel.findOne({
                    where: { id: params.id, userId: user.uid },
                    raw: true
                });
                if (!playlist) {
                    throw new Error(message_1.msg.PLAYLIST_NOT_FOUND);
                }
                let object = {
                    title: params.title ? params.title : playlist.title,
                    description: params.description ? params.description : playlist.description,
                    image: params.image ? params.image : playlist.image
                };
                yield playlist_1.playlistModel.update(object, { where: { id: params.id, user: user.uid } });
                return;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    playlistDetails(user, params) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let playlist = yield playlist_1.playlistModel.findOne({
                    where: {
                        userId: user.uid,
                        id: params.id
                    },
                    raw: true
                });
                if (!playlist) {
                    throw new Error(message_1.msg.PLAYLIST_NOT_FOUND);
                }
                playlist.contents = [];
                if (playlist && playlist.contentIds.length > 0) {
                    let contentDetail = yield content_1.contentModel.findAll({
                        where: { id: { [Op.in]: playlist.contentIds } },
                        order: [["contentTitle", "ASC"]],
                        raw: true
                    });
                    playlist.contents = contentDetail;
                    console.log(contentDetail);
                    console.log(playlist.contentIds);
                    if (playlist.contentIds.length != contentDetail.length) {
                        let arr = playlist.contentIds.filter(e => {
                            console.log(e);
                            return contentDetail.some(item => item.id === e);
                        });
                        yield playlist_1.playlistModel.update({ contentIds: arr }, { where: { id: params.id } });
                        playlist.contentIds = arr;
                    }
                }
                return playlist;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
}
exports.playlistService = playlistService;
//# sourceMappingURL=playlistService.js.map