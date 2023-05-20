"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.subAdminList = void 0;
const joi_1 = __importDefault(require("joi"));
exports.subAdminList = joi_1.default.object({
    status: joi_1.default.number().valid(0, 1, 2).optional(),
    searchKey: joi_1.default.string().optional(),
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional(),
});
//# sourceMappingURL=subAdminSchema.js.map