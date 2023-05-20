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
exports.tConvertAMPMAbbrevation = exports.generateSlots = exports.todayDate = exports.generateRandom = exports.comparePassword = exports.pagination = exports.bcryptPassword = exports.successRes = exports.errorRes = void 0;
const constants = __importStar(require("./constant"));
const message_1 = require("./message");
const lodash_1 = __importDefault(require("lodash"));
const bcrypt = require('bcrypt');
const moment = require('moment');
/* function for sending the error response */
const errorRes = (res, error, errorCode, message = message_1.msg.BAD_REQUEST) => {
    let response = Object.assign({}, constants.defaultServerResponse);
    error = lodash_1.default.isArray(error) ? error[0] : error;
    if (!lodash_1.default.isEmpty(error.message)) {
        if (error.message == 'SequelizeUniqueConstraintError: Validation error') {
            response.message = message_1.msg.DUPLICATE_VALUE;
        }
        else {
            response.message = error.message;
        }
    }
    else {
        response.message = error;
    }
    response.success = false;
    response.status = errorCode;
    response.body = lodash_1.default.isArray(error) ? error[0].path : { path: error.path };
    return res.status(response.status).send(response);
};
exports.errorRes = errorRes;
/* function for sending the success response */
const successRes = (res, params, message) => {
    let response = Object.assign({}, constants.defaultServerResponse);
    response.success = true;
    if (params) {
        response.body = { data: params };
    }
    response.message = message;
    response.status = 200;
    return res.status(response.status).send(response);
};
exports.successRes = successRes;
/** function for bcrypt the password */
const bcryptPassword = (myPlaintextPassword) => __awaiter(void 0, void 0, void 0, function* () {
    return bcrypt.hash(myPlaintextPassword, 10);
});
exports.bcryptPassword = bcryptPassword;
const pagination = (page, page_size) => {
    if (page_size) {
        page_size = Number(page_size);
    }
    else {
        page_size = 10;
    }
    if (page) {
        page = ((Number(page) - 1) * Number(page_size));
    }
    else {
        page = 0;
    }
    return [page, page_size];
};
exports.pagination = pagination;
/** functon for compare the password */
const comparePassword = (myPlaintextPassword, hash) => __awaiter(void 0, void 0, void 0, function* () {
    return bcrypt.compare(myPlaintextPassword, hash);
});
exports.comparePassword = comparePassword;
const generateRandom = (length) => {
    let reqLen = Math.pow(10, (length - 1));
    return Math.round(reqLen + (Math.random() * reqLen * 9));
};
exports.generateRandom = generateRandom;
const todayDate = () => {
    let today = new Date();
    let dd = String(today.getDate()).padStart(2, '0');
    let mm = String(today.getMonth() + 1).padStart(2, '0');
    let yyyy = today.getFullYear();
    today = mm + '/' + dd + '/' + yyyy;
    return today;
};
exports.todayDate = todayDate;
/**************************  Function to create dynamic slots  ************************ */
const generateSlots = (fromTime = "09:00", toTime = "18:00", slotTime = 1, breakTime = 0) => {
    let start = moment(fromTime, "HH:mm");
    let end = moment(toTime, "HH:mm");
    let slotsData = [];
    while (start.isBefore(end)) {
        let slotObj = {
            fromTime: (start).format('HH:mm'),
            toTime: (start.add(slotTime, 'minutes')).format('HH:mm'),
        };
        slotsData = [...slotsData, slotObj];
        start.add(breakTime, 'minutes');
    }
    return slotsData;
};
exports.generateSlots = generateSlots;
const tConvertAMPMAbbrevation = (time) => {
    // Check correct time format and split into components
    time = time.toString().match(/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [time];
    if (time.length > 1) { // If time format correct
        time = time.slice(1); // Remove full string match value
        time[5] = +time[0] < 12 ? 'AM' : 'PM'; // Set AM/PM
        time[0] = +time[0] % 12 || 12; // Adjust hours
    }
    return time.join(''); // return adjusted time or original string
};
exports.tConvertAMPMAbbrevation = tConvertAMPMAbbrevation;
//# sourceMappingURL=appUtils.js.map