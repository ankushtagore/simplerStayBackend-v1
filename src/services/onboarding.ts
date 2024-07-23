// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import _ from "lodash";
// import { adminModel } from "../models/admin";
// import { legalServices } from "../models/legalServicesModel";

// import { msg } from "../utils/message";
// import { comparePassword, bcryptPassword } from "../utils/appUtils"
// import * as helperFunction from "../utils/helperFunction"
// import { ADMIN_ROLE, SUB_ADMIN_STATUS, STATUS } from "../utils/constant";
// import jwt from 'jsonwebtoken';
// import * as constants from "../utils/constant";
// import * as appUtils from "../utils/appUtils";
// import { User } from "../models/user";


// export class OnboardingService {
//     public async signIn(request: any) {
//         try {

//             if (_.isEmpty(request.body.email.toLowerCase().trim()) || _.isEmpty(request.body.password)) {
//                 throw new Error(msg.REQUEST_VALIDATION_MESSAGE);
//             }


//             let attributes = ['id', 'name', 'adminRole', 'email', 'adminRole', 'moduleWisePermissions', 'password', 'status', 'createdAt', 'updatedAt']
//             let userExist = await User.findOne({ where: { email: request.body.email.toLowerCase().trim(), }, attributes });
//             if (_.isEmpty(userExist)) {
//                 throw new Error(msg.USER_NOT_FOUND);
//             }

//             const validPassword = await comparePassword(request.body.password, userExist.password);
//             if (!validPassword) {
//                 throw new Error(msg.INVALID_CREDENTIALS);
//             }
//             let token = await helperFunction.generateAuthToken(userExist, '7d')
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

// }

