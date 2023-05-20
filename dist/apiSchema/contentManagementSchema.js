"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.activeSoberCount = exports.updateCelebration = exports.viewGif = exports.deleteSoberCountGif = exports.deleteCelebrationGif = exports.soberCountOrCelebration = exports.soberCountList = exports.celebrationList = void 0;
const joi_1 = __importDefault(require("joi"));
exports.celebrationList = joi_1.default.object({
    searchKey1: joi_1.default.string().optional(),
    searchKey2: joi_1.default.string().optional(),
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional(),
});
exports.soberCountList = joi_1.default.object({
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional(),
});
exports.soberCountOrCelebration = joi_1.default.object({
    type: joi_1.default.number().valid(1, 2).required(),
    title: joi_1.default.string().when('type', { is: 2, then: joi_1.default.required() }).optional(),
    gif: joi_1.default.string().required(),
    gifDate: joi_1.default.string().when('type', { is: 2, then: joi_1.default.required() }).optional(),
});
exports.deleteCelebrationGif = joi_1.default.object({
    id: joi_1.default.number().required()
});
exports.deleteSoberCountGif = joi_1.default.object({
    id: joi_1.default.number().required()
});
exports.viewGif = joi_1.default.object({
    id: joi_1.default.number().required()
});
exports.updateCelebration = joi_1.default.object({
    id: joi_1.default.number().required(),
    title: joi_1.default.string().required(),
    gif: joi_1.default.string().required(),
    gifDate: joi_1.default.string().required(),
});
exports.activeSoberCount = joi_1.default.object({
    id: joi_1.default.number().required()
});
//# sourceMappingURL=contentManagementSchema.js.map