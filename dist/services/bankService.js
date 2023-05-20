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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankService = void 0;
const bankModel_1 = require("../models/bankModel");
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const app_logger_1 = require("../utils/app-logger");
const message_1 = require("../utils/message");
class BankService {
    addBank(body, user) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                app_logger_1.AppLogger.info('Add Bank account', { body, user });
                body.createdBy = user.uid;
                let existBankAcc = yield bankModel_1.bankModel.findOne({
                    where: {
                        createdBy: user.uid,
                        isDeleted: false
                    }
                });
                if (existBankAcc)
                    throw new Error(message_1.msg.BANK_ADDED_ALRERADY);
                let addBank = yield bankModel_1.bankModel.create(body);
                return addBank;
            }
            catch (err) {
                app_logger_1.AppLogger.error("error in add bank account", JSON.stringify(err));
                throw new Error(err.message);
            }
        });
    }
}
exports.BankService = BankService;
//# sourceMappingURL=bankService.js.map