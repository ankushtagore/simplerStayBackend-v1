// import _ from "lodash";
// import * as appUtils from "../utils/appUtils";
// import { msg } from "../utils/message";
// import * as  constants from "../utils/constant";
// import { userModel } from "../models/user";
// import { bookingModel } from "../models/booking";
// import { collaboratorCalenderModel } from "../models/consellorCalenderModel";
// import { AppLogger } from "../utils/app-logger";
// import moment from "moment";
// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { notificationModel } from "../models/notifications";
// import { userFcmModel } from "../models/userFcmModel";
// import * as helperFunction from "../utils/helperFunction"

// export class counselorService {
//     public async deleteCounselor(params: any) {
//         try {
//             let counselorExist = await userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } })
//             if (!counselorExist) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             if (counselorExist && counselorExist.role.length > 1) {
//                 let role = counselorExist.role
//                 let spliceIndex = role.findIndex(i => i == constants.ROLE.counselor)
//                 role.splice(spliceIndex, 1)
//                 const data = await userModel.update({ role: role }, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } })
//                 return data;
//             } else {
//                 const data = await userModel.destroy({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } })
//                 return data;

//             }
//         } catch (error) {
//             throw new Error(error);
//         }
//     }

//     public async updateStatus(params: any) {
//         try {
//             let counselorExist = await userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } })
//             let status;
//             if (!counselorExist) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }

//             if (params.status == 1) {
//                 status = constants.STATUS.active
//             } else if (params.status == 0) {
//                 status = constants.STATUS.inActive
//             }
//             let updateData = <any>{};
//             updateData.collaboratorStatus = status;
//             let resp = await userModel.update(updateData, { where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } } });
//             return resp;

//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async counselorlist(params: any) {
//         try {

//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let response: any;

//             if (!_.isEmpty(params.status) && _.isEmpty(params.searchKey)) {
//                 let query = <any>{
//                     stepStatus: constants.STEP_STATUS.completed,
//                     role: { [Op.contains]: [constants.ROLE.counselor] }
//                 }
//                 if (params.status == 1) {
//                     query.collaboratorStatus = constants.STATUS.active
//                 } else if (params.status == 0) {
//                     query.collaboratorStatus = constants.STATUS.inActive
//                 }
//                 response = await userModel.findAndCountAll({
//                     where: query,
//                     limit, offset,
//                     order: [["createdAt", "DESC"]]

//                 })
//                 return response;
//             }


//             if (params.searchKey) {
//                 let query = <any>{
//                     collaboratorStatus: [constants.STATUS.active, constants.STATUS.inActive]
//                 }
//                 if (params.status == 1) {
//                     query.collaboratorStatus = constants.STATUS.active
//                 } else if (params.status == 0) {
//                     query.collaboratorStatus = constants.STATUS.inActive
//                 }
//                 return userModel.findAndCountAll({
//                     where: {
//                         [Op.and]: [
//                             {
//                                 collaboratorStatus: query.collaboratorStatus
//                             },
//                             {
//                                 stepStatus: constants.STEP_STATUS.completed
//                             },
//                             {
//                                 role: { [Op.contains]: [constants.ROLE.counselor] }
//                             },
//                             {
//                                 [Op.or]: [{
//                                     name: {
//                                         [Op.iLike]: `%${params.searchKey}%`
//                                     }
//                                 },
//                                 {
//                                     email: {
//                                         [Op.iLike]: `%${params.searchKey}%`
//                                     }
//                                 },
//                                 {
//                                     userName: {
//                                         [Op.iLike]: `%${params.searchKey}%`
//                                     }
//                                 }],
//                             }
//                         ]

//                     }, order: [["createdAt", "DESC"]], offset, limit,
//                 })
//             }

//             response = await userModel.findAndCountAll({
//                 where: {
//                     collaboratorStatus: [constants.STATUS.active, constants.STATUS.inActive],
//                     stepStatus: constants.STEP_STATUS.completed,
//                     role: { [Op.contains]: [constants.ROLE.counselor] }
//                 },
//                 order: [["createdAt", "DESC"]], limit, offset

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

//             if (params.searchKey) {
//                 let query = <any>{
//                     collaboratorStatus: [constants.STATUS.pending]
//                 }
//                 return userModel.findAndCountAll({
//                     where: {
//                         [Op.and]: [
//                             {
//                                 collaboratorStatus: query.collaboratorStatus
//                             },
//                             {
//                                 stepStatus: constants.STEP_STATUS.completed
//                             },
//                             {
//                                 role: { [Op.contains]: [constants.ROLE.counselor] }
//                             },
//                             {
//                                 [Op.or]: [{
//                                     name: {
//                                         [Op.iLike]: `%${params.searchKey}%`
//                                     }
//                                 },
//                                 {
//                                     email: {
//                                         [Op.iLike]: `%${params.searchKey}%`
//                                     }
//                                 },
//                                 {
//                                     userName: {
//                                         [Op.iLike]: `%${params.searchKey}%`
//                                     }
//                                 }
//                                 ],
//                             }
//                         ]

