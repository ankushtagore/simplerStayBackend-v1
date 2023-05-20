// import { timelinePostModel } from "../models/timeLinePostModel";
// import * as appUtils from "../utils/appUtils";
// import * as  constants from "../utils/constant";
// import { msg } from "../utils/message";
// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { userModel } from "../models/user";
// export class BirthdayManagementService {

//     public async wishBirthday(body: any, user: any) {
//         try {
//             body.idPostBy = user.uid;
//             /*********************Logic for putting role of wished by******************** */
//             let existUser = await userModel.findOne({
//                 where:
//                     { id: user.uid },
//                 attributes: ['role'],
//                 raw: true
//             });
//             if (!existUser) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             existUser = JSON.parse(JSON.stringify(existUser));
//             if (existUser.role.includes(constants.ROLE.user))
//                 body.rolePostBy = [constants.ROLE.user];
//             else
//                 body.rolePostBy = [constants.ROLE.contentCreater];

//             /*********************Logic for putting role of wished To******************** */
//             existUser = await userModel.findOne({
//                 where:
//                     { id: body.idPostedTo },
//                 attributes: ['role'],
//                 raw: true
//             });
//             if (!existUser) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             existUser = JSON.parse(JSON.stringify(existUser));
//             if (existUser.role.includes(constants.ROLE.user))
//                 body.rolePostedTo = [constants.ROLE.user];
//             else
//                 body.rolePostedTo = [constants.ROLE.contentCreater];

//             let data = await timelinePostModel.create(body);
//             return data;
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }
//     public async deleteBirthday(body: any, user: any) {
//         try {
//             let query = { id: user.uid }
//             query[Op.or] = [
//                 {
//                     role: { [Op.contains]: [constants.ROLE.user] }
//                 },
//                 {
//                     role: { [Op.contains]: [constants.ROLE.contentCreater] }
//                 }
//             ]
//             let existUser = await userModel.findOne({
//                 where: query,
//                 attributes: ['role'],
//                 raw: true
//             });
//             if (!existUser) {
//                 throw new Error(msg.USER_NOT_FOUND)
//             }
//             let existPost = await timelinePostModel.findOne({ where: { id: body.id } });
//             if (!existPost)
//                 throw new Error(msg.BIRTHDAY_ID);
//             existPost = JSON.parse(JSON.stringify(existPost));
//             if (existPost.idPostedTo !== user.uid)
//                 throw new Error(msg.BIRTHDAY_DELETE_PERMISSION)
//             let data = await timelinePostModel.destroy({ where: { id: body.id } });
//             return data;
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }
//     public async timelineBirthday(body: any, user: any) {
//         try {
//             if (user.role == constants.ROLE.counselor)
//                 throw new Error(msg.UNAUTHORISED_ACCOUNT);
//             let query = { id: user.uid }
//             if (body.id) {
//                 query.id = body.id;
//                 let existUser = await userModel.findOne({
//                     where: query,
//                     attributes: ['role'],
//                     raw: true
//                 });
//                 if (!existUser) {
//                     throw new Error(msg.INVALID_BLOCK_USER_ID)
//                 }
//             }
//             let [offset, limit] = appUtils.pagination(body.page, body.page_size);
//             timelinePostModel.hasOne(userModel, { foreignKey: 'id', sourceKey: 'idPostBy' });
//             let existPost = await timelinePostModel.findAndCountAll({
//                 where: { idPostedTo: query.id },
//                 include: [
//                     {
//                         model: userModel,
//                         attributes: ['name', 'userName', 'profilePic'],
//                         require: false
//                     }
//                 ],
//                 limit: limit,
//                 offset: offset,
//                 order: [["createdAt", "DESC"]]
//             });
//             return existPost
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }
// }