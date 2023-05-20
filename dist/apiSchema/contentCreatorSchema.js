"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupProfile = void 0;
const joi_1 = __importDefault(require("joi"));
exports.setupProfile = joi_1.default.object({
    legalName: joi_1.default.string().required(),
    aboutMe: joi_1.default.string().optional(),
    dateOfBirth: joi_1.default.string().required(),
    soberDate: joi_1.default.string().required(),
    gender: joi_1.default.number().required(),
    addictionIds: joi_1.default.array().required(),
    addictionStory: joi_1.default.string().required(),
    amountSpentOnAddictions: joi_1.default.number().required(),
    profilePic: joi_1.default.string().optional().allow(null).allow(""),
    contentTitle: joi_1.default.string().optional().allow(null).allow(""),
    category: joi_1.default.number().optional().allow(null).allow(""),
    contentType: joi_1.default.number().optional().allow(null).allow(""),
    description: joi_1.default.string().optional().allow(null).allow(""),
    cast: joi_1.default.array().optional(),
    viewContent: joi_1.default.string().optional().allow(null).allow(""),
    thumbnail: joi_1.default.string().optional(),
    tags: joi_1.default.array().optional(),
    isContent: joi_1.default.boolean().required()
});
//# sourceMappingURL=contentCreatorSchema.js.map