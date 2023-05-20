// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { msg } from "../utils/message";
// import { meetingModel } from "../models/paymentModal";
// import * as constants from "../utils/constant";
// import * as appUtils from "../utils/appUtils";
// import { userModel } from "../models/user";
// import { bookingModel } from "../models/booking";
// import { userFcmModel } from "../models/userFcmModel";
// import { notificationModel } from "../models/notifications";
// import * as helperFunction from "../utils/helperFunction";
// export class MeetingServices {

//     public async addMeeting(user: any, params: any) {
//         params.createdBy = user.uid;
//         params.isCreatedByAdmin = true
//         return meetingModel.create(params)
//     }

//     public async meetingList(params: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let condition = <any>{}
//             condition = {

//                 meetingType: [constants.MEETING_TYPE.virtual, constants.MEETING_TYPE.local]

//             }
//             if (params.meetingType == 0) {
//                 condition.meetingType = constants.MEETING_TYPE.virtual
//             } else if (params.meetingType == 1) {
//                 condition.meetingType = constants.MEETING_TYPE.local
//             }
//             if (params.searchKey) {
//                 condition = {
//                     ...condition, title: { [Op.iLike]: '%' + params.searchKey + '%' },
//                 }
//             }
//             let list = await meetingModel.findAndCountAll({
//                 where: {
//                     [Op.and]: [
//                         { isActive: true },
//                         condition
//                     ]
//                 },
//                 order: [['createdAt', 'DESC']],
//                 limit: limit,
//                 offset: offset

//             })
//             return list
//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async meetingHistory(params: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let condition = <any>{}
//             condition = {
//                 meetingType: [constants.MEETING_TYPE.virtual, constants.MEETING_TYPE.local],
//                 membersIds: {
//                     [Sequelize.Op.contains]: [params.userId]
//                 }
//             }
//             if (params.meetingType == 0) {
//                 condition.meetingType = constants.MEETING_TYPE.virtual
//             } else if (params.meetingType == 1) {
//                 condition.meetingType = constants.MEETING_TYPE.local
//             }

//             if (params.search_key) {
//                 condition = {
//                     ...condition,
//                     [Op.or]: [
//                         {
//                             title: { [Op.iLike]: params.search_key + '%' },
//                         }
//                     ]
//                 }
//             }
//             let list = await meetingModel.findAndCountAll({
//                 where: condition,
//                 order: [['createdAt', 'DESC']],
//                 limit: limit,
//                 offset: offset

//             })
//             return list
//         } catch (error) {
//             throw new Error(error)
//         }
//     }



//     public async updateMeetingStatus(params: any) {
//         try {
//             let status;
//             let message;
//             let meetingDetails = await meetingModel.findOne({ where: { id: params.id } })
//             if (!meetingDetails) {
//                 throw new Error(msg.MEETING_DETAILS_NOT_FOUND)
//             }
//             if (params.status == 1) {
//                 status = constants.MEETING_STATUS.active
//                 message = "active"
//             } else if (params.status == 0) {
//                 status = constants.MEETING_STATUS.inactive
//                 message = "cancel"
//             }
//             if (meetingDetails && meetingDetails.dataValues.isActive == status) {
//                 throw new Error(msg.SAME_STATUS(message))
//             }

//             let resp = await meetingModel.update({ isActive: status }, { where: { id: params.id }, returning: true, new: true });
//             return resp;

//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async meetingInfo(params: any) {
//         try {
//             let meetingDetails = await meetingModel.findOne({ where: { id: params.id } })
//             if (!meetingDetails) {
//                 throw new Error(msg.MEETING_DETAILS_NOT_FOUND)
//             }
//             return meetingDetails

//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async addMember(params: any) {
//         try {
//             let whereStatement = <any>{};
//             whereStatement = {
//                 status: {
//                     [Op.ne]: [constants.STATUS.deleted]
//                 },
//                 // role: {
//                 //     [Op.contains]: [constants.ROLE.user, constants.ROLE.contentCreater]
//                 // },
//                 stepStatus: constants.STEP_STATUS.completed
//             }
//             if (params.searchKey) {
//                 whereStatement = {
//                     ...whereStatement,
//                     [Op.or]: [
//                         {
//                             name: { [Op.iLike]: '%' + params.searchKey + '%' }
//                         },
//                         {
//                             email: { [Op.iLike]: '%' + params.searchKey + '%' }
//                         },
//                     ]
//                 }
//             }

//             let list = await userModel.findAndCountAll({
//                 where: whereStatement,
//                 order: [['createdAt', 'DESC']]
//             });
//             return list
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async newBookings(params: any) {
//         try {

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
//                         required: true,
//                         attributes: ["userName", "addictionIds"],
//                     },
//                 ],
//                 // attributes: ["userName","addictionIds"],
//                 order: [['bookingDate', 'ASC']]
//             })
//             return list
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async counsellorMeetingSchedule(params: any) {
//         params.isCreatedByAdmin = false
//         return meetingModel.create(params)
//     }


//     public async meetingNotify(params: any, user: any) {
//         try {
//             let meetingDetails = await meetingModel.findOne({ where: { id: params.id, isActive: true } });
//             if (!meetingDetails) {
//                 throw new Error(msg.MEETING_DETAILS_NOT_FOUND)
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
//             let meetingNotify = await meetingModel.update({ isNotify: true }, { where: { id: params.id, isActive: true } });
//             /************ then send IN-APP NOTIFICATION ************** */
//             let usersId = <any>[]
//             let notificationToCreate = <any>[]
//             roleDetails.forEach(async (element) => {
//                 if (element.role != 1) {
//                     element.role = 3
//                 }
//                 let notification = {
//                     notificationTitle: "Metting Notify",
//                     notificationBody: meetingDetails.name,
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
//                 title: "Metting Notify",
//                 body: meetingDetails.name,
//                 data: {
//                     senderName: 'SOBER'
//                 }
//             };
//             pushMessage.to = [...new Set(findToken)];
//             await helperFunction.sendPushNotification(pushMessage);
//             return meetingNotify;
//         } catch (error) {
//             throw new Error(error)
//         }
//     }

// }
