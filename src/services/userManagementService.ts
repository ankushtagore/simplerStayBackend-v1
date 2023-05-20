// import { userModel } from "../models/user";
// import { addresssModel } from "../models/addressModel";
// import _ from "lodash";
// import * as appUtils from "../utils/appUtils";
// import * as  constants from "../utils/constant";
// import { msg } from "../utils/message";
// import * as helperFunction from "../utils/helperFunction"
// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { sequelize } from "../connection";
// const moment = require('moment');
// import { AppLogger } from "../utils/app-logger";
// import { QueryTypes } from "sequelize";
// export class UserManagementService {

//     public async userList(params: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let attribute = ['id', 'name', 'userName', 'email', 'status', 'createdAt', 'role']
//             let whereStatement = <any>{}
//             whereStatement = {
//                 role: { [Op.contains]: [constants.ROLE.user] },
//                 isCompleted: true,
//                 status: {
//                     [Op.ne]: [constants.USER_STATUS.deleted]
//                 },

//             }

//             if (params.status) {
//                 whereStatement = {
//                     ...whereStatement,
//                     status: params.status == 0 ? constants.USER_STATUS.inActive : params.status == 1 ? constants.USER_STATUS.active : {
//                         [Op.ne]: constants.USER_STATUS.deleted
//                     }
//                 }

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
//                         {
//                             userName: { [Op.iLike]: '%' + params.searchKey + '%' }
//                         },
//                         {
//                             phoneNumber: { [Op.iLike]: '%' + params.searchKey + '%' }
//                         }
//                     ]
//                 }
//             }
//             let list = await userModel.findAndCountAll({
//                 where: whereStatement,
//                 attributes: attribute,
//                 limit: limit,
//                 offset: offset,
//                 order: [['createdAt', 'DESC']]
//             })
//             return list;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }

//     public async viewProfile(params: any, user: any) {
//         try {
//             let attributes = ['id', 'name', 'userName', 'email', 'aboutMe', 'role', 'status', 'profilePic', 'createdAt', 'addictionStory']
//             let condition = {
//                 where: {
//                     id: params.userId,
//                     status: {
//                         [Op.ne]: constants.USER_STATUS.deleted
//                     },
//                     role: { [Op.contains]: [constants.ROLE.user] },
//                     isCompleted: true,
//                 }, attributes: attributes, raw: true
//             };
//             let userExist = await userModel.findOne(condition);
//             if (!userExist) {
//                 throw new Error(msg.USERNOTFOUND);
//             }
//             return userExist;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }

//     public async deleteUser(params: any, user: any) {
//         try {

