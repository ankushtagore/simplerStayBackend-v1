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
const joiSchemaValidation = __importStar(require("../middleware/joiSchemaValidation"));
const auth = __importStar(require("../middleware/auth"));
const ChallengeController = __importStar(require("../controllers/challengesController"));
const manageChallengeSchema_1 = require("../apiSchema/manageChallengeSchema");
const Multer = require("../middleware/multer");
const challengeRoute = express_1.default.Router();
const challengeController = new ChallengeController.ChallengeController();
/* onBoarding */
challengeRoute.post("/add", auth.validateAdminToken, joiSchemaValidation.validateBody(manageChallengeSchema_1.addChallenge), challengeController.addChalenge);
challengeRoute.get("/list", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(manageChallengeSchema_1.listOfChallenge), challengeController.listOfChalenge);
challengeRoute.get("/view", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(manageChallengeSchema_1.detailOfChallenge), challengeController.viewChalenge);
challengeRoute.put("/update", auth.validateAdminToken, joiSchemaValidation.validateBody(manageChallengeSchema_1.updateChallenge), challengeController.updateChalenge);
challengeRoute.put("/delete", auth.validateAdminToken, joiSchemaValidation.validateBody(manageChallengeSchema_1.detailOfChallenge), challengeController.deleteChalenge);
challengeRoute.put("/markAsComplete", auth.validateAdminToken, joiSchemaValidation.validateBody(manageChallengeSchema_1.detailOfChallenge), challengeController.markAsCompleteChalenge);
challengeRoute.post("/commentAdd", auth.validateAdminToken, joiSchemaValidation.validateBody(manageChallengeSchema_1.commentAdd), challengeController.addComment);
challengeRoute.get("/commentList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(manageChallengeSchema_1.commentList), challengeController.listOfComments);
challengeRoute.post('/upload', Multer.singleFileUpload("image"), challengeController.uploadFile);
exports.default = challengeRoute;
//# sourceMappingURL=challengesRoute.js.map