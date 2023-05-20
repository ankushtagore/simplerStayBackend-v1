// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import * as constants from "../utils/constant";
// import * as appUtils from "../utils/appUtils";
// import { castModel } from "../models/tenantModel";
// import { msg } from "../utils/message";
// export class castServices {

//     // cast listing

//     public async castList(params: any, user: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let condition = <any>{}
//             condition = {
//                 status: [constants.CAST_STATUS.active, constants.CAST_STATUS.inActive],
//                 verified: true
//             }
//             if (params.status == 0) {
//                 condition.status = constants.CAST_STATUS.inActive
//                 condition.verified = true
//             } else if (params.status == 1) {
//                 condition.status = constants.CAST_STATUS.active
//                 condition.verified = true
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
//             let list = await castModel.findAndCountAll({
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

//     // cast listing for verification request

//     public async requestCastList(params: any, user: any) {
//         try {
//             let [offset, limit] = appUtils.pagination(params.page, params.page_size);
//             let condition = <any>{}
//             condition = {
//                 [Op.and]: [
//                     { verified: false },
//                     { status: { [Op.ne]: constants.CAST_STATUS.decline } }

//                 ]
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
//             let list = await castModel.findAndCountAll({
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
//     // add new cast
//     public async addCast(params: any) {
//         let castExist = await castModel.findOne({ where: { email: params.email } })
//         if (castExist) {
//             throw new Error(msg.EMAIL_ID_EXISTS)
//         }
//         return castModel.create(params)
//     }
//     // delete cast
//     public async deleteCast(params: any) {
//         let castExist = await castModel.findOne({ where: { id: params.id } })
//         if (!castExist) {
//             throw new Error(msg.CAST_NOT_FOUND)
//         }
//         return castModel.destroy({ where: { id: params.id } })

//     }
//     // cast status update
//     public async updateStatus(params: any) {
//         let castExist = await castModel.findOne({ where: { id: params.castId } })
//         if (!castExist) {
//             throw new Error(msg.CAST_NOT_FOUND)
//         }
//         if (params.status != 0 && params.status != 1) {
//             throw new Error(msg.STATUS_NOT_FOUND)
//         }
//         let condition = <any>{ where: { id: params.castId } },
//             updateData = <any>{};
//         updateData.status = params.status;
//         let data = await castModel.update(updateData, condition);
//         return data
//     }
//     // verification update
//     public async updateVerification(params: any) {
//         let castExist = await castModel.findOne({ where: { id: params.castId } })
//         if (!castExist) {
//             throw new Error(msg.CAST_NOT_FOUND)
//         }
//         let condition = <any>{ where: { id: params.castId } },
//             updateData = <any>{};
//         if (params.verified != (true || 'true')) {
//             updateData.status = constants.CAST_STATUS.decline
//         }
//         updateData.verified = params.verified;
//         let data = await castModel.update(updateData, condition);
//         return data
//     }
// }
