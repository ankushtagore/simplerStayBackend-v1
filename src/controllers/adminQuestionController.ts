
// import { AdminQuestionSevice } from '../services/ownerServices';
// import * as constants from '../utils/constant';
// import * as appUtils from '../utils/appUtils';
// import { msg } from '../utils/message';


// const adminsurveyServices = new AdminQuestionSevice;

// export class AdminQuestionController {


//     public async addQuestion(req: any, res: any) {
//         try {
//             const responseFromService = await adminsurveyServices.addQuestion(req.body)
//             appUtils.successRes(res, responseFromService, msg.QUESTION_ADDED)
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code)
//         }
//     }

//     public async questionList(req: any, res: any) {

//         try {
//             const responseFromService = await adminsurveyServices.newQuestionList(req.query);
//             appUtils.successRes(res, responseFromService, msg.QUESTION_FETCHED)
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code)
//         }
//     }
//     public async deleteQuestion(req: any, res: any) {
//         try {
//             const responseFromService = await adminsurveyServices.deleteQuestion(req.query)
//             appUtils.successRes(res, responseFromService, msg.QUESTION_DELETED)
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code)
//         }
//     }

//     public async mapTagsWithQuestion(req: any, res: any) {
//         try {
//             const responseFromService = await adminsurveyServices.mapTagWithQuestion(req.body)
//             appUtils.successRes(res, responseFromService, msg.TAGS_MAPPED)
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code)
//         }
//     }

//     public async getQuestion(req: any, res: any) {
//         try {
//             const responseFromService = await adminsurveyServices.getQuestion(req.query)
//             appUtils.successRes(res, responseFromService, msg.QUESTION_FETCHED)
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code)
//         }
//     }

   
   

// }