"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.profileContents = exports.searchByModel = exports.clearRecentListSearch = exports.recentListSearch = exports.addRecentSearch = void 0;
const joi_1 = __importDefault(require("joi"));
exports.addRecentSearch = joi_1.default.object({
    tableId: joi_1.default.number().required(),
    tableName: joi_1.default.string().required(),
    createdByRole: joi_1.default.number().required(),
});
exports.recentListSearch = joi_1.default.object({
    tableName: joi_1.default.optional().allow(null).allow(""),
    limit: joi_1.default.string().required(),
    createdByRole: joi_1.default.number().required(),
});
exports.clearRecentListSearch = joi_1.default.object({
    createdByRole: joi_1.default.number().required(),
});
exports.searchByModel = joi_1.default.object({
    tableName: joi_1.default.string().required(),
    searchKey: joi_1.default.string().optional().allow(null).allow(""),
    limit: joi_1.default.string().required(),
});
exports.profileContents = joi_1.default.object({
    id: joi_1.default.string().required(),
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional(),
});
//# sourceMappingURL=userRecentSearchSchema.js.map