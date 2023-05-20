import { BlockedUserService } from '../services/blockedUserService';
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { msg } from '../utils/message';

const blockedUserService = new BlockedUserService;

export class BlockedUserController {
    /** controller for block user
    * @param req :['role','blockedTo']
    * @param res
    */
    public async blockUsers(req: any, res: any) {
        try {
            const responseFromService = await blockedUserService.blockUsers(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.BLOCK_USER);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** controller for my  blocked user
    * @param req :['page','page_size']
    * @param res
    */
    public async myBoundary(req: any, res: any) {
        try {
            const responseFromService = await blockedUserService.myBoundary(req.query, req.user);
            appUtils.successRes(res, responseFromService, msg.BLOCK_USER);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    /** controller for unblock  user
    * @param req :['blockedTo']
    * @param res
    */
    public async unBlockUser(req: any, res: any) {
        try {
            const responseFromService = await blockedUserService.unblockUsers(req.body, req.user);
            appUtils.successRes(res, responseFromService, msg.UN_BLOCK_USER);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
}
