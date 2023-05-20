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
exports.castServices = void 0;
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const constants = __importStar(require("../utils/constant"));
const appUtils = __importStar(require("../utils/appUtils"));
const cast_1 = require("../models/cast");
const message_1 = require("../utils/message");
class castServices {
    // cast listing
    castList(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let condition = {};
                condition = {
                    status: [constants.CAST_STATUS.active, constants.CAST_STATUS.inActive],
                    verified: true
                };
                if (params.status == 0) {
                    condition.status = constants.CAST_STATUS.inActive;
                    condition.verified = true;
                }
                else if (params.status == 1) {
                    condition.status = constants.CAST_STATUS.active;
                    condition.verified = true;
                }
                if (params.search_key) {
                    condition = Object.assign(Object.assign({}, condition), { [Op.or]: [
                            {
                                name: { [Op.iLike]: params.search_key + '%' },
                            }
                        ] });
                }
                let list = yield cast_1.castModel.findAndCountAll({
                    where: condition,
                    order: [['createdAt', 'DESC']],
                    limit: limit,
                    offset: offset
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    // cast listing for verification request
    requestCastList(params, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let [offset, limit] = appUtils.pagination(params.page, params.page_size);
                let condition = {};
                condition = {
                    [Op.and]: [
                        { verified: false },
                        { status: { [Op.ne]: constants.CAST_STATUS.decline } }
                    ]
                };
                if (params.search_key) {
                    condition = Object.assign(Object.assign({}, condition), { [Op.or]: [
                            {
                                name: { [Op.iLike]: params.search_key + '%' },
                            }
                        ] });
                }
                let list = yield cast_1.castModel.findAndCountAll({
                    where: condition,
                    order: [['createdAt', 'DESC']],
                    limit: limit,
                    offset: offset
                });
                return list;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    // add new cast
    addCast(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let castExist = yield cast_1.castModel.findOne({ where: { email: params.email } });
            if (castExist) {
                throw new Error(message_1.msg.EMAIL_ID_EXISTS);
            }
            return cast_1.castModel.create(params);
        });
    }
    // delete cast
    deleteCast(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let castExist = yield cast_1.castModel.findOne({ where: { id: params.id } });
            if (!castExist) {
                throw new Error(message_1.msg.CAST_NOT_FOUND);
            }
            return cast_1.castModel.destroy({ where: { id: params.id } });
        });
    }
    // cast status update
    updateStatus(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let castExist = yield cast_1.castModel.findOne({ where: { id: params.castId } });
            if (!castExist) {
                throw new Error(message_1.msg.CAST_NOT_FOUND);
            }
            if (params.status != 0 && params.status != 1) {
                throw new Error(message_1.msg.STATUS_NOT_FOUND);
            }
            let condition = { where: { id: params.castId } }, updateData = {};
            updateData.status = params.status;
            let data = yield cast_1.castModel.update(updateData, condition);
            return data;
        });
    }
    // verification update
    updateVerification(params) {
        return __awaiter(this, void 0, void 0, function* () {
            let castExist = yield cast_1.castModel.findOne({ where: { id: params.castId } });
            if (!castExist) {
                throw new Error(message_1.msg.CAST_NOT_FOUND);
            }
            let condition = { where: { id: params.castId } }, updateData = {};
            if (params.verified != (true || 'true')) {
                updateData.status = constants.CAST_STATUS.decline;
            }
            updateData.verified = params.verified;
            let data = yield cast_1.castModel.update(updateData, condition);
            return data;
        });
    }
}
exports.castServices = castServices;
//# sourceMappingURL=castService.js.map