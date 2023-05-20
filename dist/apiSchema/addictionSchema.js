"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sosPost = exports.addAddiction = void 0;
const joi_1 = __importDefault(require("joi"));
exports.addAddiction = joi_1.default.object({
    name: joi_1.default.string().required(),
});
exports.sosPost = joi_1.default.object({
    title: joi_1.default.string().required(),
    message: joi_1.default.string().max(100).required(),
    image: joi_1.default.string().optional()
});
//# sourceMappingURL=addictionSchema.js.map