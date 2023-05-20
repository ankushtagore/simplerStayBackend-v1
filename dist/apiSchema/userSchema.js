"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePassword = exports.notificationText = exports.birthdays = exports.clearAddress = exports.getAddress = exports.SetAndUpdateAddress = exports.setupProfile = exports.SetNewPassword = exports.SendforgotPasswordOTP = exports.signIn = exports.verifyOtp = exports.verifyEmail = exports.resendOtp = exports.signUp = exports.viewProfile = exports.deleteUser = exports.activateOrDeActivate = void 0;
const joi_1 = __importDefault(require("joi"));
exports.activateOrDeActivate = joi_1.default.object({
    status: joi_1.default.number().valid(0, 1).required(),
    id: joi_1.default.number().required()
});
exports.deleteUser = joi_1.default.object({
    id: joi_1.default.number().required()
});
exports.viewProfile = joi_1.default.object({
    userId: joi_1.default.number().required()
});
exports.signUp = joi_1.default.object({
    name: joi_1.default.string().optional().allow(null).allow(""),
    email: joi_1.default.string().trim().max(45).email().required(),
    userName: joi_1.default.string().required(),
    phoneNumber: joi_1.default.string().optional().allow(null).allow(""),
    password: joi_1.default.string().required(),
    anonymusUser: joi_1.default.boolean().optional().allow(null),
    userType: joi_1.default.number().optional().allow(null).allow("")
});
exports.resendOtp = joi_1.default.object({
    email: joi_1.default.string().trim().max(45).email().required(),
    userType: joi_1.default.number().optional().allow(null).allow("")
});
exports.verifyEmail = joi_1.default.object({
    otp: joi_1.default.number().required(),
    email: joi_1.default.string().trim().max(45).email().required(),
    userType: joi_1.default.number().optional().allow(null).allow("")
});
exports.verifyOtp = joi_1.default.object({
    otp: joi_1.default.number().required(),
    email: joi_1.default.string().trim().max(45).email().required(),
    userType: joi_1.default.number().optional().allow(null).allow("")
});
exports.signIn = joi_1.default.object({
    email: joi_1.default.string().trim().max(45).required(),
    password: joi_1.default.string().required(),
    userType: joi_1.default.number().optional().allow(null).allow("")
});
exports.SendforgotPasswordOTP = joi_1.default.object({
    email: joi_1.default.string().trim().max(45).email().required(),
    userType: joi_1.default.number().optional().allow(null).allow("")
});
exports.SetNewPassword = joi_1.default.object({
    otp: joi_1.default.number().required(),
    password: joi_1.default.string().required(),
    confirm_Password: joi_1.default.string().required(),
    email: joi_1.default.string().trim().max(45).email().required(),
    userType: joi_1.default.number().optional().allow(null).allow("")
});
exports.setupProfile = joi_1.default.object({
    dateOfBirth: joi_1.default.date().required(),
    soberDate: joi_1.default.date().required(),
    gender: joi_1.default.number().required(),
    addictionIds: joi_1.default.required(),
    amountSpentOnAddictions: joi_1.default.number().required(),
    addictionStory: joi_1.default.string().optional(),
    profilePic: joi_1.default.string().optional()
});
exports.SetAndUpdateAddress = joi_1.default.object({
    latitude: joi_1.default.number().precision(11).required(),
    longitude: joi_1.default.number().precision(11).required(),
    address: joi_1.default.string().required(),
    city: joi_1.default.string().required(),
    state: joi_1.default.string().optional().allow(null).allow(""),
    zipCode: joi_1.default.string().optional().allow(null).allow("")
});
exports.getAddress = joi_1.default.object({});
exports.clearAddress = joi_1.default.object({});
exports.birthdays = joi_1.default.object({
    type: joi_1.default.string().valid('1', '2').required(),
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional(),
});
exports.notificationText = joi_1.default.object({
    role: joi_1.default.number().valid(1, 2, 3).optional(),
    notificationTitle: joi_1.default.string().required().messages({
        "string.empty": "notification Title is not allowed to be empty"
    }),
    notificationBody: joi_1.default.string().required().messages({
        "string.empty": "notification Body is not allowed to be empty"
    }),
    notificationType: joi_1.default.number().valid(1, 2).required(),
});
exports.changePassword = joi_1.default.object({
    confirmPassword: joi_1.default.string()
        .min(8)
        .max(15)
        .regex(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})"))
        .required()
        .messages({
        "string.pattern.base": "Password should consist of alphabetic characters and special characters"
    }),
    currentPassword: joi_1.default.string()
        .min(8)
        .max(15)
        .regex(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})"))
        .required()
        .messages({
        "string.pattern.base": "Password should consist of alphabetic characters and special characters"
    }),
    newPassword: joi_1.default.string()
        .min(8)
        .max(15)
        .regex(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})"))
        .required()
        .messages({
        "string.pattern.base": "Password should consist of alphabetic charcaters and special characters"
    }),
});
//# sourceMappingURL=userSchema.js.map