// import { contentManagement } from "../models/propertyModel";
// import { hashtagsModel } from "../models/hashtags";
// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { msg } from "../utils/message";
// import { gifModel } from "../models/gifModel";
// import * as constants from "../utils/constant"
// import * as appUtils from "../utils/appUtils"
// import { title } from "process";

// export class ContentManagementService {

//     public async privacyPolicy(params: any) {
//         let query;
//         query = {
//             where: {
//                 contentType: "privacyPolicy",
//             }
//         }
//         let resp = await contentManagement.findOrCreate(query);
//         if (resp) {
//             resp = await contentManagement.update({ content: params.privacy_Policy }, { where: { id: resp[0].id }, returning: true })
//         }
//         return resp

//     }

//     public async aboutUs(params: any) {

//         let query;
//         query = {
//             where: {
//                 contentType: "aboutUs",

//             }
//         }
//         let resp = await contentManagement.findOrCreate(query);
//         if (resp) {
//             resp = await contentManagement.update({ content: params.about_Us }, { where: { id: resp[0].id }, returning: true })
//         }
//         return resp

//     }

//     public async termAndCondition(params: any) {

//         let query;
//         query = {
//             where: {
//                 contentType: "termAndCondition",
//             }
//         }

//         let resp = await contentManagement.findOrCreate(query);
//         if (resp) {
//             resp = await contentManagement.update({ content: params.term_Use }, { where: { id: resp[0].id }, returning: true })
//         }
//         return resp


//     }
//     public async soberDayQuote(params: any) {

//         let query;
//         query = {
//             where: {
//                 contentType: "soberDayQuote"
//             }
//         }

//         let resp = await contentManagement.findOrCreate(query);
//         if (resp) {
//             resp = await contentManagement.update({ content: params.sober_days_quote }, { where: { id: resp[0].id }, returning: true })
//         }
//         return resp


//     }

//     public async getPrivacyPolicy() {


//         const privacyPolicy = await contentManagement.findOne({ where: { contentType: "privacyPolicy" } })

//         return privacyPolicy

//     }

//     public async getAboutUs() {

//         const aboutUs = await contentManagement.findOne({ where: { contentType: "aboutUs" } })

//         return aboutUs

//     }

//     public async getTermAndCondition() {

//         const termsUse = await contentManagement.findOne({ where: { contentType: "termAndCondition" } })

//         return termsUse

//     }
//     public async getSoberDayQuote() {

//         const sober_days_quote = await contentManagement.findOne({ where: { contentType: "soberDayQuote" } })

//         return sober_days_quote

//     }

//     public async deleteContent(contentType: any) {
//         let query;
//         query = {
//             where: {
//                 contentType: contentType,
//             }
//         }
//         let resp = await contentManagement.findOrCreate(query);
//         if (resp) {
//             resp = await contentManagement.update({ content: null }, { where: { id: resp[0].id } })
//         }
//         return resp;
//     }

//     public async addTag(params: any) {

//         let bulkAdd = []
//         params.tag.map(i => {
//             let obj = {
//                 tag: i
//             }
//             bulkAdd.push(obj)
//         })
//         const tag = await hashtagsModel.bulkCreate(bulkAdd)
//         return tag

//     }
//     public async getAllTags(params: any) {

//         let condition = <any>{}

//         if (params.searchKey) {
//             condition.tag = { [Op.iLike]: '%' + params.searchKey + '%' }
//         }

//         const tag = await hashtagsModel.findAndCountAll({
//             where: condition,
//         })

//         return tag

//     }

//     public async deleteTag(params: any) {
//         const tagExists = await hashtagsModel.findOne({
//             where: { id: params.id }

//         })
//         if (!tagExists) {
//             throw new Error(msg.TAG_NOT_FOUND)
//         }
//         const tag = await hashtagsModel.destroy({ where: { id: params.id } })
//         return tag
//     }


//     /**************** ADMIN CAN CREATE SOBERCOUNT OR CELEBRATION ******************** */
//     public async soberCountOrCelebration(params: any, user: any) {
//         try {
//             if (params.type == constants.GIF_TYPE.soberCount) {
//                 params.title = null;
//                 params.gif = params.gif;
//                 params.gifDate = null;
//                 params.status = constants.GIF_STATUS.inActive
//             }
//             if (params.type == constants.GIF_TYPE.celebration) {
//                 params.title = params.title;
//                 params.gif = params.gif;
//                 params.gifDate = params.gifDate;
//                 params.status = constants.GIF_STATUS.active
//             }
//             let data = await gifModel.create(params);
//             return data;
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }


//     /**************** ADMIN CAN SEE SOBERCOUNT ******************** */
//     public async soberCountList(params: any, user: any) {
//         try {
//             let [offset, limit] = await appUtils.pagination(params.page, params.page_size);
//             let condition = <any>{
//                 status: { [Op.ne]: constants.GIF_STATUS.delete },
//                 type: constants.GIF_TYPE.soberCount
//             };
//             let soberCountList = await gifModel.findAndCountAll({
//                 where: condition,
//                 offset: offset,
//                 limit: limit,
//                 order: [['createdAt', 'DESC']]
//             })
//             return soberCountList
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }


