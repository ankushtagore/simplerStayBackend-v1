// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import _ from "lodash";
// import { adminModel } from "../models/admin";
// import { msg } from "../utils/message";
// import { comparePassword, bcryptPassword } from "../utils/appUtils"
// import * as helperFunction from "../utils/helperFunction"
// import { ADMIN_ROLE, SUB_ADMIN_STATUS, STATUS } from "../utils/constant";
// import jwt from 'jsonwebtoken';
// import * as constants from "../utils/constant";
// import * as appUtils from "../utils/appUtils";
// import { userModel } from "../models/user";
// import { notificationModel } from "../models/notifications";
// import { userFcmModel } from "../models/userFcmModel";


// export class OnboardingService {
//     public async signIn(request: any) {
//         try {

//             if (_.isEmpty(request.body.email.toLowerCase().trim()) || _.isEmpty(request.body.password)) {
//                 throw new Error(msg.REQUEST_VALIDATION_MESSAGE);
//             }


//             let attributes = ['id', 'name', 'adminRole', 'email', 'adminRole', 'moduleWisePermissions', 'password', 'status', 'createdAt', 'updatedAt']
//             let userExist = await adminModel.findOne({ where: { email: request.body.email.toLowerCase().trim(), }, attributes });
//             if (_.isEmpty(userExist)) {
//                 throw new Error(msg.USER_NOT_FOUND);
//             }

//             const validPassword = await comparePassword(request.body.password, userExist.password);
//             if (!validPassword) {
//                 throw new Error(msg.INVALID_CREDENTIALS);
//             }
//             let token = await helperFunction.generateAuthToken(userExist, constants.ROLE.admin, '7d')
//             await adminModel.update({ token: token }, { where: { email: request.body.email } })
//             return { userExist, token }
//         }
//         catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async SendforgotPasswordToken(body: any) {
//         try {
//             let adminDetails = await adminModel.findOne({ where: { email: body.email } })
//             if (!adminDetails) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             let token = await helperFunction.generateForgotPasswordToken(adminDetails, process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES)
//             let result = await adminModel.update({ forgotPasswordToken: token }, { where: { email: body.email } })
//             if (result) {
//                 const mailParams = <any>{};
//                 mailParams.to = body.email;
//                 mailParams.html = `Hi ${adminDetails.name}
//              <br> Click on the link below to reset your password
//              <br><a href= "http://d1p6y9zirgkxlx.cloudfront.net/#/reset-password"?${token}>click Here</a><br>
//              <br> LINK?token=${token} <br>
//              <br> Please Note: For security purposes, th  is link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.`;
//                 mailParams.subject = "Reset Password Request";
//                 mailParams.name = "SOBER"
//                 await helperFunction.sendEmail(mailParams)
//             }
//         } catch (error) {
//             throw new Error(error)
//         }

//     }
//     public async setNewPassword(params: any) {

//         let adminDetail;
//         let comparePassword = params.password === params.confirm_Password;
//         if (comparePassword) {
//             const decoded = jwt.verify(params.forgotPasswordToken, process.env.FORGOT_PASSWORD_SECRET_KEY);
//             adminDetail = await adminModel.findOne({ where: { id: decoded.id } })
//             if (!adminDetail) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             if (!adminDetail.forgotPasswordToken) {
//                 throw new Error(msg.INVALID_TOKEN)
//             }
//             if (adminDetail.forgotPasswordToken == params.forgotPasswordToken) {
//                 let passwordhash = await bcryptPassword(params.password);

//                 let result = await adminModel.update({ password: passwordhash, forgotPasswordToken: null }, { where: { id: decoded.id } });
//                 return result

//             } else {
//                 throw new Error(msg.INVALID_TOKEN)
//             }
//         } else {
//             throw new Error(msg.SAME_PASSWORD)
//         }
//     }

//     public async addSubAdmin(params: any) {
//         if (!params.email) {
//             throw new Error(msg.INVALID_EMAIL)
//         }
//         if (params.email) {
//             let emailExists = await adminModel.findOne({ where: { email: params.email } })
//             if (emailExists) {
//                 throw new Error(msg.EMAIL_ID_EXISTS)
//             }
//         }

//         if (!params.tempPassword) {
//             throw new Error(msg.TEMP_PASSWORD)
//         }
//         if (typeof (params.moduleWisePermissions) == "string") {
//             params.moduleWisePermissions = params.moduleWisePermissions.split(",")
//         }
//         const tempPass = params.tempPassword;
//         let passwordHash = await bcryptPassword(params.tempPassword)
//         params.password = passwordHash;
//         params.adminRole = ADMIN_ROLE.subAdmin;
//         let subAdmin = await adminModel.create(params)

//         if (subAdmin) {
//             const mailParams = <any>{};
//             mailParams.to = params.email;
//             mailParams.html = `Hi ${params.name},<br>
//          <br> LOGIN CREDS:
//          <br>Email:${params.email}
//          <br>Password: ${tempPass}
//          `;
//             mailParams.subject = "Login credentials";
//             mailParams.name = "SOBER"
//             await helperFunction.sendEmail(mailParams)
//         }
//         return subAdmin
//     }

//     public async emailNotificationToUser(params: any, user) {
//         let roleDetails;
//         if (params.role == 1) {
//             roleDetails = await userModel.findAll({ where: { status: constants.USER_STATUS.active, role: { [Op.contains]: [constants.ROLE.user] } } });
//         }
//         else if (params.role == 2) {
//             roleDetails = await userModel.findAll({ where: { collaboratorStatus: STATUS.active, role: { [Op.contains]: [constants.ROLE.counselor] } } });
//         }
//         else if (params.role == 3) {
//             roleDetails = await userModel.findAll({ where: { collaboratorStatus: STATUS.active, role: { [Op.contains]: [constants.ROLE.contentCreater] } } });
//         }
//         else {
//             roleDetails = await userModel.findAll({
//                 where: {
//                     [Op.or]: [
//                         {
//                             collaboratorStatus: STATUS.active
//                         }
//                         ,
//                         {
//                             status: constants.USER_STATUS.active
//                         }