//                     }, order: [["createdAt", "DESC"]], offset, limit,
//                 })
//             }

//             response = await userModel.findAndCountAll({
//                 where: {
//                     collaboratorStatus: [constants.STATUS.pending],
//                     stepStatus: constants.STEP_STATUS.completed,
//                     role: { [Op.contains]: [constants.ROLE.counselor] }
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
//             let counselorExist = await userModel.findOne({ where: { id: params.requestId, role: { [Op.contains]: [constants.ROLE.counselor] } } });
//             if (!counselorExist) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             if (params.status == 1) {
//                 status = constants.STATUS.active
//             } else if (params.status == 0) {
//                 status = constants.STATUS.disapproved
//             }
//             let updateData = <any>{};
//             updateData.collaboratorStatus = status;
//             await userModel.update(updateData, { where: { id: params.requestId, role: { [Op.contains]: [constants.ROLE.counselor] } } });
//             if (params.status == 0) {
//                 return false
//             }
//             if (params.status == 1) {
//                 let noti = {
//                     notificationBody: "Congratulations! Your profile has been approved by the Admin. Login to your profile start helping those who need you.",
//                     userId: counselorExist.id,
//                     role: constants.ROLE.counselor,
//                     readStatus: false,
//                     // profilePic: userExist.profilePic
//                 }
//                 await notificationModel.create(noti);
//                 //push notification 
//                 let push = await userFcmModel.findAll({
//                     where: {
//                         userId: Number(params.requestId),
//                         role: constants.ROLE.counselor
//                     }
//                 });
//                 push = JSON.parse(JSON.stringify(push))
//                 let deviceToken = push.map(data => {
//                     return data.fcmTokens;
//                 })
//                 let pushMessage = <any>{};
//                 pushMessage = {
//                     title: "Profile request accepted",
//                     body: "Congratulations! Your profile has been approved by the Admin. Login to your profile start helping those who need you.",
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

//     public async upcomingBooking(params: any) {
//         try {
//             // decoded counselor id
//             // userModel.belongsToMany(addictionModel, { foreignKey: 'addictionIds', sourceKey: 'id', targetKey: 'id' }); 
//             let id = params.uid
//             let condition = <any>{}
//             condition = {
//                 bookingStatus: constants.BOOKING_TYPE.pending,
//                 membersIds: {
//                     [Sequelize.Op.contains]: [id]
//                 }
//             }
//             let list = await bookingModel.findAndCountAll({
//                 where: condition,
//                 include: [
//                     {
//                         model: userModel,
//                         // include: [
//                         //     {
//                         //         model: addictionModel,
//                         //         required: true,
//                         //         attributes: ["name"],
//                         //     },
//                         // ],
//                         required: true,
//                         attributes: ["userName", "addictionIds"],
//                     },
//                 ],
//                 order: [['bookingDate', 'ASC']],
//                 limit: 5
//             })
//             return list
//         } catch (error) {
//             throw new Error(error)
//         }
//     }
//     public async getAllBooking(params: any) {
//         try {

