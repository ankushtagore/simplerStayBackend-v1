"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewService = void 0;
const constants = __importStar(require("../utils/constant"));
const reviewModel_1 = require("../models/reviewModel");
const user_1 = require("../models/user");
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const app_logger_1 = require("../utils/app-logger");
const moment = require('moment');
const message_1 = require("../utils/message");
const appUtils = __importStar(require("../utils/appUtils"));
class ReviewService {
    addReview(body, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info('Add Review Service', { body, user });
                let userDetail = yield user_1.userModel.findOne({
                    where: {
                        id: body.consellorId,
                        isCompleted: true,
                        stepStatus: constants.STEP_STATUS.completed,
                        role: { [Op.contains]: [constants.ROLE.counselor] }
                    }
                });
                if (!userDetail) {
                    throw new Error(message_1.msg.INVALID_CONSELLOR);
                }
                userDetail = JSON.parse(JSON.stringify(userDetail));
                if (!userDetail.reviewToggle) {
                    throw new Error(message_1.msg.REVIEWBLOCKED);
                }
                body.userId = user.uid;
                let newReview = yield reviewModel_1.reviewModel.create(body);
                return newReview;
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in add review", JSON.stringify(err));
                throw new Error(err.message);
            }
        });
    }
    enableDisableReviewToggle(user, param) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let updateData = {
                    "reviewToggle": param.reviewToggle
                };
                app_logger_1.AppLogger.info("conselor enable/disable review toggle", JSON.stringify({ user, param }));
                yield user_1.userModel.update(updateData, { where: { id: user.uid } });
                return;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    /*********************Delete Reviw *****************************/
    deleteReview(user, param) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let existReview = yield reviewModel_1.reviewModel.findOne({ where: { id: param.id } });
                if (!existReview)
                    throw new Error(message_1.msg.REVIEW_INVALID);
                app_logger_1.AppLogger.info("conselor delete review", JSON.stringify({ user, param }));
                yield reviewModel_1.reviewModel.destroy({ where: { id: param.id } });
                return;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
    /*********************my Reviw *****************************/
    myReview(user, param) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let condition = {};
                if (param.id) {
                    condition.consellorId = Number(param.id);
                }
                else if (user.role == constants.ROLE.counselor)
                    condition.consellorId = Number(user.uid);
                let [offset, limit] = appUtils.pagination(param.page, param.page_size);
                reviewModel_1.reviewModel.hasOne(user_1.userModel, { foreignKey: 'id', sourceKey: 'userId' });
                let myReview = yield reviewModel_1.reviewModel.findAndCountAll({
                    where: condition,
                    include: [
                        {
                            model: user_1.userModel,
                            require: false
                        }
                    ],
                    limit: limit,
                    offset: offset,
                    order: [["createdAt", "DESC"]]
                });
                return myReview;
            }
            catch (err) {
                throw new Error(err.message);
            }
        });
    }
}
exports.ReviewService = ReviewService;
//# sourceMappingURL=reviewService.js.map