//     /**************** ADMIN CAN SEE SOBERCOUNT ******************** */
//     public async celebrationList(params: any, user: any) {
//         try {
//             let [offset, limit] = await appUtils.pagination(params.page, params.page_size);
//             let condition = <any>{
//                 type: constants.GIF_TYPE.celebration,
//                 status: { [Op.ne]: constants.GIF_STATUS.delete },
//             };
//             if (params.searchKey1) {
//                 condition = {
//                     ...condition,
//                     title: { [Op.iLike]: '%' + params.searchKey1 + '%' }
//                 }
//             }
//             if (params.searchKey2) {
//                 condition = {
//                     ...condition,
//                     gifDate: params.searchKey2
//                 }
//             }
//             // if (params.status) {
//             //     condition = {
//             //         ...condition,
//             //         status: params.status == 0 ? constants.GIF_STATUS.inActive : params.status == 1 ? constants.GIF_STATUS.active : {
//             //             [Op.ne]: constants.GIF_STATUS.delete
//             //         }
//             //     }
//             // }
//             let celebrationList = await gifModel.findAndCountAll({
//                 where: condition,
//                 offset: offset,
//                 limit: limit,
//                 order: [['createdAt', 'DESC']]
//             });
//             return celebrationList;

//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }


//     /**************** ADMIN CAN DELETE SOBERCOUNT GIF ******************** */
//     public async deleteSoberCountGif(params: any, user: any) {
//         try {
//             let soberCountExist = await gifModel.findOne({
//                 where: {
//                     type: constants.GIF_TYPE.soberCount, id: params.id, status: { [Op.ne]: constants.GIF_STATUS.delete }
//                 }, raw: true
//             });
//             if (!soberCountExist) {
//                 throw new Error(msg.SOBER_COUNT_NOT_FOUND)
//             }
//             // let deleteGif = await gifModel.destroy({ where: { type: constants.GIF_TYPE.soberCount, id: params.id } });
//             let deleteGif = await gifModel.update({ status: constants.GIF_STATUS.delete }, { where: { type: constants.GIF_TYPE.soberCount, id: params.id } });
//             return deleteGif;
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }


//     /**************** ADMIN CAN SEE CELEBRATION GIF ******************** */
//     public async deleteCelebrationGif(params: any, user: any) {
//         try {
//             let celebrationExist = await gifModel.findOne({
//                 where: {
//                     type: constants.GIF_TYPE.celebration, id: params.id, status: { [Op.ne]: constants.GIF_STATUS.delete }
//                 }, raw: true
//             });
//             if (!celebrationExist) {
//                 throw new Error(msg.CELEBRATION_NOT_FOUND)
//             }
//             // let deleteGif = await gifModel.destroy({ where: { type: constants.GIF_TYPE.celebration, id: params.id } });
//             let deleteGif = await gifModel.update({ status: constants.GIF_STATUS.delete }, { where: { type: constants.GIF_TYPE.celebration, id: params.id } });
//             return deleteGif;
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }


//     /**************** ADMIN CAN UPDATE CELEBRATION GIF DATA ******************** */
//     public async updateCelebration(params: any, user: any) {
//         try {
//             let celebrationExist = await gifModel.findOne({ where: { type: constants.GIF_TYPE.celebration, id: params.id, status: { [Op.ne]: constants.GIF_STATUS.delete } }, raw: true });
//             if (!celebrationExist) {
//                 throw new Error(msg.CELEBRATION_NOT_FOUND)
//             }
//             celebrationExist = JSON.parse(JSON.stringify(celebrationExist));
//             let updateData = <any>{}
//             if (params.title)
//                 updateData.title = params.title;
//             if (params.gifDate)
//                 updateData.gifDate = params.gifDate
//             if (params.gif)
//                 updateData.gif = params.gif
//             let updateCelebration = await gifModel.update(updateData, { where: { type: constants.GIF_TYPE.celebration, id: params.id } })
//             return updateCelebration;
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }


//     /**************** ADMIN CAN View GIF data ******************** */
//     public async viewGif(params: any, user: any) {
//         try {
//             let viewGif = await gifModel.findOne({ where: { id: params.id, status: { [Op.ne]: constants.GIF_STATUS.delete } }, raw: true });
//             if (!viewGif) {
//                 throw new Error(msg.GIF_NOT_FOUND)
//             }
//             viewGif = JSON.parse(JSON.stringify(viewGif));
//             return viewGif;
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }


//     public async activeSoberCount(params: any, user: any) {
//         try {
//             let soberCount = await gifModel.findOne({ where: { id: params.id, type: constants.GIF_TYPE.soberCount, status: { [Op.ne]: constants.GIF_STATUS.delete } } })
//             if (!soberCount) {
//                 throw new Error(msg.SOBER_COUNT_NOT_FOUND)
//             }
//             if (soberCount && soberCount.status == constants.GIF_STATUS.active) {
//                 throw new Error(msg.SOBERCOUNT_ALREADY_ACTIVATED)
//             }
//             if (soberCount && soberCount.status == constants.GIF_STATUS.inActive) {
//                 await gifModel.update({ status: constants.GIF_STATUS.inActive }, { where: { type: constants.GIF_TYPE.soberCount, status: constants.GIF_STATUS.active } });
//                 return gifModel.update({ status: constants.GIF_STATUS.active }, { where: { id: params.id } });
//             }
//         } catch (error) {
//             throw new Error(error.message)
//         }
//     }



// }