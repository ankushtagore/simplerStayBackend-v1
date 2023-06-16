// import { ReviewService } from '../services/maintenanceService';
// import * as constants from '../utils/constant';
// import * as appUtils from '../utils/appUtils';
// import { msg } from '../utils/message';

// const reviewService = new ReviewService;

// export class ReviewController {

//     public async addReview(req: any, res: any) {
//         try {
//             const responseFromService = await reviewService.addReview(req.body, req.user)
//             appUtils.successRes(res, responseFromService, msg.REVIEW_ADD);
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code);
//         }
//     }

//     public async reviewToggle(req: any, res: any) {
//         try {
//             const responseFromService = await reviewService.enableDisableReviewToggle(req.user, req.body);
//             if (req.body.reviewToggle)
//                 appUtils.successRes(res, responseFromService, msg.REVIEW_TOGGLE);
//             else
//                 appUtils.successRes(res, responseFromService, msg.REVIEW_TOGGLE_DISABLE);
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code);
//         }
//     }
    
//     public async deleteReview(req: any, res: any) {
//         try {
//             const responseFromService = await reviewService.deleteReview(req.user, req.body);
//                 appUtils.successRes(res, responseFromService, msg.REVIEW_DELETE);
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code);
//         }
//     }

//     public async myReview(req: any, res: any) {
//         try {
//             const responseFromService = await reviewService.myReview(req.user, req.query);
//             appUtils.successRes(res, responseFromService, msg.REVIEW_LIST);
//         } catch (error) {
//             appUtils.errorRes(res, error, constants.code.error_code);
//         }
//     }
// }
