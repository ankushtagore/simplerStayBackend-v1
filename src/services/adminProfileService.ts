// const Sequelize = require('sequelize');
// import { adminModel } from "../models/admin";
// import { msg } from "../utils/message";
// import * as helperFunction from "../utils/helperFunction"
// import * as appUtils from "../utils/appUtils";

// export class AdminProfileServices {

//     public async viewProfile(user: any) {
//         try {
//             let condition = { where: { id: user.uid }, attributes: ['id', 'name', 'adminRole', 'email', 'adminRole', 'moduleWisePermissions', 'status', 'createdAt', 'updatedAt','profilePic'] };
//             let adminExist = await adminModel.findOne(condition);
//             if (!adminExist) {
//                 throw new Error(msg.ADMIN_NOT_FOUND);
//             }
//             return adminExist;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }

//     public async updateProfile(params: any, user: any) {
//         try {
//             let adminDetails = await adminModel.findOne({ where: { id: user.uid }, raw: true })
//             let update = <any>{};
//             let token: any;
//             if (params.name) {
//                 update.name = params.name
//             }
//             if(params.profilePic){
//                 update.profilePic = params.profilePic
//             }

//             if (params.email && params.email != adminDetails.email) {
//                 update.email = params.email
//                 // update.profilePic = params.profilePic
//                 token = await helperFunction.generateForgotPasswordToken(user.uid, process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES)
//                 // update.emailVerificationToken = token.
//             }
//             let condition = { where: { id: user.uid } }
//             await adminModel.update(update, condition)
//             if (params.email && params.email != adminDetails.email) {
//                 const mailParams = <any>{};
//                 mailParams.to = params.email;
//                 mailParams.html = `
//              Email sent please follow the verification link sent to your email address to verify the email id.
//              <br> url ?token=${token.token}
//              <br> Please Note: For security purposes, this link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.
//              `;
//                 mailParams.subject = "Verify Email";
//                 mailParams.name = "SOBER"
//                 await helperFunction.sendEmail(mailParams);
//             }
//             return true;



//         } catch (error) {
//             throw new Error(error);

//         }
//     }
//     public async changePassword(params: any, userId: any) {

//         if (params.newPassword !== params.confirmNewPassword) {
//             throw new Error(msg.SAME_PASSWORD)
//         }
//         let userDetail = await adminModel.findOne({where:{ id: userId.uid}})
//         let comparePassword = await appUtils.comparePassword(params.oldPassword, userDetail.password);
//         if (comparePassword) {
//             let passwordhash = await appUtils.bcryptPassword(params.newPassword);
//             let newpassvalidation = await appUtils.comparePassword(params.newPassword, userDetail.password);
//             if (newpassvalidation) {
//                 throw new Error(msg.NEW_PASSWORD_SAME)
//             }
//             return adminModel.update({password:passwordhash}, {where:{id:userId.uid}});

//         } else {
//             throw new Error(msg.ENTER_VALID_PASSWORD)
//         }

//     }




// }
