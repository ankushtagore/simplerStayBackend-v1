// import { eventModel } from "../models/event";
// import * as appUtils from "../utils/appUtils"
// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { contentModel } from "../models/content";
// import { msg } from "../utils/message";
// import { userModel } from "../models/user";
// import { castModel } from "../models/tenantModel";
// import * as constants from "../utils/constant";
// import { notificationModel } from "../models/notifications";
// import { userFcmModel } from "../models/userFcmModel";
// import * as helperFunction from "../utils/helperFunction"


// export class EventContentService {
//     constructor() {
//         eventModel.hasOne(userModel, { foreignKey: 'id', sourceKey: 'createdBy', as: 'users' });
//     }

//     public async eventList(params: any, user: any) {
//         try {

//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let condition = <any>{ status: constants.event_status.active }
//             if (params.eventType) {
//                 condition = {
//                     ...condition,
//                     type: params.eventType == 1 ? constants.eventType.local : params.eventType == 2 ? constants.eventType.virtual : {
//                     }
//                 }
//             }
//             if (params.searchKey) {
//                 condition = {
//                     ...condition,
//                     [Op.or]: [
//                         { name: { [Op.iLike]: '%' + params.searchKey + '%' } },
//                     ]
//                 }
//             }
//             let attribute = ["id", "name", "status", "image", "type", "description", "isNotify", "link", "createdAt", "eventDate",
//             ];
//             let exist = await eventModel.findAndCountAll({
//                 where: condition,
//                 include: [
//                     {
//                         model: userModel,
//                         as: 'users',
//                         attributes: ['name'],
//                         require: false
//                     },
//                     // {
//                     //     model: collaboratorModel,
//                     //     as: 'collaborators',
//                     //     attributes: ['name'],
//                     //     require: false
//                     // }
//                 ],

//                 attributes: attribute,
//                 offset: offset,
//                 limit: limit,
//                 order: [['createdAt', 'DESC']]
//             });
//             return exist;
//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async eventHistory(params: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let condition = <any>{}
//             condition = {
//                 type: [constants.EVENT_TYPE.virtual, constants.EVENT_TYPE.local],
//                 [Op.or]:
//                     [
//                         { createdBy: params.userId }
//                     ],
//             }

//             if (params.eventType == 0) {
//                 condition.type = constants.EVENT_TYPE.virtual
//             } else if (params.eventType == 1) {
//                 condition.type = constants.EVENT_TYPE.local
//             }
//             if (params.search_key) {
//                 condition = {
//                     ...condition,
//                     [Op.or]: [
//                         {
//                             name: { [Op.iLike]: params.search_key + '%' },
//                         }
//                     ]
//                 }
//             }
//             let list = await eventModel.findAndCountAll({
//                 where: condition,
//                 order: [['createdAt', 'DESC']],
//                 limit: limit,
//                 skip: offset

//             })
//             return list
//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async viewEvent(params: any, user: any) {
//         try {
//             let eventExist = await eventModel.findOne({ where: { id: params.id, status: constants.event_status.active } });
//             if (!eventExist) {
//                 throw new Error(msg.EVENT_NOT_FOUND)
//             }

