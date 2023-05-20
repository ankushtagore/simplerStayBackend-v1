// import _ from "lodash";
// import * as appUtils from "../utils/appUtils";
// import { msg } from "../utils/message";
// import * as  constants from "../utils/constant";
// import { userModel } from "../models/user";
// import { eventModel } from "../models/event";
// import { contentModel } from "../models/content";
// const Sequelize = require('sequelize');
// import { AppLogger } from "../utils/app-logger";
// const Op = Sequelize.Op;
// import { castModel } from "../models/tenantModel";
// import { notificationModel } from "../models/notifications";
// import { userFcmModel } from "../models/userFcmModel";
// import * as helperFunction from "../utils/helperFunction"

// export class contentCreatorService {
//     public async deleteCounselor(params: any) {
//         try {
//             let counselorExist = await userModel.findOne({
//                 where: {
//                     id: params.id,
//                     role: { [Op.contains]: [constants.ROLE.contentCreater] }
//                 }
//             })
//             if (!counselorExist) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             if (counselorExist && counselorExist.role.length > 1) {
//                 let role = counselorExist.role
//                 let spliceIndex = role.findIndex(i => i == constants.ROLE.contentCreater)
//                 role.splice(spliceIndex, 1)
//                 const data = await userModel.update({ role: role }, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } })
//                 return data;
//             } else {
//                 const data = await userModel.destroy({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } })
//                 return data;

//             }
//         } catch (error) {
//             throw new Error(error);
//         }
//     }

//     public async updateStatus(params: any) {
//         try {
//             let counselorExist = await userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } })
//             let status;
//             if (!counselorExist) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }

//             if (params.status == 1) {
//                 status = constants.ContentCreator_Status.active
//             } else if (params.status == 0) {
//                 status = constants.ContentCreator_Status.inActive
//             }
//             let updateData = <any>{};
//             updateData.contentCreatorStatus = status;
//             let resp = await userModel.update(updateData, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
//             return resp;

//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async counselorlist(params: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let query = <any>{
//                 stepStatus: constants.STEP_STATUS.completed,
//                 role: { [Op.contains]: [constants.ROLE.contentCreater] },
//                 contentCreatorStatus: [constants.ContentCreator_Status.active, constants.ContentCreator_Status.inActive]
//             }
//             if (!_.isEmpty(params.status)) {
//                 params.status = Number(params.status);
//                 if (params.status == 1) {
//                     query.contentCreatorStatus = constants.ContentCreator_Status.active
//                 }
//                 else if (params.status == 0) {
//                     query.contentCreatorStatus = constants.ContentCreator_Status.inActive
//                 }
//             }
//             if (!_.isEmpty(params.search_key)) {
//                 query[Op.or] = [
//                     {
//                         name: {
//                             [Op.iLike]: `%${params.search_key}%`
//                         }
//                     },
//                     {
//                         email: {
//                             [Op.iLike]: `%${params.search_key}%`
//                         }
//                     },
//                     {
//                         userName: {
//                             [Op.iLike]: `%${params.search_key}%`
//                         }
//                     }
//                 ]
//             }
//             let response: any = await userModel.findAndCountAll({
//                 where: query,
//                 order: [["createdAt", "DESC"]], limit, offset,

//             })
//             return response
//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async counselorRequestlist(params: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let response: any;

//             if (params.search_key) {
//                 return userModel.findAndCountAll({
//                     where: {
//                         [Op.and]: [
//                             {
//                                 contentCreatorStatus: constants.ContentCreator_Status.pending
//                             },
//                             {
//                                 stepStatus: constants.STEP_STATUS.completed
//                             },
//                             {
//                                 role: { [Op.contains]: [constants.ROLE.contentCreater] }
//                             },
//                             {
//                                 [Op.or]: [{
//                                     name: {
//                                         [Op.iLike]: `%${params.search_key}%`
//                                     }
//                                 },
//                                 {
//                                     email: {
//                                         [Op.iLike]: `%${params.search_key}%`
//                                     }
//                                 },
//                                 {
//                                     userName: {
//                                         [Op.iLike]: `%${params.search_key}%`
//                                     }
//                                 }],
//                             }
//                         ]

