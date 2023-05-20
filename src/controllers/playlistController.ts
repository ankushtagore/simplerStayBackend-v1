
import * as constants from '../utils/constant';
import * as appUtils from '../utils/appUtils';
import { msg } from '../utils/message';
import { playlistService } from "../services/playlistService";


const PlaylistService = new playlistService;

export class playlistController {

    constructor() { }

    public async myPlaylist(req: any, res: any) {
        try {
            const responseFromService = await PlaylistService.myPlaylist(req.user);
            appUtils.successRes(res, responseFromService, msg.MY_PLAYLIST);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async addPlaylist(req: any, res: any) {
        try {
            const responseFromService = await PlaylistService.addPlayList(req.user,req.body);
            appUtils.successRes(res,responseFromService, msg.PLAY_LIST_ADDED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async addToPlaylist(req: any, res: any) {
        try {
            const responseFromService = await PlaylistService.addToPlayList(req.user,req.body);
            appUtils.successRes(res,responseFromService, msg.ADDED_TO_PLAYLIST);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async deletePlaylist(req: any, res: any) {
        try {
            const responseFromService = await PlaylistService.deletePlaylist(req.user,req.query);
            appUtils.successRes(res,responseFromService, msg.PLAYLIST_DELETED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async deleteFromPlaylist(req: any, res: any) {
        try {
            const responseFromService = await PlaylistService.deleteFromPlaylist(req.user,req.query);
            appUtils.successRes(res,responseFromService, msg.CONTENT_FROM_PLAYLIST_DELETED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }
    public async updatePlaylist(req: any, res: any) {
        try {
            const responseFromService = await PlaylistService.updatePlaylist(req.user,req.body);
            appUtils.successRes(res,responseFromService, msg.CONTENT_FROM_PLAYLIST_DELETED);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }

    public async playlistDetails(req: any, res: any) {
        try {
            const responseFromService = await PlaylistService.playlistDetails(req.user,req.query);
            appUtils.successRes(res, responseFromService, msg.MY_PLAYLIST);
        } catch (error) {
            appUtils.errorRes(res, error, constants.code.error_code);
        }
    }


}