//             let attribute = ["id", "name", "status", "image", "type", "description", "createdAt", "eventDate", "isNotify", "link", "createdByRole", "createdBy"];
//             let exist = await eventModel.findOne({
//                 where: { id: params.id, status: constants.event_status.active },
//                 include: [
//                     {
//                         model: userModel,
//                         as: 'users',
//                         attributes: ['id', 'name', 'userName', 'email'],
//                         require: false
//                     }
//                 ],
//                 attributes: attribute,
//             })
//             return exist;
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async contentList(params: any, user: any) {
//         try {
//             contentModel.hasOne(userModel, { foreignKey: 'id', sourceKey: 'createdBy', targetKey: 'id' })
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let attribute = ["id", "contentTitle", "description", "thumbnail", "location", 'runTime', "status", "isNotify", "paidContent", "createdAt", "updatedAt", [Sequelize.col('user.name'), 'createdBy']];
//             let whereStatement = <any>{ status: 1 };
//             if (params.searchKey) {
//                 whereStatement = {
//                     ...whereStatement,
//                     [Op.or]: [
//                         {
//                             name: Sequelize.where(Sequelize.fn('LOWER', Sequelize.col('name')), 'LIKE', '%' + params.searchKey.toLowerCase() + '%')

//                         },
//                         { contentTitle: { [Op.iLike]: '%' + params.searchKey + '%' } },
//                     ]
//                 }
//             }
//             if (params.status) {
//                 whereStatement = {
//                     ...whereStatement,
//                     status: params.status == 1 ? 1 : params.status == 2 ? 2 : {

//                     }
//                 }
//             }
//             let contentList = await contentModel.findAndCountAll({
//                 where: whereStatement,
//                 include: [
//                     {
//                         model: userModel,
//                         attributes: [],
//                         require: false
//                     }
//                 ],
//                 attributes: attribute,
//                 offset: offset,
//                 limit: limit,
//                 order: [['createdAt', 'DESC']]

//             });
//             return contentList;

//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async deleteContent(params: any, user: any) {
//         try {

//             let contentExist = await contentModel.findOne({ where: { id: params.id } });
//             if (!contentExist) {
//                 throw new Error(msg.CONTENT_DOES_NOT_EXISTS)
//             }
//             if (contentExist && contentExist.status == 2) {
//                 throw new Error(msg.CONTENT_ALREADY_DELETED)
//             }
//             let updateData = <any>{};
//             updateData.status = 2;
//             return contentModel.update(updateData, { where: { id: params.id } });
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async viewContent(params: any, user: any) {
//         try {

//             let attribute = ["id", "contentTitle", "description", "location", "thumbnail", "paidContent", "isNotify", "viewContent", "createdAt", "contentType", "runTime", "views", "createdBy", "cast", "createdByRole"];
//             let contentExist = await contentModel.findOne({ where: { id: params.contentId }, attributes: attribute, raw: true });
//             if (!contentExist) {
//                 throw new Error(msg.CONTENT_DOES_NOT_EXISTS)
//             }
//             contentExist = JSON.parse(JSON.stringify(contentExist))
//             let data = <any>{};
//             if (contentExist && contentExist.cast) {
//                 data = await castModel.findAll({ where: { id: { [Op.in]: contentExist.cast } }, attributes: ['id', 'name', 'image'], raw: true });
//                 contentExist.cast = data
//             }
//             return contentExist;

//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     //  fuction for content 
//     public async paidFreeContent(params: any) {
//         try {
//             let contentExist = await contentModel.findOne({ where: { id: params.contentId } });
//             if (!contentExist) {
//                 throw new Error(msg.CONTENT_DOES_NOT_EXISTS)
//             }
//             else {
//                 if (params.paidContent == 1) {
//                     if (contentExist && contentExist.paidContent == true) {
//                         throw new Error("This content is already paid.")
//                     }
//                     else {
//                         let updateData = <any>{};
//                         updateData.paidContent = true;
//                         await contentModel.update(updateData, { where: { id: params.contentId } });
//                         return true;
//                     }
//                 }
//                 if (params.paidContent == 0) {
//                     if (contentExist && contentExist.paidContent == false) {
//                         throw new Error("This content is already free.")
//                     }
//                     else {
//                         let updateData = <any>{};
//                         updateData.paidContent = false;
//                         await contentModel.update(updateData, { where: { id: params.contentId } });
//                         return false
//                     }
//                 }
//             }
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }


//     public async eventNotify(params: any, user: any) {
//         try {
//             let eventExist = await eventModel.findOne({ where: { id: params.id, status: constants.event_status.active } });
//             if (!eventExist) {
//                 throw new Error(msg.EVENT_NOT_FOUND)
//             }
//             // return eventExist
//             let roleDetails;

//             /************ ROLE-->1 FOR ALL USERS ************** */
//             if (params.role == 1) {
//                 roleDetails = await userModel.findAll({
//                     where: {
//                         status: constants.USER_STATUS.active,
//                         role: { [Op.contains]: [constants.ROLE.user] }
//                     }
//                 });
//             }
//             /************ ROLE-->2 FOR ALL CONTENT CREATER ************** */
//             if (params.role == 2) {
//                 roleDetails = await userModel.findAll({
//                     where: {
//                         collaboratorStatus: constants.STATUS.active,
//                         role: { [Op.contains]: [constants.ROLE.contentCreater] }
//                     }
//                 });
//             }
//             /************ ROLE-->3 FOR ALL USERS & CONTENT CREATER ************** */
//             if (params.role == 3) {
//                 roleDetails = await userModel.findAll({
//                     where: {
//                         [Op.or]:
//                             [
//                                 {
//                                     collaboratorStatus: constants.STATUS.active,
//                                 },
//                                 {
//                                     status: constants.USER_STATUS.active,
//                                 }
//                             ],
//                         [Op.or]:
//                             [
//                                 {
//                                     role: { [Op.contains]: [constants.ROLE.contentCreater] }
//                                 },
//                                 {
//                                     role: { [Op.contains]: [constants.ROLE.user] }
//                                 }
//                             ]
//                     }
//                 });
//             }
//             let eventNotify = await eventModel.update({ isNotify: true }, { where: { id: params.id, status: constants.event_status.active } });
//             /************ then send IN-APP NOTIFICATION ************** */
//             // return eventNotify;
//             let usersId = <any>[]
//             let notificationToCreate = <any>[]
//             roleDetails.forEach(async (element) => {
//                 if (element.role != 1) {
//                     element.role = 3
//                 }
//                 let notification = {
//                     notificationTitle: "Event Notify",
//                     notificationBody: eventExist.name,
//                     userId: element.id,
//                     role: element.role,
//                     readStatus: false,
//                     // profilePic: userExist.profilePic
//                 }
//                 notificationToCreate.push(notification)
//                 notification = <any>{};

//                 usersId.push(element.id)
//             });
//             await notificationModel.bulkCreate(notificationToCreate);
//             // push notification 
//             let fcmToken = await userFcmModel.findAll({ where: { userId: { [Op.in]: usersId } } });
//             let findToken = <any>{};
//             findToken = fcmToken.map(data => {
//                 return data.fcmTokens
//             })
//             let pushMessage = <any>{};
//             pushMessage = {
//                 title: "Event Notify",
//                 body: eventExist.name,
//                 data: {
//                     senderName: 'SOBER'
//                 }
//             };
//             pushMessage.to = [...new Set(findToken)];
//             await helperFunction.sendPushNotification(pushMessage);
//             return eventNotify;
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async contentNotify(params: any, user: any) {
//         try {
//             let contentExist = await contentModel.findOne({ where: { id: params.id, status: constants.event_status.active } });
//             if (!contentExist) {
//                 throw new Error(msg.CONTENT_DOES_NOT_EXISTS)
//             }
//             let roleDetails;

//             /************ ROLE-->1 FOR ALL USERS ************** */
//             if (params.role == 1) {
//                 roleDetails = await userModel.findAll({
//                     where: {
//                         status: constants.USER_STATUS.active,
//                         role: { [Op.contains]: [constants.ROLE.user] }
//                     }
//                 });
//             }
//             /************ ROLE-->2 FOR ALL CONTENT CREATER ************** */
//             if (params.role == 2) {
//                 roleDetails = await userModel.findAll({
//                     where: {
//                         collaboratorStatus: constants.STATUS.active,
//                         role: { [Op.contains]: [constants.ROLE.contentCreater] }
//                     }
//                 });
//             }
//             /************ ROLE-->3 FOR ALL USERS & CONTENT CREATER ************** */
//             if (params.role == 3) {
//                 roleDetails = await userModel.findAll({
//                     where: {
//                         [Op.or]:
//                             [
//                                 {
//                                     collaboratorStatus: constants.STATUS.active,
//                                 },
//                                 {
//                                     status: constants.USER_STATUS.active,
//                                 }
//                             ],
//                         [Op.or]:
//                             [
//                                 {
//                                     role: { [Op.contains]: [constants.ROLE.contentCreater] }
//                                 },
//                                 {
//                                     role: { [Op.contains]: [constants.ROLE.user] }
//                                 }
//                             ]
//                     }
//                 });
//             }
//             let contentNotify = await contentModel.update({ isNotify: true }, { where: { id: params.id, status: constants.event_status.active } });
//             /************ then send IN-APP NOTIFICATION ************** */

//             let usersId = <any>[]
//             let notificationToCreate = <any>[]
//             roleDetails.forEach(async (element) => {
//                 if (element.role != 1) {
//                     element.role = 3
//                 }
//                 let notification = {
//                     notificationTitle: "Content Notify",
//                     notificationBody: contentExist.contentTitle,
//                     userId: element.id,
//                     role: element.role,
//                     readStatus: false,
//                     // profilePic: userExist.profilePic
//                 }
//                 notificationToCreate.push(notification)
//                 notification = <any>{};

//                 usersId.push(element.id)
//             });
//             await notificationModel.bulkCreate(notificationToCreate);
//             // push notification 
//             let fcmToken = await userFcmModel.findAll({ where: { userId: { [Op.in]: usersId } } });
//             let findToken = <any>{};
//             findToken = fcmToken.map(data => {
//                 return data.fcmTokens
//             })
//             let pushMessage = <any>{};
//             pushMessage = {
//                 title: "Content Notify",
//                 body: contentExist.contentTitle,
//                 data: {
//                     senderName: 'SOBER'
//                 }
//             };
//             pushMessage.to = [...new Set(findToken)];
//             await helperFunction.sendPushNotification(pushMessage);
//             return contentNotify;


//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async deleteEvent(params: any, user: any) {
//         try {
//             let eventExist = await eventModel.findOne({ where: { id: params.id, status: constants.event_status.active } });
//             if (!eventExist) {
//                 throw new Error(msg.EVENT_NOT_FOUND)
//             }
//             let deleteEvent = await eventModel.update({ status: constants.event_status.deleted }, { where: { id: params.id } });
//             return deleteEvent
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }


// }
