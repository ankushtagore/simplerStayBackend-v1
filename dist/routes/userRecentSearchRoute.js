"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userRecentSearchRoute = express_1.default.Router();
const userRecentSearchController_1 = require("../controllers/userRecentSearchController");
const auth = __importStar(require("../middleware/auth"));
const joiSchemaValidation = __importStar(require("../middleware/joiSchemaValidation"));
const userRecentSearchSchema_1 = require("../apiSchema/userRecentSearchSchema");
const searchController = new userRecentSearchController_1.UserRecentSearchManagementController();
userRecentSearchRoute.post("/add", auth.validateUserToken, joiSchemaValidation.validateBody(userRecentSearchSchema_1.addRecentSearch), searchController.addRecentSearch);
userRecentSearchRoute.get("/list", auth.validateUserToken, joiSchemaValidation.validateQueryParams(userRecentSearchSchema_1.recentListSearch), searchController.recentSearchlist);
userRecentSearchRoute.put("/clearRecent", auth.validateUserToken, joiSchemaValidation.validateQueryParams(userRecentSearchSchema_1.clearRecentListSearch), searchController.clearRecentSearchlist);
userRecentSearchRoute.get("/searchByModel", auth.validateUserToken, joiSchemaValidation.validateQueryParams(userRecentSearchSchema_1.searchByModel), searchController.searchlistByModel);
userRecentSearchRoute.get("/profileContents", auth.validateUserToken, joiSchemaValidation.validateQueryParams(userRecentSearchSchema_1.profileContents), searchController.searchProfileContent);
exports.default = userRecentSearchRoute;
//# sourceMappingURL=userRecentSearchRoute.js.map