"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.timelineBirthday = exports.deleteBirthday = exports.wishBirthday = void 0;
const joi_1 = __importDefault(require("joi"));
exports.wishBirthday = joi_1.default.object({
    idPostedTo: joi_1.default.number().required(),
    message: joi_1.default.string().required()
});
exports.deleteBirthday = joi_1.default.object({
    id: joi_1.default.number().required(),
});
exports.timelineBirthday = joi_1.default.object({
    id: joi_1.default.number().optional(),
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional()
});
//# sourceMappingURL=birthdaySchema.js.map