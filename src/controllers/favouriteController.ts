
import { favouriteService } from '../services/favouriteService'; 
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { msg } from '../utils/message';


const FavouriteService = new favouriteService;

export class favouriteController {

    constructor() { }

    public async myList(req: any, res: any) {
        try {
            const responseFromService = await FavouriteService.myList(req.user,req.query);
            appUtils.successRes(res, responseFromService, msg.MY_FAVOURITE_LIST);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async addFavourite(req: any, res: any) {
        try {
            const responseFromService = await FavouriteService.addFavourite(req.user,req.query);
            appUtils.successRes(res,{}, msg.FAVOURITE_ADDED_UPDATED(responseFromService));
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async deleteFavourite(req: any, res: any) {
        try {
            const responseFromService = await FavouriteService.deleteFavourite(req.user,req.query);
            appUtils.successRes(res,{}, msg.FAVOURITE_ADDED_UPDATED(responseFromService));
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


}