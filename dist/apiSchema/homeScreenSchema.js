"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.home = exports.dailyCheckin = void 0;
const joi_1 = __importDefault(require("joi"));
exports.dailyCheckin = joi_1.default.object({
    tags: joi_1.default.array().optional(),
    soberDayRating: joi_1.default.number().min(1).max(10),
    role: joi_1.default.number().valid(1, 3).required(),
    tagsId: joi_1.default.array().optional(),
    myAnswers: joi_1.default.array().optional()
});
exports.home = joi_1.default.object({
    role: joi_1.default.string().valid('1', '2', '3').required(),
});
//# sourceMappingURL=homeScreenSchema.js.map