//                     }, order: [["createdAt", "DESC"]], offset, limit,
//                 })
//             }

//             response = await userModel.findAndCountAll({
//                 where: {
//                     contentCreatorStatus: [constants.ContentCreator_Status.pending],
//                     role: { [Op.contains]: [constants.ROLE.contentCreater] },
//                     stepStatus: constants.STEP_STATUS.completed
//                 },
//                 order: [["createdAt", "DESC"]], limit, offset,

//             })

//             return response
//         } catch (error) {
//             throw new Error(error)
//         }
//     }



//     public async counselorRequestlistStatus(params: any) {
//         try {
//             let status;
//             let counselorExist = await userModel.findOne({ where: { id: Number(params.requestId), role: { [Op.contains]: [constants.ROLE.contentCreater] } } })
//             if (!counselorExist) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             if (params.status == 1) {
//                 status = constants.ContentCreator_Status.active
//             } else if (params.status == 0) {
//                 status = constants.ContentCreator_Status.disapproved
//             }
//             let updateData = <any>{};
//             updateData.contentCreatorStatus = status;
//             await userModel.update(updateData, { where: { id: Number(params.requestId), role: { [Op.contains]: [constants.ROLE.contentCreater] } } });

//             if (params.status == 0) {
//                 return false;
//             }
//             else if (params.status == 1) {
//                 // In app notification 
//                 let noti = {
//                     notificationBody: "Congratulations! Your profile has been approved by the Admin. Login to your profile and get access to the amazing features.",
//                     userId: counselorExist.id,
//                     role: constants.ROLE.contentCreater,
//                     readStatus: false,
//                     // profilePic: userExist.profilePic
//                 }
//                 await notificationModel.create(noti);
//                 // push notification 
//                 let push = await userFcmModel.findAll({
//                     where: {
//                         userId: Number(params.requestId),
//                         role: constants.ROLE.contentCreater
//                     }
//                 });
//                 push = JSON.parse(JSON.stringify(push))
//                 let deviceToken = push.map(data => {
//                     return data.fcmTokens;
//                 })
//                 let pushMessage = <any>{};
//                 pushMessage = {
//                     title: "Profile request accepted",
//                     body: "Congratulations! Your profile has been approved by the Admin. Login to your profile and get access to the amazing features.",
//                     type: constants.notificationType.acceptProfileRequest

