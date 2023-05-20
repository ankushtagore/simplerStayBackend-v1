// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { challengeModel } from "../models/challengeModel";
// import { challengeCommentModel } from "../models/challengeCommentsModel";
// import { msg } from "../utils/message";
// import * as appUtils from '../utils/appUtils';
// import { AppLogger } from "../utils/app-logger";
// import * as  constants from "../utils/constant";
// import { QueryTypes } from "sequelize";
// import { sequelize } from "../connection";
// export class ChallengeServices {

//     public async addChallenge(body: any) {
//         try {
//             AppLogger.debug("Payload", JSON.stringify(body));
//             let newChallenge = await challengeModel.create(body);
//             return newChallenge;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }
//     public async listOfChallenge(req: any) {
//         try {
//             AppLogger.info('List of Chalenge Function', JSON.stringify(req));
//             let [offset, limit] = appUtils.pagination(req.page, req.pageSize);
//             let attribute = ["id", "title", "category", "description", "content", "contentType", "createdAt"];
//             let condition = <any>{ isDeleted: false };
//             if (req.category)
//                 condition.category = req.category;
//             if (req.searchKey) {
//                 condition = {
//                     ...condition,
//                     [Op.or]: [
//                         {
//                             title: { [Op.iLike]: '%' + req.searchKey + '%' },
//                         }
//                     ]
//                 }
//             }
//             let allChalllenges = await challengeModel.findAndCountAll({ where: condition, attributes: attribute, offset: offset, limit: limit, raw: true });
//             return allChalllenges;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }
//     public async viewChallenge(query: any) {
//         try {
//             let challenge = await challengeModel.findOne({ where: { id: Number(query.id) } });
//             if (!challenge)
//                 throw new Error(msg.INCORRECT_CHALLENGE);
//             else
//                 return challenge;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }
//     public async updateChallenge(body: any) {
//         try {
//             AppLogger.debug('Update Chalenge Function', JSON.stringify(body));
//             let { title, category, description, content, contentType } = body;
//             let existChallenge = await challengeModel.findOne({ where: { id: Number(body.id) } });
//             if (!existChallenge)
//                 throw new Error(msg.INCORRECT_CHALLENGE)
//             let upDateObj: any = {}
//             if (title)
//                 upDateObj.title = title
//             if (category)
//                 upDateObj.category = category
//             if (description)
//                 upDateObj.description = description
//             if (content)
//                 upDateObj.content = content;
//             if (contentType)
//                 upDateObj.contentType = contentType
//             await challengeModel.update(upDateObj, { where: { id: body.id } });
//             return {};
//         } catch (error) {
//             throw new Error(error);
//         }
//     }
//     public async deleteChallenge(body: any) {
//         try {
//             let existChallenge = await challengeModel.findOne({ where: { id: Number(body.id) } });
//             if (!existChallenge)
//                 throw new Error(msg.INCORRECT_CHALLENGE)
//             let upDateObj: any = { isDeleted: true }
//             let challenge = await challengeModel.update(upDateObj, { where: { id: body.id } });
//             return challenge;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }
//     public async markAsCompleteChalenge(body: any) {
//         try {
//             let existChallenge = await challengeModel.findOne({ where: { id: Number(body.id) } });
//             if (!existChallenge)
//                 throw new Error(msg.INCORRECT_CHALLENGE)
//             let upDateObj: any = { isCompleted: true }
//             let challenge = await challengeModel.update(upDateObj, { where: { id: body.id } });
//             return challenge;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }
//     public async addComment(body: any, user: any) {
//         try {
//             let existChallenge = await challengeModel.findOne({ where: { id: Number(body.challengeId) } });
//             if (!existChallenge)
//                 throw new Error(msg.INCORRECT_CHALLENGE)
//             body.addedBy = user.uid;
//             AppLogger.info('Add Comment Function in', { body, user });
//             let newChallenge = await challengeCommentModel.create(body);
//             return newChallenge;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }
//     public async listOfComments(req: any) {
//         try {
//             AppLogger.info('List of comments Function', req);
//             let existChallenge = await challengeModel.findOne({ where: { id: Number(req.challengeId) } });
//             if (!existChallenge)
//                 throw new Error(msg.INCORRECT_CHALLENGE);
//             let rawDataQuery = `
//                 SELECT "challengeComments"."id"
//                     ,"challengeComments"."comment"
//                     ,"challengeComments"."challengeId"
//                     ,"challengeComments"."addedByRole"
//                     ,"challengeComments"."createdAt"
//                     ,"user"."id" AS "user.id"
//                     ,"user"."name" AS "user.name"
//                     ,"user"."profilePic" AS "user.profilePic"
//                     ,"collaborator"."id" AS "collaborator.id"
//                     ,"collaborator"."name" AS "collaborator.name"
//                     ,"collaborator"."profilePic" AS "collaborator.profilePic"
//                     ,"admin"."id" AS "admin.id"
//                     ,"admin"."name" AS "admin.name"
//                     ,"admin"."profilePic" AS "admin.profilePic"
//                 FROM "challengeComments" AS "challengeComments"
//                 LEFT OUTER JOIN "users" AS "user" ON "challengeComments"."addedByRole" = ${constants.ROLE.user}
//                     AND "challengeComments"."addedBy" = "user"."id"
//                 LEFT OUTER JOIN "collaborator" AS "collaborator" ON (
//                         "challengeComments"."addedByRole" = ${constants.ROLE.contentCreater}
//                         OR "challengeComments"."addedByRole" = ${constants.ROLE.counselor}
//                         )
//                     AND "challengeComments"."addedBy" = "collaborator"."id"
//                 LEFT OUTER JOIN "admins" AS "admin" ON "challengeComments"."addedByRole" = ${constants.ROLE.admin}
//                     AND "challengeComments"."addedBy" = "admin"."id"
//                 WHERE "challengeComments"."isDeleted" = false
//                     AND "challengeComments"."challengeId" = ${req.challengeId}`
//             let allComments: any = await sequelize.query(rawDataQuery,
//                 { type: QueryTypes.SELECT });
//             allComments = {
//                 count: allComments.length,
//                 rows: allComments
//             }

//             /****************************converting for Final  response  *****************/
//             let finalData: any = {
//                 count: allComments.count,
//                 rows: []
//             };
//             for (const iterator of allComments.rows) {
//                 let dataObject: any = {};
//                 dataObject.id = iterator.id;
//                 dataObject.comment = iterator.comment;
//                 dataObject.challengeId = iterator.challengeId;
//                 dataObject.addedByRole = iterator.addedByRole;
//                 dataObject.createdAt = iterator.createdAt;
//                 if (iterator.addedByRole == constants.ROLE.user) {
//                     dataObject.name = iterator["user.name"];
//                     dataObject.profilePic = iterator["user.profilePic"]
//                 }
//                 if (iterator.addedByRole == constants.ROLE.contentCreater || iterator.addedByRole == constants.ROLE.counselor) {
//                     dataObject.name = iterator["collaborator.name"];
//                     dataObject.profilePic = iterator["collaborator.profilePic"]
//                 }
//                 if (iterator.addedByRole == constants.ROLE.admin) {
//                     dataObject.name = iterator["admin.name"];
//                     dataObject.profilePic = iterator["admin.profilePic"];
//                 }
//                 finalData.rows.push(dataObject);    
//             }
//             return finalData;
//         } catch (error) {
//             throw new Error(error);
//         }
//     }
// }
