"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.unBlockUser = exports.myBoundary = exports.blockUser = void 0;
const joi_1 = __importDefault(require("joi"));
exports.blockUser = joi_1.default.object({
    role: joi_1.default.number().valid(1, 2, 3).required(),
    blockedTo: joi_1.default.number().required()
});
exports.myBoundary = joi_1.default.object({
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional()
});
exports.unBlockUser = joi_1.default.object({
    blockedTo: joi_1.default.number().required()
});
//# sourceMappingURL=blockedUserSchema.js.map