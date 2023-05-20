"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.contentNotify = exports.eventNotify = exports.paidFreeContent = exports.viewContent = exports.deleteContent = exports.contentList = exports.viewEvent = exports.eventHistory = exports.eventList = exports.viewProfile = exports.deleteUser = exports.activateOrDeActivate = void 0;
const joi_1 = __importDefault(require("joi"));
exports.activateOrDeActivate = joi_1.default.object({
    status: joi_1.default.number().valid(0, 1).required(),
    id: joi_1.default.number().required()
});
exports.deleteUser = joi_1.default.object({
    id: joi_1.default.number().required()
});
exports.viewProfile = joi_1.default.object({
    id: joi_1.default.number().required()
});
exports.eventList = joi_1.default.object({
    status: joi_1.default.number().valid(1, 2).optional(),
    searchKey: joi_1.default.string().optional(),
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional(),
    eventType: joi_1.default.number().valid(1, 2).optional()
});
exports.eventHistory = joi_1.default.object({
    userId: joi_1.default.string().required(),
});
exports.viewEvent = joi_1.default.object({
    id: joi_1.default.number().required()
});
exports.contentList = joi_1.default.object({
    status: joi_1.default.number().valid(1, 2).optional(),
    searchKey: joi_1.default.string().optional(),
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional()
});
exports.deleteContent = joi_1.default.object({
    id: joi_1.default.number().required()
});
exports.viewContent = joi_1.default.object({
    contentId: joi_1.default.number().required()
});
exports.paidFreeContent = joi_1.default.object({
    contentId: joi_1.default.number().required(),
    paidContent: joi_1.default.number().valid(0, 1).required()
});
exports.eventNotify = joi_1.default.object({
    id: joi_1.default.number().required(),
    role: joi_1.default.number().valid(1, 2, 3).required()
});
exports.contentNotify = joi_1.default.object({
    id: joi_1.default.number().required(),
    role: joi_1.default.number().valid(1, 2, 3).required()
});
//# sourceMappingURL=eventContentSchema.js.map