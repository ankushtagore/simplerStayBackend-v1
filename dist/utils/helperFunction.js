"use strict";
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
exports.sendPushNotification = exports.sendMailNotification = exports.sendEmail = exports.httpRequestHandler = exports.generateForgotPasswordToken = exports.generateAuthToken = void 0;
const jwt = require('jsonwebtoken');
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SEND_GRID_API_KEY);
const axios = require('axios');
const fcm_push_1 = __importDefault(require("fcm-push"));
const app_logger_1 = require("./app-logger");
const fcm = new fcm_push_1.default(process.env.DefaultFcmServerKey);
const generateAuthToken = (user, userRole, time) => {
    let obj;
    if (time)
        obj = {
            expiresIn: time
        };
    return new Promise((resolve, reject) => {
        let token = jwt.sign({
            id: user.id,
            role: userRole
            // moduleWisePermissions:user.moduleWisePermissions
        }, process.env.SECRET_KEY, obj).toString();
        resolve(token);
    }).catch((err) => {
        app_logger_1.AppLogger.error("error in generating token", err);
    });
};
exports.generateAuthToken = generateAuthToken;
const generateForgotPasswordToken = (user, time) => {
    let obj;
    if (time)
        obj = {
            expiresIn: time
        };
    return new Promise((resolve, reject) => {
        let token = jwt.sign({
            id: user.id,
        }, process.env.FORGOT_PASSWORD_SECRET_KEY, obj).toString();
        resolve(token);
    }).catch((err) => {
        app_logger_1.AppLogger.error("error in generating token", err);
    });
};
exports.generateForgotPasswordToken = generateForgotPasswordToken;
const httpRequestHandler = (url, method = 'GET', data = null) => __awaiter(void 0, void 0, void 0, function* () {
    return new Promise((resolve, reject) => {
        let request = {
            method,
            url
        };
        if (method != 'GET') {
            request = Object.assign(Object.assign({}, request), { data });
        }
        axios(request)
            .then(response => {
            resolve(response.data);
        }).catch(err => {
            reject(err.response.data.message);
        });
    });
});
exports.httpRequestHandler = httpRequestHandler;
const sendEmail = (params) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        let msg = {
            to: params.to,
            from: {
                email: process.env.SENDGRID_FROM_EMAIL,
                name: params.name || 'SOBER'
            },
            subject: params.subject,
            html: params.html,
        };
        if (params.attachments) {
            msg = {
                to: params.to,
                from: {
                    email: process.env.SENDGRID_FROM_EMAIL,
                    name: 'SOBER'
                },
                subject: params.subject,
                html: params.html,
                attachments: params.attachments,
            };
        }
        yield sgMail.send(msg);
    }
    catch (error) {
        if (error.response) {
            throw new Error(error.response.body.errors[0].message);
        }
        throw new Error(error);
    }
});
exports.sendEmail = sendEmail;
const sendMailNotification = (params, attribute) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = {};
        user.to = params.map(data => {
            return data.email;
        });
        user.html = attribute.html;
        user.text = attribute.text;
        user.subject = attribute.subject;
        user.name = attribute.name;
        yield (0, exports.sendEmail)(user);
    }
    catch (error) {
        throw new Error(error);
    }
});
exports.sendMailNotification = sendMailNotification;
/**function for push notification */
const sendPushNotification = (response) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        let message = {};
        message.notification = {
            title: response.title,
            body: response.body,
            image: process.env.NotificationIcon,
            data: Object.assign(Object.assign({}, response.data), { title: response.title, body: response.body }),
            content_available: true,
            priority: "high",
            sound: "default",
        };
        message.data = Object.assign(Object.assign({}, response.data), { title: response.title, body: response.body });
        message.registration_ids = response.to;
        let result = yield fcm.send(message);
        return result;
    }
    catch (err) {
        return err;
    }
});
exports.sendPushNotification = sendPushNotification;
//# sourceMappingURL=helperFunction.js.map