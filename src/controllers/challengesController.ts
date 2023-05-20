
import { ChallengeServices } from '../services/challengeService';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { msg } from '../utils/message';
const { uploadFileAWS } = require('../utils/awsS3Upload');

const challengeServices = new ChallengeServices;

export class ChallengeController {

    /** API to Add Challenge by Admin
    * @param req :['title','category','description','content','thumbnail']
    * @param res
    */
    public async addChalenge(req: any, res: any) {
        try {
            const responseFromService = await challengeServices.addChallenge(req.body);
            appUtils.successRes(res, responseFromService, msg.ADD_CHALLENGE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** API to get list of Challenges  by Admin using pagination
    * @param req :['searchKey','category','page','pageSize']
    * @param res
    */
    public async listOfChalenge(req: any, res: any) {
        try {
            const responseFromService = await challengeServices.listOfChallenge(req.query);
            appUtils.successRes(res, responseFromService, msg.LIST_CHALLENGE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** API to get detail of particular challenges  by Admin
    * @param req :['id']
    * @param res
    */
    public async viewChalenge(req: any, res: any) {
        try {
            const responseFromService = await challengeServices.viewChallenge(req.query);
            appUtils.successRes(res, responseFromService, msg.DETAIL_CHALLENGE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** API to update data of particular challenges  by Admin
    * @param req :['id','title','category','description','content']
    * @param res
    */
    public async updateChalenge(req: any, res: any) {
        try {
            const responseFromService = await challengeServices.updateChallenge(req.body);
            appUtils.successRes(res, responseFromService, msg.UPDATE_CHALLENGE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** API to delete data of particular challenges  by Admin
    * @param req :['id']
    * @param res
    */
    public async deleteChalenge(req: any, res: any) {
        try {
            const responseFromService = await challengeServices.deleteChallenge(req.body);
            appUtils.successRes(res, responseFromService, msg.DELETE_CHALLENGE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** API to mark as complete of particular challenges  by Admin
    * @param req :['id']
    * @param res
    */
    public async markAsCompleteChalenge(req: any, res: any) {
        try {
            const responseFromService = await challengeServices.markAsCompleteChalenge(req.body);
            appUtils.successRes(res, responseFromService, msg.MARK_AS_COMPLETED_CHALLENGE);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** API to add comment of particular challenges  by Admin
    * @param req :['comment','addedByRole','challengeId']
    * @param res
    */
    public async addComment(req: any, res: any) {
        try {
            const responseFromService = await challengeServices.addComment(req.body,req.user);
            appUtils.successRes(res, responseFromService, msg.ADD_COMMENTS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** API to get all comments of particular challenges  by Admin
    * @param req :['challengeId']
    * @param res
    */
    public async listOfComments(req: any, res: any) {
        try {
            const responseFromService = await challengeServices.listOfComments(req.query);
            appUtils.successRes(res, responseFromService, msg.LIST_COMMENTS);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    
    /** File Upload For AnyWhere in api use
    * @param req :['profile']
    * @param res
    */
    async uploadFile(req, res) {
        try {
            if (req.file) {
                let baseUrl = process.env.AWS_S3_BASE;
                let result = await uploadFileAWS('profile', req.file, false);
                result.Location = `${baseUrl}${result.Location}`;
                appUtils.successRes(res, result, msg.FILE_UPLOAD);
            }
        } catch (err) {
            appUtils.errorRes(res, err, constants.code.error_code);
        }
    }
}