//             let userExist = await userModel.findOne({
//                 where: {
//                     id: params.id, isCompleted: true, role: { [Op.contains]: [constants.ROLE.user] },
//                 }
//             });
//             if (!userExist) {
//                 throw new Error(msg.USERNOTFOUND);
//             }
//             else {
//                 if (userExist && userExist.status == constants.USER_STATUS.deleted) {
//                     throw new Error(msg.USER_ALREADY_DELETED)
//                 }
//                 else {
//                     let updateData = <any>{}
//                     updateData.status = constants.USER_STATUS.deleted;
//                     let userDeleted = await userModel.update(updateData, { where: { id: params.id } });
//                     return userDeleted;
//                 }
//             }
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async activateOrDeActivate(params: any, user: any) {
//         try {
//             let userExist = await userModel.findOne({
//                 where: {
//                     id: params.id,
//                     status: {
//                         [Op.ne]: constants.USER_STATUS.deleted
//                     },
//                     role: { [Op.contains]: [constants.ROLE.user] },
//                     isCompleted: true
//                 }
//             })
//             if (!userExist) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             else {
//                 if (userExist && userExist.status == constants.USER_STATUS.deleted) {
//                     throw new Error(msg.USER_ALREADY_DELETED)
//                 }
//                 else {
//                     let updateData = <any>{};
//                     if (params.status == 0) {
//                         updateData.status = constants.USER_STATUS.inActive;
//                     }
//                     if (params.status == 1) {
//                         updateData.status = constants.USER_STATUS.active;
//                     }
//                     await userModel.update(updateData, { where: { id: params.id } });
//                     if (params.status == 0) {
//                         return false;
//                     }
//                     else if (params.status == 1) {
//                         return true;
//                     }
//                 }
//             }
//         } catch (error) {
//             throw new Error(error)
//         }
//     }

//     public async signUp(params: any) {
//         try {
//             params.email = params.email.trim();
//             let tableName = userModel;
//             let query: any = { isCompleted: true };
//             query[Op.or] = [
//                 {
//                     email: params.email.trim()
//                 },
//                 {
//                     userName: params.userName.trim()
//                 },
//             ]
//             params.userType = Number(params.userType);
//             /******************For Pop up between consellor and content creator if exist **********************/
//             if (params.userType == constants.ROLE.contentCreater) {
//                 params.role = [constants.ROLE.contentCreater];
//                 params.contentCreatorStatus = constants.ContentCreator_Status.pending;
//                 params.status = constants.STATUS.pending;
//                 query.role = { [Op.contains]: [constants.ROLE.counselor] };
//                 let userNameExist = await tableName.findOne({ where: query });
//                 if (userNameExist)
//                     throw new Error(msg.ALREADY_EXIST_AS_CONSELLOR);
//             }
//             /******************For Pop up between consellor and content creator if exist **********************/
//             else if (params.userType == constants.ROLE.counselor) {
//                 params.role = [constants.ROLE.counselor];
//                 params.collaboratorStatus = constants.STATUS.pending;
//                 query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
//                 let userNameExist = await tableName.findOne({ where: query });
//                 if (userNameExist)
//                     throw new Error(msg.ALREADY_EXIST_AS_CONTENT_CREATOR);
//             }
//             else {
//                 query.role = { [Op.contains]: [constants.ROLE.counselor] };
//                 params.role = [constants.ROLE.user];
//             }
//             params.isCompleted = false;
//             /******************For Hashing password **********************/
//             let passwordHash = await appUtils.bcryptPassword(params.password);
//             params.password = passwordHash;
//             /******************For Anonymus User **********************/
//             if (params.anonymusUser) {
//                 params.name = "Anonymous"
//             }

//             /******************check for existing email ****************************************/
//             let userEmailExist = await tableName.findOne({ where: { email: params.email, isCompleted: true } });
//             if (userEmailExist)
//                 throw new Error(msg.EMAIL_ID_EXISTS);

//             /******************check for existing user Name ****************************************/
//             let userNameExist = await tableName.findOne({ where: { userName: params.userName, isCompleted: true } });
//             if (userNameExist)
//                 throw new Error(msg.USER_NAME);
//             userEmailExist = await tableName.findOne({ where: { email: params.email, isCompleted: false } });
//             if (userEmailExist) {
//                 userEmailExist = JSON.parse(JSON.stringify(userEmailExist));
//                 if (params.userName == userEmailExist.userName) {
//                     await tableName.update({ role: params.role }, { where: { id: userEmailExist.id } })
//                     await this.resendOTP(params)
//                 }
//                 else {
//                     let userNameExist = await tableName.findOne({ where: { userName: params.userName } });
//                     if (userNameExist)
//                         throw new Error(msg.USER_NAME);
//                     await tableName.update({ userName: params.userName, role: params.role }, { where: { id: userEmailExist.id } });
//                     await this.resendOTP(params)
//                 }
//             }
//             else {
//                 let userNameExist = await tableName.findOne({ where: { userName: params.userName } });
//                 if (userNameExist)
//                     throw new Error(msg.USER_NAME);
//                 await tableName.create(params);
//                 await this.resendOTP(params)
//             }

//         } catch (err) {
//             throw new Error(err.message);
//         }
//     }
//     public async resendOTP(params: any) {
//         let query: any = {};
//         query.email = params.email;
//         params.userType = Number(params.userType)
//         if (params.userType == constants.ROLE.contentCreater) {
//             query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
//         }
//         else if (params.userType == constants.ROLE.counselor) {
//             query.role = { [Op.contains]: [constants.ROLE.counselor] }
//         }
//         else {
//             query.role = { [Op.contains]: [constants.ROLE.user] }
//         }
//         let user = await userModel.findOne({ where: query });
//         if (_.isEmpty(user)) {
//             throw new Error(msg.INVALID_EMAIL);
//         }
//         let otp = appUtils.generateRandom(4);
//         await userModel.update({ otp: otp, emailOtpExpiry: Date.now() + 150000 }, { where: query });
//         if (params.email) {
//             const mailParams = <any>{};
//             mailParams.to = params.email;
//             mailParams.html = `
//          Your OTP for verification is ${otp}
//          <br> Please Note: For security purposes, this link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.
//          `;
//             mailParams.subject = "Verify Email";
//             mailParams.name = "SOBER"
//             AppLogger.debug("email", JSON.stringify(mailParams));
//             await helperFunction.sendEmail(mailParams);
//         }
//     }
//     public async emailverify(params: any) {
//         try {
//             let query: any = {};
//             params.userType = Number(params.userType)
//             if (params.userType == constants.ROLE.contentCreater) {
//                 query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
//             }
//             else if (params.userType == constants.ROLE.counselor) {
//                 query.role = { [Op.contains]: [constants.ROLE.counselor] }
//             }
//             else {
//                 query.role = { [Op.contains]: [constants.ROLE.user] }
//             }
//             query.email = params.email.trim();
//             let user = await userModel.findOne({ where: query });
//             if (_.isEmpty(user)) {
//                 throw new Error(msg.INVALID_EMAIL);
//             }
//             if (user.isEmailVerified === true)
//                 throw new Error(msg.EMAIL_ALREADY_VERIFIED);
//             if (user.emailOtpExpiry && params.otp) {
//                 if (Date.now() > Number(user.emailOtpExpiry))
//                     throw new Error(msg.ERROR_OTP_EXPIRED);
//                 if (params.otp == user.otp) {
//                     await userModel.update({ isEmailVerified: true, otp: null, emailOtpExpiry: null, isCompleted: true }, { where: query });
//                     let userFinalData = await userModel.findOne({ where: query });
//                     let token = await helperFunction.generateAuthToken(userFinalData, params.userType || constants.ROLE.user, '7d')
//                     return { userFinalData, token };
//                 }
//                 else
//                     throw new Error(msg.INVALID_OTP);
//             }
//             else
//                 throw new Error(msg.INVALID_OTP);
//         }
//         catch (err) {
//             AppLogger.error("error in email verify", JSON.stringify(err));
//             throw new Error(err.message);
//         }
//     }
//     public async otpverify(params: any) {
//         try {
//             let query: any = {};

//             params.userType = Number(params.userType);
//             if (params.userType == constants.ROLE.contentCreater) {
//                 query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
//             }
//             else if (params.userType == constants.ROLE.counselor) {
//                 query.role = { [Op.contains]: [constants.ROLE.counselor] }
//             }
//             else {
//                 query.role = { [Op.contains]: [constants.ROLE.user] }
//             }
//             query.email = params.email.trim();
//             let user = await userModel.findOne({ where: query });
//             if (_.isEmpty(user)) {
//                 throw new Error(msg.INVALID_EMAIL);
//             }
//             if (user.emailOtpExpiry && params.otp) {
//                 if (Date.now() > Number(user.emailOtpExpiry))
//                     throw new Error(msg.ERROR_OTP_EXPIRED);
//                 if (params.otp == user.otp) {
//                     return {}
//                 }
//                 else
//                     throw new Error(msg.INVALID_OTP);
//             }
//             else
//                 throw new Error(msg.INVALID_OTP);
//         }
//         catch (err) {
//             AppLogger.error("error in otp verify for sign up", JSON.stringify(err));
//             throw new Error(err.message);
//         }
//     }
//     public async signIn(request: any) {
//         try {
//             if (_.isEmpty(request.body.email.trim()) || _.isEmpty(request.body.password)) {
//                 throw new Error(msg.REQUEST_VALIDATION_MESSAGE);
//             }
//             let query: any = {};

//             request.body.userType = Number(request.body.userType);
//             if (request.body.userType == constants.ROLE.contentCreater) {
//                 query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
//             }
//             else if (request.body.userType == constants.ROLE.counselor) {
//                 query.role = { [Op.contains]: [constants.ROLE.counselor] }
//             }
//             else {
//                 query.role = { [Op.contains]: [constants.ROLE.user] }
//             }
//             if (request.body.userType == constants.ROLE.counselor) {
//                 query[Op.or] = [
//                     {
//                         collaboratorStatus: { [Op.eq]: [constants.STATUS.active] }
//                     },
//                     {
//                         collaboratorStatus: { [Op.eq]: [constants.STATUS.pending] }
//                     },
//                 ]
//             }
//             if (request.body.userType == constants.ROLE.contentCreater) {
//                 query[Op.or] = [
//                     {
//                         contentCreatorStatus: { [Op.eq]: [constants.STATUS.active] }
//                     },
//                     {
//                         contentCreatorStatus: { [Op.eq]: [constants.STATUS.pending] }
//                     },
//                 ]
//             }
//             query[Op.or] = [
//                 {
//                     email: request.body.email.trim()
//                 },
//                 {
//                     userName: request.body.email.trim()
//                 },
//             ]
//             query.isCompleted = true;
//             let attributes = ['id', 'name', 'email', 'userName', 'phoneNumber', 'anonymusUser', 'createdAt', 'updatedAt', 'password', 'role']
//             let userExist = await userModel.findOne({
//                 where: query,
//                 attributes
//             });
//             if (_.isEmpty(userExist)) {
//                 throw new Error(msg.INVALID_EMAIL_USERNAME);
//             }
//             const validPassword = await appUtils.comparePassword(request.body.password, userExist.password);
//             if (!validPassword) {
//                 throw new Error(msg.WRONG_PASSWORD);
//             }

//             let token = await helperFunction.generateAuthToken(userExist, request.body.userType || constants.ROLE.user, '7d')
//             return { userExist, token }
//         }
//         catch (error) {
//             AppLogger.error('error in sigin', error);
//             throw new Error(error.message);
//         }
//     }
//     public async SendforgotPasswordOtp(body: any) {
//         try {
//             let query: any = {};
//             body.userType = Number(body.userType);
//             if (body.userType == constants.ROLE.contentCreater) {
//                 query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
//             }
//             else if (body.userType == constants.ROLE.counselor) {
//                 query.role = { [Op.contains]: [constants.ROLE.counselor] }
//             }
//             else {
//                 query.role = { [Op.contains]: [constants.ROLE.user] }
//             }
//             query.email = body.email.trim();
//             query.isCompleted = true;
//             let userDetails = await userModel.findOne({ where: query });
//             if (!userDetails) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             let otp = appUtils.generateRandom(4);
//             let result = await userModel.update({ otp: otp, emailOtpExpiry: Date.now() + 150000 }, { where: query })
//             if (result) {
//                 const mailParams = <any>{};
//                 mailParams.to = body.email;
//                 mailParams.html = `Hi ${userDetails.name}
//              <br> OTP to reset your password is ${otp} <br>
//              <br> Please Note: For security purposes, th  is link expires in ${process.env.FORGOT_PASSWORD_LINK_EXPIRE_IN_MINUTES}.
//              `;
//                 mailParams.subject = "Reset Password Request";
//                 mailParams.name = "SOBER"
//                 await helperFunction.sendEmail(mailParams)
//             }
//         } catch (error) {
//             AppLogger.error("error in sending otp for forgot password", JSON.stringify(error));
//             throw new Error(error)
//         }

//     }
//     public async setNewPassword(params: any) {
//         try {
//             let query: any = {};
//             params.userType = Number(params.userType);
//             if (params.userType == constants.ROLE.contentCreater) {
//                 query.role = { [Op.contains]: [constants.ROLE.contentCreater] };
//             }
//             else if (params.userType == constants.ROLE.counselor) {
//                 query.role = { [Op.contains]: [constants.ROLE.counselor] }
//             }
//             else {
//                 query.role = { [Op.contains]: [constants.ROLE.user] };
//             }
//             query.email = params.email.trim();
//             query.isCompleted = true;
//             let userDetail;
//             let comparePassword = params.password === params.confirm_Password;
//             if (comparePassword) {
//                 userDetail = await userModel.findOne({ where: query })
//                 if (!userDetail) {
//                     throw new Error(msg.USERNOTFOUND)
//                 }
//                 if (userDetail.emailOtpExpiry) {
//                     if (Date.now() > Number(userDetail.emailOtpExpiry))
//                         throw new Error(msg.ERROR_OTP_EXPIRED);
//                     if (params.otp != userDetail.otp)
//                         throw new Error(msg.INVALID_OTP);
//                     if (userDetail.otp == params.otp) {
//                         const validPassword = await appUtils.comparePassword(params.password, userDetail.password);
//                         if (validPassword)
//                             throw new Error(msg.CURRENT_PASSWORD_ALREADY_USED);
//                         let passwordhash = await appUtils.bcryptPassword(params.password);
//                         let result = await userModel.update({ password: passwordhash, otp: null, emailOtpExpiry: null }, { where: query });
//                         return result
//                     }
//                 }
//                 else {
//                     throw new Error(msg.ERROR_OTP_EXPIRED);
//                 }
//             }
//             else {
//                 throw new Error(msg.SAME_PASSWORD);
//             }
//         }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }
//     public async addAddress(user: any, body: any) {
//         try {
//             body.userType = Number(user.role);
//             body.userId = user.uid
//             let userDetail = await userModel.findOne({
//                 where: {
//                     id: body.userId,
//                     isCompleted: true,
//                     role: { [Op.contains]: [body.userType] }
//                 }
//             });
//             if (!userDetail) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             let addAddressDetail = await addresssModel.findOne({ where: { userId: body.userId, userType: body.userType, address: body.address } })
//             if (!addAddressDetail) {
//                 body.point = {
//                     type: 'Point',
//                     coordinates: [body.latitude, body.longitude]
//                 };
//                 await addresssModel.update({ isDefault: false }, { where: { userId: body.userId, userType: body.userType } })

//                 return addresssModel.create(body);
//             }
//             else {
//                 addAddressDetail = JSON.parse(JSON.stringify(addAddressDetail));
//                 let updateObject = {
//                     point: {
//                         type: 'Point',
//                         coordinates: [body.latitude, body.longitude]
//                     },
//                     city: body.city,
//                     state: body.state,
//                     zipCode: body.zipCode,
//                     isDefault: true
//                 }
//                 await addresssModel.update({ isDefault: false }, { where: { userId: body.userId, userType: body.userType } })
//                 let addreessUpdate = await addresssModel.update(updateObject, { where: { id: addAddressDetail.id } });
//                 return addreessUpdate;
//             }
//         }
//         catch (err) {
//             AppLogger.error("error in set addresss", JSON.stringify(err));
//             throw new Error(err)
//         }
//     }
//     public async getAddress(user: any, body: any) {
//         try {
//             body.userType = Number(user.role);
//             body.userId = user.uid
//             let userDetail = await userModel.findOne({ where: { id: Number(body.userId), isCompleted: true } });
//             if (!userDetail) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             let addressDetail = await addresssModel.findAll(
//                 {
//                     where: {
//                         userId: Number(body.userId), userType: body.userType,
//                     },
//                     order: [['updatedAt', 'DESC']]
//                 })
//             return addressDetail;
//         }
//         catch (err) {
//             AppLogger.error("error in get addresss", JSON.stringify(err));
//             throw new Error(err)
//         }
//     }
//     public async clearAddress(user: any, body: any) {
//         try {
//             body.userType = Number(user.role);
//             body.userId = user.uid
//             let userDetail = await userModel.findOne({ where: { id: user.uid, isCompleted: true } })
//             if (!userDetail) {
//                 throw new Error(msg.USERNOTFOUND);
//             }
//             let clearAddressDetail = await addresssModel.destroy({ where: { userId: user.uid, userType: body.userType, isDefault: false } });

//             return clearAddressDetail;

//         }
//         catch (err) {
//             throw new Error(err)
//         }
//     }
//     public async profileSetup(user: any, param: any) {
//         let userInfo = await userModel.findOne({ where: { id: user.uid } })
//         if (!userInfo) {
//             throw new Error(msg.USERNOTFOUND)
//         }
//         if (param && typeof (param.addictionIds) == "string") {
//             param.addictionIds = param.addictionIds.split(",")
//         }
//         let update = {
//             ...param,
//             profileSetupStep: constants.PROFILE_SETUP.profileInfo
//         }
//         if ((userInfo.profileSetup == constants.PROFILE_SETUP.profileInfo || update.profileSetup == constants.PROFILE_SETUP.profileInfo) && param.profilePic) {
//             update.profilePic = param.profilePic
//         }

//         return userModel.update(update, { where: { id: user.uid }, returning: true, new: true })

//     }

//     public async home(user: any, param: any) {
//         if (user.role == constants.ROLE.counselor)
//             throw new Error(msg.UNAUTHORISED_ACCOUNT);
//         /****************************Variable declarations ***********************************/
//         param.type = Number(param.type);
//         let month = moment().month() + 1;
//         let today = moment().date();

//         /************ Finding records of users who have birthday today************** */
//         let [offset, limit] = appUtils.pagination(param.page, param.page_size);
//         if (param.type === 1) {
//             let rawCoustomerBirthdayQuery = `SELECT "users"."id", "name", "profilePic", 
//         (date_part('year', CURRENT_DATE::date) - date_part('year', "soberDate")) * 12 +
//         (date_part('month', CURRENT_DATE::date) - date_part('month',"soberDate")) as noOfMonths,
//         "soberDate" ,"support"."send_by_role"  FROM "users" AS "users"
//         LEFT OUTER JOIN "support" AS "support" ON "users"."id" = "support"."send_to" AND "support"."send_by" = ${user.uid}
//         WHERE ("users"."isCompleted" = true AND "users"."id" != ${user.uid} AND EXTRACT(Month from "soberDate")=(${month}) AND EXTRACT(Day from "soberDate")=(${today})) AND "support"."send_by_role" IS NOT NULL ORDER BY "users"."name" LIMIT ${limit} OFFSET ${offset}`;
//             let birthdays: any = await sequelize.query(rawCoustomerBirthdayQuery,
//                 { type: QueryTypes.SELECT });
//             return birthdays;
//         }
//         /**************************other Birthday List **************************/
//         if (param.type === 2) {
//             let rawCoustomerBirthdayQuery = `SELECT "users"."id", "name", "profilePic", 
//             (date_part('year', CURRENT_DATE::date) - date_part('year', "soberDate")) * 12 +
//             (date_part('month', CURRENT_DATE::date) - date_part('month',"soberDate")) as noOfMonths,
//             "soberDate" ,"support"."send_by_role"  FROM "users" AS "users"
//             LEFT OUTER JOIN "support" AS "support" ON "users"."id" = "support"."send_to" AND "support"."send_by" = ${user.uid}
//             WHERE ("users"."isCompleted" = true AND "users"."id" != ${user.uid} AND EXTRACT(Month from "soberDate")=(${month}) AND EXTRACT(Day from "soberDate")=(${today})) AND "support"."send_by_role" IS NULL ORDER BY "users"."name" LIMIT ${limit} OFFSET ${offset}`;
//             let birthdays: any = await sequelize.query(rawCoustomerBirthdayQuery,
//                 { type: QueryTypes.SELECT });
//             return birthdays
//         }
//     }

//     /**************** DELETE MY ACCOUNT API ******************** */
//     public async deleteMyAccount(params: any, user: any) {
//         try {
//             let userExist = await userModel.findOne({ where: { id: user.uid } });
//             if (!userExist) {
//                 throw new Error(msg.USERNOTFOUND)
//             }
//             return userModel.destroy({ where: { id: user.uid } });
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


//     public async changePassword(params: any, user: any) {
//         try {
//             let userExist = await userModel.findOne({ where: { id: user.uid } });
//             if (!userExist) {
//                 throw new Error(msg.USERNOTFOUND);
//             }
//             let compare = params.newPassword === params.confirmPassword;

//             if (compare) {
//                 let comparePassword = await appUtils.comparePassword(params.currentPassword, userExist.password);
//                 if (comparePassword) {
//                     if (params.newPassword !== params.currentPassword) {
//                         let passwordhash = await appUtils.bcryptPassword(params.newPassword);
//                         let updateData = <any>{};
//                         updateData.password = passwordhash;
//                         return userModel.update(updateData, { where: { id: user.uid } });
//                     } else {
//                         throw new Error(msg.NOT_SAME_PASSWORD)
//                     }
//                 } else {
//                     throw new Error(msg.CURRENT_PASSWORD_DOES_NOT_MATCH)
//                 }
//             }
//             else {
//                 throw new Error(msg.NOT_SAME_PASSWORD)
//             }
//         } catch (error) {
//             throw new Error(error)
//         }
//     }


// }