//             // decoded counselor id
//             let id = params.user.uid
//             let condition = <any>{}
//             if (params.query.status == 1) {
//                 condition = {
//                     bookingStatus: constants.BOOKING_TYPE.pending,
//                     membersIds: {
//                         [Sequelize.Op.contains]: [id]
//                     }
//                 }
//             }
//             else if (params.query.status == 2) {
//                 condition = {
//                     bookingStatus: constants.BOOKING_TYPE.completed,
//                     membersIds: {
//                         [Sequelize.Op.contains]: [id]
//                     }
//                 }
//             }
//             else if (params.query.status == 3) {
//                 condition = {
//                     bookingStatus: constants.BOOKING_TYPE.cancel,
//                     membersIds: {
//                         [Sequelize.Op.contains]: [id]
//                     }
//                 }
//             }
//             else {
//                 condition = {
//                     membersIds: {
//                         [Sequelize.Op.contains]: [id]
//                     }
//                 }
//             }
//             let list = await bookingModel.findAndCountAll({
//                 where: condition,
//                 include: [
//                     {
//                         model: userModel,
//                         required: true,
//                         attributes: ["userName", "profilePic"],
//                     },
//                 ],
//                 order: [['bookingDate', 'ASC']],
//             })
//             return list
//         } catch (error) {
//             throw new Error(error)
//         }
//     }
//     public async consellorGetAllBooking(params: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let id = params.id
//             let condition = <any>{}
//             condition = {
//                 bookingStatus: constants.BOOKING_TYPE.pending,
//                 membersIds: {
//                     [Sequelize.Op.contains]: [id]
//                 }
//             }
//             let list = await bookingModel.findAndCountAll({
//                 where: condition,
//                 include: [
//                     {
//                         model: userModel,
//                         required: true,
//                         attributes: ["userName", "profilePic"],
//                     },
//                 ],
//                 limit, offset,
//                 order: [['bookingDate', 'ASC']],
//             })
//             return list
//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     // booking details
//     public async getBookingDetails(params: any) {
//         try {
//             let counselorExist = await bookingModel.findOne({
//                 where: { id: params.id },
//                 include: [
//                     {
//                         model: userModel,
//                         required: true,
//                         attributes: ["userName", "profilePic"],
//                     },
//                 ]
//             })
//             if (!counselorExist) {
//                 throw new Error(msg.BOOKING_NOT_FOUND)
//             }
//             return counselorExist;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }
//     public async profileSetup(user: any, param: any) {
//         try {
//             AppLogger.info("consellor profile set up", JSON.stringify({ user, param }));
//             let userInfo = await userModel.findOne({ where: { id: user.uid } });
//             userInfo = JSON.parse(JSON.stringify(userInfo));
//             if (userInfo.stepStatus == constants.STEP_STATUS.completed)
//                 throw new Error(msg.PROFILE_SETUP_ALREADY_DONE);
//             let calenderSlots = [];
//             if (!userInfo) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             let startDate: any = moment(param.calenderDate);
//             let endDate = moment(param.calenderDate).endOf('month');
//             let i = 0;
//             while (startDate < endDate) {
//                 let dowIndex: any = this.include(param.repitition, startDate.day());
//                 if (dowIndex) {
//                     for (const iterator of param.slot) {
//                         calenderSlots.push({
//                             createdBy: user.uid,
//                             createdByRole: constants.ROLE.counselor,
//                             fromTime: iterator.fromTime,
//                             toTime: iterator.toTime,
//                             slotDate: startDate.format("YYYY-MM-DD")
//                         })
//                     }
//                 }
//                 startDate.add(1, "day");
//             }
//             let update = {
//                 ...param,
//                 stepStatus: constants.STEP_STATUS.completed
//             }
//             if ((userInfo.profileSetup == constants.PROFILE_SETUP.profileInfo || update.profileSetup == constants.PROFILE_SETUP.profileInfo) && param.profilePic) {
//                 update.profilePic = param.profilePic
//             }
//             await userModel.update(update, { where: { id: user.uid }, returning: true, new: true })
//             await collaboratorCalenderModel.bulkCreate(calenderSlots);
//             return {};
//         }
//         catch (err) {
//             throw new Error(err.message);
//         }

//     }
//     public async getCalenderSlots(user: any, param: any) {
//         try {
//             AppLogger.info("conselor get calender slot", JSON.stringify({ user, param }));
//             param.slotTime = Number(param.slotTime);
//             let dynamicSlots = appUtils.generateSlots(param.startTime, param.endTime, param.slotTime);
//             for (let index = 0; index < dynamicSlots.length; index++) {
//                 dynamicSlots[index].fromTimeAbbr = appUtils.tConvertAMPMAbbrevation(dynamicSlots[index].fromTime);
//                 dynamicSlots[index].toTimeAbbr = appUtils.tConvertAMPMAbbrevation(dynamicSlots[index].toTime);
//                 dynamicSlots[index].id = index + 1;
//             }
//             return dynamicSlots;
//         }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }
//     public async enableDisableReviewToggle(user: any, param: any) {
//         try {
//             let updateData = {
//                 "reviewToggle": param.reviewToggle
//             }
//             AppLogger.info("conselor enable/disable review toggle", JSON.stringify({ user, param }));
//             await userModel.update(updateData, { where: { id: user.uid } });
//             return;
//         }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }
//     public async include(arr, obj) {
//         for (const iterator of arr) {
//             if (Number(iterator) == Number(obj)) return true;
//         }
//     }

//     public async counsellorDetail(params: any) {
//         try {
//             let counselorExist = await userModel.findOne({ where: { id: params.id, role: { [Op.contains]: [constants.ROLE.counselor] } }, attributes: { exclude: ['password', 'forgotPasswordToken', 'otp', 'emailOtpExpiry'] } })
//             if (!counselorExist) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             return counselorExist
//         } catch (error) {
//             throw new Error(error);
//         }
//     }

// }