//                     ]
//                 }
//             })
//         }

//         roleDetails = JSON.parse(JSON.stringify(roleDetails));

//         if (params.notificationType == 1) {  //for email  
//             let attribute = {
//                 subject: params.notificationTitle,
//                 text: params.notificationBody,
//                 html: `Hi<br>
//                 <br> working notification`,
//                 name: 'Sober'
//             }
//             await helperFunction.sendMailNotification(roleDetails, attribute)
//         }
//         if (params.notificationType == 2) {  //for send push
//             let usersId = <any>[]
//             roleDetails.forEach(async (element) => {
//                 // push notification
//                 usersId.push(element.id)
//             });
//             let fcmToken = await userFcmModel.findAll({ where: { userId: { [Op.in]: usersId } } });
//             let findToken = <any>{};
//             findToken = fcmToken.map(data => {
//                 return data.fcmTokens
//             })
//             const fcmTokenArray = findToken.flat();
//             let pushMessage = <any>{};
//             pushMessage = {
//                 title: params.notificationTitle,
//                 body: params.notificationBody,
//                 data: {
//                     senderName: 'SOBER'
//                 }
//             };
//             pushMessage.to = [...new Set(fcmTokenArray)];
//             helperFunction.sendPushNotification(pushMessage);
//         }
//         let userIds = <any>{};
//         userIds = roleDetails.map(data => {
//             return data.id
//         })
//         let notificationToCreate = <any>[]

//         for (const element of userIds) {
//             let notification = {
//                 notificationTitle: params.notificationTitle,
//                 notificationBody: params.notificationBody,
//                 notificationType: params.notificationType,
//                 userId: element,
//                 // role: params.role,
//                 readStatus: false,
//                 createdAt: Date.now(),
//                 updatedAt: Date.now()
//             };
//             notificationToCreate.push(notification);

//         }
//         await notificationModel.bulkCreate(notificationToCreate);
//     }

//     public async viewSubAdmin(params: any, userId: any) {
//         let adminDetails = await adminModel.findOne({ where: { id: userId.uid, adminRole: ADMIN_ROLE.admin } })
//         if (!adminDetails) {
//             throw new Error(msg.NOT_ALLOWED)
//         }
//         let subAdmin = await adminModel.findOne({ where: { id: params.id, adminRole: ADMIN_ROLE.subAdmin }, attributes: { exclude: ['password', 'forgotPasswordToken'] }, })
//         if (!subAdmin) {
//             throw new Error(msg.USERNOTFOUND)
//         }
//         return subAdmin
//     }

//     public async deactivateSubAdmin(params: any, userId: any) {
//         let adminDetails = await adminModel.findOne({ where: { id: userId.uid, adminRole: ADMIN_ROLE.admin } })
//         if (!adminDetails) {
//             throw new Error(msg.NOT_ALLOWED)
//         }
//         let subAdmin = await adminModel.update({ status: params.status }, { where: { id: params.id }, returning: true, new: true })
//         if (!subAdmin) {
//             throw new Error(msg.USERNOTFOUND)
//         }
//         return subAdmin
//     }

//     public async deleteSubAdmin(params: any, userId: any) {
//         let adminDetails = await adminModel.findOne({ where: { id: userId.uid, adminRole: ADMIN_ROLE.admin } })
//         if (!adminDetails) {
//             throw new Error(msg.NOT_ALLOWED)
//         }
//         let subadminDetails = await adminModel.findOne({ where: { id: params.id } })
//         if (subadminDetails && subadminDetails.status == SUB_ADMIN_STATUS.deleted) {
//             throw new Error(msg.USER_ALREADY_DELETED)
//         }
//         let subAdmin = await adminModel.update({ status: SUB_ADMIN_STATUS.deleted }, { where: { id: params.id }, returning: true, new: true })
//         if (!subAdmin) {
//             throw new Error(msg.USERNOTFOUND)
//         }
//         return subAdmin
//     }

//     // subAdminList 
//     public async subAdminList(params: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let attributes = ['id', 'name', 'email', 'moduleWisePermissions', 'phoneNumber', 'status']
//             let condition = <any>{}
//             condition = {
//                 adminRole: constants.ADMIN_ROLE.subAdmin,
//                 status: { [Op.ne]: constants.SUB_ADMIN_STATUS.deleted }
//             }
//             if (params.status) {
//                 condition = {
//                     ...condition,
//                     status: { [Op.eq]: params.status == 0 ? constants.SUB_ADMIN_STATUS.inActive : constants.SUB_ADMIN_STATUS.active }
//                 }
//             }
//             if (params.searchKey) {
//                 condition = {
//                     ...condition,
//                     [Op.or]: [
//                         {
//                             name: { [Op.iLike]: '%' + params.searchKey + '%' },
//                         },
//                         {
//                             email: { [Op.iLike]: '%' + params.searchKey + '%' }
//                         },
//                         {
//                             phoneNumber: { [Op.iLike]: '%' + params.searchKey + '%' }
//                         }
//                     ]
//                 }
//             }

//             let list = await adminModel.findAndCountAll({
//                 where: condition,
//                 attributes: attributes,
//                 order: [['createdAt', 'DESC']],
//                 limit: limit,
//                 offset: offset

//             })
//             return list
//         } catch (error) {
//             throw new Error(error)
//         }
//     }



// }

