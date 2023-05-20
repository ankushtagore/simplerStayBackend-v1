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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateTokenByRole = exports.validateUserToken = exports.validateAdminToken = void 0;
const constants = __importStar(require("../utils/constant"));
const message_1 = require("../utils/message");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const admin_1 = require("../models/admin");
const user_1 = require("../models/user");
const validateAdminToken = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    let response = Object.assign({}, constants.defaultServerResponse);
    try {
        if (!req.headers.authorization) {
            throw new Error(message_1.msg.TOKEN_MISSING);
        }
        const token = req.headers.authorization;
        const decoded = jsonwebtoken_1.default.verify(token, process.env.SECRET_KEY);
        let payload = {
            uid: decoded.id,
            role: decoded.role
        };
        if (payload.role != constants.ROLE.admin) {
            response.status = 401;
            response.message = "unAuthorized Access";
            return res.status(response.status).send(response);
        }
        req.user = payload;
        let isUserExist = yield admin_1.adminModel.findOne(req.user);
        if (!isUserExist) {
            response.status = 401;
            response.message = "User has been deleted please contact admin";
            return res.status(response.status).send(response);
        }
        return next();
    }
    catch (error) {
        response.message = error.message;
        response.status = 401;
    }
    return res.status(response.status).send(response);
});
exports.validateAdminToken = validateAdminToken;
const validateUserToken = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    let response = Object.assign({}, constants.defaultServerResponse);
    try {
        if (!req.headers.authorization) {
            throw new Error(message_1.msg.TOKEN_MISSING);
        }
        const token = req.headers.authorization;
        const decoded = jsonwebtoken_1.default.verify(token, process.env.SECRET_KEY);
        let payload = {
            uid: decoded.id
        };
        req.user = payload;
        let isUserExist = yield user_1.userModel.findOne(req.user);
        if (!isUserExist) {
            response.status = 401;
            response.message = "User has been deleted please contact admin";
            return res.status(response.status).send(response);
        }
        return next();
    }
    catch (error) {
        response.message = error.message;
        response.status = 401;
    }
    return res.status(response.status).send(response);
});
exports.validateUserToken = validateUserToken;
const validateTokenByRole = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    let response = Object.assign({}, constants.defaultServerResponse);
    try {
        let user;
        if (!req.headers.authorization) {
            throw new Error(constants.MESSAGES.TOKEN_MISSING);
        }
        const token = req.headers.authorization;
        const decoded = jsonwebtoken_1.default.verify(token, process.env.SECRET_KEY);
        switch (decoded.role) {
            case 1:
                user = yield user_1.userModel.findByPk(decoded.id);
                break;
            case 2:
                user = yield user_1.userModel.findByPk(decoded.id);
                break;
            case 3:
                user = yield user_1.userModel.findByPk(decoded.id);
                break;
            case 4:
                user = yield admin_1.adminModel.findByPk(decoded.id);
        }
        if (user) {
            if (user.status == constants.STATUS.inActive) {
                response.status = 402;
                response.message = process.env.DEACTIVATE_ACCOUNT;
                return res.status(response.status).send(response);
            }
            else if (user.status == constants.STATUS.deleted) {
                response.status = 402;
                response.message = process.env.DELETE_ACCOUNT;
                return res.status(response.status).send(response);
            }
            let payload = {
                uid: decoded.id,
                role: decoded.role
            };
            req.user = payload;
            if (req.headers.timezone) {
                req.timezone = req.headers.timezone;
            }
            return next();
        }
        else {
            response.message = process.env.UNAUTHORISED_ACCOUNT;
            response.status = 401;
        }
    }
    catch (error) {
        response.message = error.message;
        response.status = 401;
    }
    return res.status(response.status).send(response);
});
exports.validateTokenByRole = validateTokenByRole;
//# sourceMappingURL=auth.js.map