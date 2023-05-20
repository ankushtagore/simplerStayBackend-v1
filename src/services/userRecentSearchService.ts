// import { userRecentSearchModel } from "../models/userRecentSearchModel";
// import { userModel } from "../models/user";
// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { eventModel } from "../models/event";
// import { contentModel } from "../models/content";
// import { AppLogger } from "../utils/app-logger";
// import { communityModel } from '../models/communityModel';
// import * as  constants from "../utils/constant";
// import { msg } from "../utils/message";
// import * as appUtils from "../utils/appUtils";
// export class UserRecentSearchManagementService {

//     public async addNewSearch(body: any, user: any) {
//         try {
//             let query: any = {}
//             query.tableId = body.tableId;
//             query.tableName = body.tableName;
//             body.createdBy = Number(user.uid);
//             query.createdBy = Number(user.uid);
//             let searchExist = await userRecentSearchModel.findOne({ where: query })
//             if (searchExist) {
//                 await userRecentSearchModel.update({ status: 1 }, { where: { id: searchExist.id } });
//                 return {}
//             }
//             else {
//                 await userRecentSearchModel.create(body);
//                 return {}
//             }
//         }
//         catch (err) {
//             throw new Error(err)
//         }
//     }
//     public async recentSearchlist(params: any, user: any) {
//         try {
//             AppLogger.debug("passing query recentSearchlist service", JSON.stringify(params));
//             let query = <any>{};
//             query.createdByRole = params.createdByRole;
//             query.createdBy = Number(user.uid);
//             let tableName: any;
//             let limit = Number(params.limit);
//             if (params.tableName === undefined || params.tableName === "" || params.tableName === "") {
//                 let searchList: any = await userRecentSearchModel.findAndCountAll({
//                     where: query,
//                     order: [["updatedAt", "DESC"]], limit
//                 });
//                 searchList = JSON.parse(JSON.stringify(searchList));
//                 for (const iterator of searchList.rows) {
//                     query = {};
//                     tableName = this.findModelname(iterator.tableName);
//                     query.id = iterator.tableId;
//                     let data = await tableName.findOne({ where: query });
//                     data = JSON.parse(JSON.stringify(data));
//                     iterator.detail = data
//                 }
//                 return searchList;
//             }
//         } catch (error) {
//             throw new Error(error)
//         }
//     }
//     public async clearRecentSearchlist(params: any, user: any) {
//         try {
//             AppLogger.debug("passing query clrar recent search", JSON.stringify(params));
//             let query = <any>{};
//             query.createdByRole = params.createdByRole;
//             query.createdBy = Number(user.uid);
//             await userRecentSearchModel.destroy({
//                 where: query
//             });
//             return {};
//         } catch (error) {
//             throw new Error(error)
//         }
//     }
//     public async searchlistByModel(params: any, user: any) {
//         try {
//             AppLogger.debug("passing searchlistByModel query", JSON.stringify(params));
//             let query = <any>{};
//             let tableName: any;
//             let limit = Number(params.limit);
//             let attributes = [];
//             let include = [];
//             if (params.tableName) {
//                 tableName = this.findModelname(params.tableName);
//                 if (params.tableName == 'eventModel') {
//                     query[Op.or] = [{
//                         name: {
//                             [Op.iLike]: `%${params.searchKey}%`
//                         }
//                     }];
//                     attributes = ['id', 'name', 'image', 'eventDate'];
//                 }
//                 else if (params.tableName == 'peopleModel') {
//                     query[Op.or] = [{
//                         name: {
//                             [Op.iLike]: `%${params.searchKey}%`
//                         },
//                         userName: {
//                             [Op.iLike]: `%${params.searchKey}%`
//                         }
//                     }];
//                     attributes = ['id', 'name', 'userName', 'profilePic', 'role'];
//                 }
//                 else if (params.tableName == 'contentModel') {
//                     query.paidContent = false;
//                     query[Op.or] = [{
//                         contentTitle: {
//                             [Op.iLike]: `%${params.searchKey}%`
//                         }
//                     }];
//                     attributes = ['id', 'contentTitle', 'createdBy', 'createdByRole', 'thumbnail', 'viewContent'];
//                     contentModel.hasOne(userModel, { foreignKey: 'id', sourceKey: 'createdBy' });
//                     include = [
//                         {
//                             model: userModel,
//                             attributes: ['name', 'userName', 'profilePic', 'role'],
//                             require: false
//                         }
//                     ];
//                 }
//                 else if (params.tableName == 'communityModel') {
//                     query[Op.or] = [{
//                         communityName: {
//                             [Op.iLike]: `%${params.searchKey}%`
//                         }
//                     }];
//                     attributes = ['id', 'communityName', 'communityType', 'thumbnail'];
//                 }
//                 let searchList: any = await tableName.findAndCountAll({
//                     where: query,
//                     attributes: attributes,
//                     include: include,
//                     order: [["updatedAt", "DESC"]],
//                     limit
//                 });
//                 return searchList;
//             }
//         } catch (error) {
//             throw new Error(error)
//         }
//     }
//     public async searchProfileContent(params: any, user: any) {
//         try {
//             AppLogger.debug("passing query searchProfileContent service", JSON.stringify(params));
//             let exist = await userModel.findOne({
//                 where:
//                     { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } },
//                 raw: true
//             });
//             if (!exist) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let attribute = ['id', 'contentTitle', 'thumbnail', 'location', 'runTime', 'category', 'createdAt']
//             let contentList = await contentModel.findAndCountAll({
//                 where: {
//                     createdByRole: Number(constants.ROLE.contentCreater),
//                     createdBy: params.id,
//                 },
//                 attributes: attribute,
//                 raw: true,
//                 offset: offset,
//                 limit: limit,
//                 order: [['createdAt', 'DESC']]
//             })
//             return contentList;
//         } catch (error) {
//             throw new Error(error)
//         }
//     }
//     public findModelname(name) {
//         let modelName: any;
//         if (name == "eventModel")
//             modelName = eventModel;
//         if (name == "peopleModel")
//             modelName = userModel;
//         if (name == "contentModel")
//             modelName = contentModel;
//         if (name == "communityModel")
//             modelName = communityModel;
//         return modelName;
//     }
// }