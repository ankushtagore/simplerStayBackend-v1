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
const sosRoute = express_1.default.Router();
const sosController_1 = require("../controllers/sosController");
const auth = __importStar(require("../middleware/auth"));
const joiSchemaValidation = __importStar(require("../middleware/joiSchemaValidation"));
const addictionSchema_1 = require("../apiSchema/addictionSchema");
const sosController = new sosController_1.SosController();
sosRoute.get("/messageList", auth.validateAdminToken, sosController.sosMessagelist);
sosRoute.get("/postList", auth.validateAdminToken, sosController.sosPostlist);
sosRoute.get("/info", auth.validateAdminToken, sosController.sosDetail);
sosRoute.post("/user/post", auth.validateUserToken, joiSchemaValidation.validateBody(addictionSchema_1.sosPost), sosController.addSosPost);
sosRoute.post("/user/speakToCounsellor", auth.validateUserToken, sosController.speakToCounsellor);
exports.default = sosRoute;
//# sourceMappingURL=sosRoute.js.map