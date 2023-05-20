"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentList = exports.commentAdd = exports.updateChallenge = exports.detailOfChallenge = exports.listOfChallenge = exports.addChallenge = void 0;
const joi_1 = __importDefault(require("joi"));
exports.addChallenge = joi_1.default.object({
    title: joi_1.default.string().required(),
    thumbnail: joi_1.default.string().optional(),
    category: joi_1.default.string().valid('1', '2').required(),
    description: joi_1.default.string().optional().allow(null).allow("").max(200),
    content: joi_1.default.string().optional().allow(null).allow(""),
    contentType: joi_1.default.string().optional().allow(null).allow(""),
});
exports.listOfChallenge = joi_1.default.object({
    page: joi_1.default.string().required(),
    pageSize: joi_1.default.string().required(),
    searchKey: joi_1.default.string().optional().allow(null).allow(""),
    category: joi_1.default.string().optional().allow(null).allow("")
});
exports.detailOfChallenge = joi_1.default.object({
    id: joi_1.default.string().required()
});
exports.updateChallenge = joi_1.default.object({
    id: joi_1.default.number().required(),
    title: joi_1.default.string().required(),
    category: joi_1.default.string().valid('1', '2').required(),
    description: joi_1.default.string().optional().allow(null).allow("").max(200),
    content: joi_1.default.string().optional().allow(null).allow(""),
    contentType: joi_1.default.string().optional().allow(null).allow(""),
});
exports.commentAdd = joi_1.default.object({
    comment: joi_1.default.string().required(),
    addedByRole: joi_1.default.number().valid(1, 2, 3).required(),
    challengeId: joi_1.default.number().required(),
});
exports.commentList = joi_1.default.object({
    challengeId: joi_1.default.number().required(),
});
//# sourceMappingURL=manageChallengeSchema.js.map