//                 };
//                 pushMessage.to = [...new Set(deviceToken)];
//                 helperFunction.sendPushNotification(pushMessage);
//                 return true;
//             }
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async activateDeActivate(params: any) {
//         try {
//             let exist = await userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
//             if (!exist) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             else {
//                 if (exist && exist.contentCreatorStatus == constants.STATUS.deleted) {
//                     throw new Error(msg.USER_ALREADY_DELETED)
//                 }
//                 else {
//                     let updateData = <any>{}
//                     if (params.status == 1) {
//                         updateData.contentCreatorStatus = constants.ContentCreator_Status.active
//                     } else if (params.status == 0) {
//                         updateData.contentCreatorStatus = constants.ContentCreator_Status.inActive
//                     }
//                     await userModel.update(updateData, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
//                     if (updateData.contentCreatorStatus == constants.ContentCreator_Status.inActive) {
//                         return false;
//                     }
//                     else if (updateData.contentCreatorStatus == constants.ContentCreator_Status.active) {
//                         return true;
//                     }
//                 }
//             }
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async contentCreatorProfileRequest(params: any) {
//         try {
//             let attribute = ['id', 'name', 'userName', 'email', 'soberDate', 'dateOfBirth', 'aboutMe', 'profilePic'];
//             let contentCreatorExist = await userModel.findOne({ where: { id: Number(params.id), role: { [Op.contains]: [constants.ROLE.contentCreater] } }, attributes: attribute });
//             if (!contentCreatorExist) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             contentCreatorExist = JSON.parse(JSON.stringify(contentCreatorExist));
//             let contents = await contentModel.findOne({ where: { createdBy: Number(params.id), createdByRole: constants.ROLE.counselor } });
//             contents = JSON.parse(JSON.stringify(contents));
//             contentCreatorExist.contents = contents;
//             contentCreatorExist = JSON.parse(JSON.stringify(contentCreatorExist));
//             if (contentCreatorExist && contentCreatorExist.contents && contentCreatorExist.contents.cast) {
//                 let data = await castModel.findAll({ where: { id: { [Op.in]: contentCreatorExist.contents.cast } }, attributes: ['id', 'name', 'image'], raw: true });
//                 data = JSON.parse(JSON.stringify(data));
//                 contentCreatorExist.cast = data
//             }


//             return contentCreatorExist;
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async contentCreatorProfile(params: any) {
//         try {
//             let attribute = ['id', 'name', 'email', 'aboutMe', 'userName', 'soberDate', 'dateOfBirth', 'thumbnail', 'gender', 'createdAt', 'collaboratorStatus', 'status', 'contentCreatorStatus'];
//             let exist = await userModel.findOne({
//                 where:
//                     { id: params.id, role: { [Op.contains]: [constants.ROLE.contentCreater] } },
//                 attributes: attribute,
//                 raw: true
//             });
//             if (!exist) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             return exist;
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async contentCreatorEvent(params: any) {
//         try {

//             let exist = await userModel.findOne({
//                 where:
//                     { id: params.contentCreatorId, role: { [Op.contains]: [constants.ROLE.contentCreater] } },
//                 raw: true
//             });
//             if (!exist) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let attribute = ['id', 'name', 'type', 'image', 'createdBy', 'link', 'eventDate', 'createdAt']
//             let eventList = await eventModel.findAndCountAll({
//                 where: {
//                     [Op.or]:
//                         [
//                             { createdBy: params.contentCreatorId }
//                         ]
//                 },
//                 attributes: attribute,
//                 raw: true,
//                 offset: offset,
//                 limit: limit,
//                 order: [['createdAt', 'DESC']]
//             })
//             return eventList;

//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async contentCreatorContent(params: any) {
//         try {

//             let exist = await userModel.findOne({
//                 where:
//                     { id: params.contentCreatorId, role: { [Op.contains]: [constants.ROLE.contentCreater] } },
//                 raw: true
//             });
//             if (!exist) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let attribute = ['id', 'contentTitle', 'thumbnail', 'location', 'runTime', 'category', 'createdAt']
//             let contentList = await contentModel.findAndCountAll({
//                 where: {
//                     createdByRole: Number(params.createdByRole),
//                     createdBy: params.contentCreatorId,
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
//     /***************Service for profile set up   *********************** */
//     public async profileSetup(user: any, param: any) {
//         try {
//             AppLogger.info("content creator profile set up", JSON.stringify({ user, param }));
//             let userInfo = await userModel.findOne({ where: { id: user.uid, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
//             if (!userInfo) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             userInfo = JSON.parse(JSON.stringify(userInfo));
//             if (userInfo.stepStatus == constants.STEP_STATUS.completed)
//                 throw new Error(msg.PROFILE_SETUP_ALREADY_DONE);
//             let update = {
//                 ...param,
//                 profileSetupStep: constants.PROFILE_SETUP.profileInfo,
//                 stepStatus: constants.STEP_STATUS.completed
//             }
//             await userModel.update(update, { where: { id: user.uid }, returning: true, new: true })
//             if (param.isContent) {
//                 let contentObject = {
//                     contentTitle: param.contentTitle,
//                     description: param.description,
//                     thumbnail: param.thumbnail,
//                     cast: param.cast,
//                     tags: param.tags,
//                     addictionIds: param.addictionIds,
//                     contentType: param.contentType,
//                     category: param.category,
//                     createdByRole: constants.ROLE.contentCreater,
//                     createdBy: user.uid,
//                     viewContent: param.viewContent
//                 }
//                 await contentModel.create(contentObject);
//             }
//             return {};
//         }
//         catch (err) {
//             throw new Error(err.message);
//         }

//     }

// }