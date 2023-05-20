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
exports.AddictionManagementService = void 0;
const addictionModel_1 = require("../models/addictionModel");
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
class AddictionManagementService {
    addAddiction(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let data = yield addictionModel_1.addictionModel.create(body);
                return data;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
    listAddiction() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let data = yield addictionModel_1.addictionModel.findAndCountAll({ where: { status: true } });
                return data;
            }
            catch (error) {
                throw new Error(error);
            }
        });
    }
}
exports.AddictionManagementService = AddictionManagementService;
//# sourceMappingURL=addictionService.js.map