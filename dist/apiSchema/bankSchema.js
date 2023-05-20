"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addBank = void 0;
const joi_1 = __importDefault(require("joi"));
exports.addBank = joi_1.default.object({
    recipentName: joi_1.default.string().required(),
    bankName: joi_1.default.string().required(),
    accountNo: joi_1.default.string().required(),
    routingNo: joi_1.default.string().required(),
    role: joi_1.default.number().valid(2).required(),
});
//# sourceMappingURL=bankSchema.js.map