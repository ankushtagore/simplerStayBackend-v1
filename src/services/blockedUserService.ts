// import { blockedUserModel } from "../models/blockedUserModel";
// import { userModel } from '../models/user';
// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { sequelize } from "../connection";
// import { AppLogger } from "../utils/app-logger";
// import { msg } from "../utils/message";
// import * as appUtils from '../utils/appUtils';
// import { supportModel } from "../models/support";
// export class BlockedUserService {

//     public async blockUsers(body: any, user: any) {
//         try {
//             AppLogger.info('block user Service', { body, user });
//             let insertObj = {
//                 blockedTo: body.blockedTo,
//                 blockeddBy: user.uid,
//                 blockedByRole: user.role,
//                 blockToRole: []
//             }
//             let blockToUserDetail = await userModel.findOne({
//                 where: {
//                     id: body.blockedTo
//                 }
//             });
//             if (!blockToUserDetail)
//                 throw new Error(msg.INVALID_BLOCK_USER_ID);
//             blockToUserDetail = JSON.parse(JSON.stringify(blockToUserDetail));
//             insertObj.blockToRole = blockToUserDetail.role;
//             if (user.uid == body.blockedTo)
//                 throw new Error(msg.BLOCK_USER_SELF);
//             let alreadyBlocked = await blockedUserModel.findOne({
//                 where:
//                 {
//                     blockedTo: body.blockedTo,
//                     blockeddBy: user.uid
//                 }
//             });
//             if (alreadyBlocked)
//                 throw new Error(msg.ALREADY_BLOCK_USER);
//             let supportToDetail = await supportModel.findOne({ where: { send_by: user.uid, send_by_role: user.role, send_to: body.blockedTo } });
//             let supportByDetail = await supportModel.findOne({ where: { send_by: body.blockedTo, send_to: user.uid, send_to_role: user.role } });
//             if (supportToDetail) {
//                 await supportModel.destroy({ where: { send_by: user.uid, send_by_role: user.role, send_to: body.blockedTo } });
//                 await Promise.all([
//                     sequelize.query(`UPDATE counts SET following = following - 1 WHERE user_id =${user.uid}  AND role = ${user.role} AND following > 0`),
//                     sequelize.query(`UPDATE counts SET followers = followers - 1 WHERE user_id =${body.blockedTo} AND followers > 0`)
//                 ])
//             }
//             if (supportByDetail) {
//                 await supportModel.destroy({ where: { send_by: body.blockedTo, send_to: user.uid, send_to_role: user.role } });
//                 await Promise.all([
//                     sequelize.query(`UPDATE counts SET following = following - 1 WHERE user_id =${body.blockedTo}  AND following > 0`),
//                     sequelize.query(`UPDATE counts SET followers = followers - 1 WHERE user_id =${user.uid}  AND role = ${user.role}  AND followers > 0`)
//                 ])
//             }
//             let addBlockUser = await blockedUserModel.create(insertObj);
//             return addBlockUser;
//         }
//         catch (err) {
//             AppLogger.error("error in block user", JSON.stringify(err));
//             throw new Error(err.message);
//         }
//     }
//     public async myBoundary(params: any, user: any) {
//         try {
//             AppLogger.info('my block user List Service', { params, user });
//             let cond: any = {};
//             cond.blockeddBy = user.uid;
//             blockedUserModel.hasOne(userModel, { foreignKey: 'id', sourceKey: 'blockedTo' });
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let resp = await blockedUserModel.findAndCountAll({
//                 where: cond,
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
//             })
//             return resp;
//         }
//         catch (err) {
//             AppLogger.error("error in block user", JSON.stringify(err));
//             throw new Error(err.message);
//         }
//     }
//     public async unblockUsers(body: any, user: any) {
//         try {
//             AppLogger.info('block user Service', { body, user });
//             let cond = {
//                 blockedTo: body.blockedTo,
//                 blockeddBy: user.uid,
//                 blockedByRole: user.role,
//             }
//             let blockToUserDetail = await userModel.findOne({
//                 where: {
//                     id: body.blockedTo
//                 }
//             });
//             if (!blockToUserDetail)
//                 throw new Error(msg.INVALID_BLOCK_USER_ID);
//             if (user.uid == body.blockedTo)
//                 throw new Error(msg.UN_BLOCK_USER_SELF);
//             let alreadyBlocked = await blockedUserModel.findOne({
//                 where:
//                 {
//                     blockedTo: body.blockedTo,
//                     blockeddBy: user.uid
//                 }
//             });
//             if (!alreadyBlocked)
//                 throw new Error(msg.ALREADY_UN_BLOCK_USER);
//             let addBlockUser = await blockedUserModel.destroy({ where: cond });
//             return addBlockUser;
//         }
//         catch (err) {
//             AppLogger.error("error in block user", JSON.stringify(err));
//             throw new Error(err.message);
//         }
//     }
// }