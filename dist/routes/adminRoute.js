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
const subAdminSchema_1 = require("../apiSchema/subAdminSchema");
const joiSchemaValidation = __importStar(require("../middleware/joiSchemaValidation"));
const auth = __importStar(require("../middleware/auth"));
const OnboardingController = __importStar(require("../controllers/onboarding"));
const ContentManagementController = __importStar(require("../controllers/contentManagementController"));
const AdminProfileController = __importStar(require("../controllers/adminProfileController"));
const adminQuestionController_1 = require("../controllers/adminQuestionController");
const userSchema_1 = require("../apiSchema/userSchema");
const contentManagementSchema_1 = require("../apiSchema/contentManagementSchema");
const adminRoute = express_1.default.Router();
const adminProfileController = new AdminProfileController.AdminProfileController();
const onboardingController = new OnboardingController.OnboardingController();
const contentManagementController = new ContentManagementController.ContentManagementController();
const adminQuestionController = new adminQuestionController_1.AdminQuestionController();
/* onBoarding */
adminRoute.post("/login", onboardingController.login);
adminRoute.post("/forgotPassword", onboardingController.SendforgotPasswordToken);
adminRoute.put("/setNewPassword", onboardingController.setNewPassword);
/* admin profile */
adminRoute.get("/viewProfile", auth.validateAdminToken, adminProfileController.viewProfile);
adminRoute.put("/updateProfile", auth.validateAdminToken, adminProfileController.updateProfile);
/* content management */
adminRoute.put("/privacyPolicy", auth.validateAdminToken, contentManagementController.privacyPolicy);
adminRoute.get("/getPrivacyPolicy", auth.validateAdminToken, contentManagementController.getPrivacyPolicy);
adminRoute.delete("/deletePrivacyPolicy", auth.validateAdminToken, contentManagementController.deletePrivacyPolicy);
adminRoute.put("/aboutUs", auth.validateAdminToken, contentManagementController.aboutUs);
adminRoute.get("/getAboutUs", auth.validateAdminToken, contentManagementController.getAboutUs);
adminRoute.delete("/deleteAboutUs", auth.validateAdminToken, contentManagementController.deleteAboutUs);
adminRoute.put("/termAndCondition", auth.validateAdminToken, contentManagementController.termAndCondition);
adminRoute.get("/getTermAndCondition", auth.validateAdminToken, contentManagementController.getTermAndCondition);
adminRoute.delete("/deleteTermAndCondition", auth.validateAdminToken, contentManagementController.deleteTermsAndCondition);
adminRoute.put("/soberDayQuote", auth.validateAdminToken, contentManagementController.soberDayQuotes);
adminRoute.get("/getSoberDayQuote", auth.validateAdminToken, contentManagementController.getSoberDaysQuote);
adminRoute.delete("/deleteSoberDayQuote", auth.validateAdminToken, contentManagementController.deleteSoberDayQuote);
/* sub-admin */
adminRoute.post("/subAdmin", auth.validateAdminToken, onboardingController.addSubadmin);
adminRoute.get("/getSubAdmin", auth.validateAdminToken, onboardingController.viewSubAdmin);
adminRoute.put("/subAdminDeactivate", auth.validateAdminToken, onboardingController.deactivateSubAdmin);
adminRoute.put("/subAdminDelete", auth.validateAdminToken, onboardingController.deleteSubAdmin);
adminRoute.get("/subAdminList", joiSchemaValidation.validateQueryParams(subAdminSchema_1.subAdminList), onboardingController.subAdminList);
/* Questions */
adminRoute.post("/addQuestion", auth.validateAdminToken, adminQuestionController.addQuestion);
adminRoute.get("/questions", auth.validateAdminToken, adminQuestionController.questionList);
adminRoute.put("/deleteQuestion", auth.validateAdminToken, adminQuestionController.deleteQuestion);
/*Change Password */
adminRoute.put("/changePassword", auth.validateAdminToken, adminProfileController.changePassword);
adminRoute.post("/emailNotificationToUser", auth.validateAdminToken, joiSchemaValidation.validateBody(userSchema_1.notificationText), onboardingController.emailNotificationToUser);
/*Tags*/
adminRoute.post("/addTag", auth.validateAdminToken, contentManagementController.addTag);
adminRoute.get("/getTag", contentManagementController.getAllTags);
adminRoute.delete("/deleteTag", auth.validateAdminToken, contentManagementController.deleteTag);
adminRoute.post("/mapTagWithQuestion", auth.validateAdminToken, adminQuestionController.mapTagsWithQuestion);
adminRoute.get("/question", auth.validateAdminToken, adminQuestionController.getQuestion);
adminRoute.post("/soberCountOrCelebration", auth.validateAdminToken, joiSchemaValidation.validateBody(contentManagementSchema_1.soberCountOrCelebration), contentManagementController.soberCountOrCelebration);
adminRoute.get("/celebrationList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(contentManagementSchema_1.celebrationList), contentManagementController.celebrationList);
adminRoute.get("/soberCountList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(contentManagementSchema_1.soberCountList), contentManagementController.soberCountList);
adminRoute.put("/deleteSoberCountGif", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(contentManagementSchema_1.deleteSoberCountGif), contentManagementController.deleteSoberCountGif);
adminRoute.put("/deleteCelebrationGif", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(contentManagementSchema_1.deleteCelebrationGif), contentManagementController.deleteCelebrationGif);
adminRoute.put("/updateCelebrationGif", auth.validateAdminToken, joiSchemaValidation.validateBody(contentManagementSchema_1.updateCelebration), contentManagementController.updateCelebration);
adminRoute.get("/viewGif", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(contentManagementSchema_1.viewGif), contentManagementController.viewGif);
adminRoute.put("/activeSoberCount", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(contentManagementSchema_1.activeSoberCount), contentManagementController.activeSoberCount);
exports.default = adminRoute;
//# sourceMappingURL=adminRoute.js.map