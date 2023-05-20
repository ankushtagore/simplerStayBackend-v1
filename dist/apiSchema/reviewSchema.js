"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.myReview = exports.deleteReview = exports.reviewToggle = exports.addReview = void 0;
const joi_1 = __importDefault(require("joi"));
exports.addReview = joi_1.default.object({
    comment: joi_1.default.string().required(),
    consellorId: joi_1.default.number().required(),
    role: joi_1.default.number().valid(1, 3).required(),
});
exports.reviewToggle = joi_1.default.object({
    role: joi_1.default.string().valid('2').required(),
    reviewToggle: joi_1.default.boolean().required()
});
exports.deleteReview = joi_1.default.object({
    role: joi_1.default.string().valid('2').required(),
    id: joi_1.default.number().required()
});
exports.myReview = joi_1.default.object({
    role: joi_1.default.string().valid('1', '2', '3').required(),
    id: joi_1.default.number().optional().allow(null).allow(""),
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional(),
});
//# sourceMappingURL=reviewSchema.js.map