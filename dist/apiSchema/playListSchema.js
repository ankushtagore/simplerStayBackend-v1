"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addToPlayList = exports.addPlayList = void 0;
const joi_1 = __importDefault(require("joi"));
exports.addPlayList = joi_1.default.object({
    title: joi_1.default.string().required(),
    description: joi_1.default.string().required().max(100),
    image: joi_1.default.string().optional(),
});
exports.addToPlayList = joi_1.default.object({
    id: joi_1.default.number().required(),
    contentIds: joi_1.default.array().required()
});
//# sourceMappingURL=playListSchema.js.map