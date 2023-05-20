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
const contentCreatorRoute = express_1.default.Router();
const joiSchemaValidation = __importStar(require("../middleware/joiSchemaValidation"));
const auth = __importStar(require("../middleware/auth"));
const contentCreatorController_1 = require("../controllers/contentCreatorController");
const userSchema_1 = require("../apiSchema/userSchema");
const contentCreatorSchema_1 = require("../apiSchema/contentCreatorSchema");
const ContentCreatorController = new contentCreatorController_1.contentCreatorController();
contentCreatorRoute.put("/updateStatus", auth.validateAdminToken, ContentCreatorController.updateStatus);
contentCreatorRoute.get("/list", auth.validateAdminToken, ContentCreatorController.counselorlist);
contentCreatorRoute.get("/requestList", auth.validateAdminToken, ContentCreatorController.counselorRequestlist);
contentCreatorRoute.put("/updateRequestListStatus", auth.validateAdminToken, ContentCreatorController.counselorRequestlistStatus);
contentCreatorRoute.put("/deleteCounselor/:id", auth.validateAdminToken, ContentCreatorController.deleteCounselor);
contentCreatorRoute.get("/contentCreatorProfile/:id", auth.validateAdminToken, ContentCreatorController.contentCreatorProfile);
contentCreatorRoute.put("/activateDeActivate", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(userSchema_1.activateOrDeActivate), ContentCreatorController.activateDeActivate);
contentCreatorRoute.get("/contentCreatorProfileRequest/:id", auth.validateAdminToken, ContentCreatorController.contentCreatorProfileRequest);
contentCreatorRoute.put("/setupProfile", auth.validateTokenByRole, joiSchemaValidation.validateBody(contentCreatorSchema_1.setupProfile), ContentCreatorController.profileSetup);
contentCreatorRoute.get("/contentCreatorEvent", auth.validateAdminToken, ContentCreatorController.contentCreatorEvent);
contentCreatorRoute.get("/contentCreatorContent", auth.validateAdminToken, ContentCreatorController.contentCreatorContent);
exports.default = contentCreatorRoute;
//# sourceMappingURL=contentCreatorRoute.js.map