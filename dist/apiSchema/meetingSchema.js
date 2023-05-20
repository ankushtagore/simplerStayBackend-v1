"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.meetingNotify = void 0;
const joi_1 = __importDefault(require("joi"));
exports.meetingNotify = joi_1.default.object({
    id: joi_1.default.number().required(),
    role: joi_1.default.number().valid(1, 2, 3).required()
});
//# sourceMappingURL=meetingSchema.js.map