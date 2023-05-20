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
const userRoute = express_1.default.Router();
const joiSchemaValidation = __importStar(require("../middleware/joiSchemaValidation"));
const auth = __importStar(require("../middleware/auth"));
const userManagementController_1 = require("../controllers/userManagementController");
const userSchema_1 = require("../apiSchema/userSchema");
const userManagementController = new userManagementController_1.UserManagementController();
userRoute.get("/userList", auth.validateAdminToken, userManagementController.userList);
userRoute.put("/deleteUser", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(userSchema_1.deleteUser), userManagementController.deleteUser);
userRoute.get("/viewProfile", auth.validateAdminToken, userManagementController.viewProfile);
userRoute.put("/activateOrDeActivateUser", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(userSchema_1.activateOrDeActivate), userManagementController.activateOrDeActivate);
userRoute.post("/signup", joiSchemaValidation.validateBody(userSchema_1.signUp), userManagementController.userSignUp);
userRoute.post("/resendOtp", joiSchemaValidation.validateBody(userSchema_1.resendOtp), userManagementController.resendOtp);
userRoute.post("/verifyEmail", joiSchemaValidation.validateBody(userSchema_1.verifyEmail), userManagementController.verifyEmail);
userRoute.post("/verifyOtp", joiSchemaValidation.validateBody(userSchema_1.verifyOtp), userManagementController.verifyOtp);
userRoute.post("/signIn", joiSchemaValidation.validateBody(userSchema_1.signIn), userManagementController.signIn);
userRoute.post("/forgotPassword", joiSchemaValidation.validateBody(userSchema_1.SendforgotPasswordOTP), userManagementController.SendforgotPasswordOTP);
userRoute.post("/setNewPassword", joiSchemaValidation.validateBody(userSchema_1.SetNewPassword), userManagementController.SetNewPassword);
userRoute.post("/addAddress", auth.validateTokenByRole, joiSchemaValidation.validateBody(userSchema_1.SetAndUpdateAddress), userManagementController.SetNewAddress);
userRoute.get("/getAddress", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(userSchema_1.getAddress), userManagementController.getAddress);
userRoute.put("/deleteAddress", auth.validateTokenByRole, joiSchemaValidation.validateBody(userSchema_1.clearAddress), userManagementController.clearAddress);
userRoute.post("/setupProfile", auth.validateUserToken, joiSchemaValidation.validateBody(userSchema_1.setupProfile), userManagementController.profileSetup);
userRoute.get("/home", auth.validateUserToken, joiSchemaValidation.validateQueryParams(userSchema_1.birthdays), userManagementController.home);
userRoute.get("/getTermAndCondition", userManagementController.getTermsAndConditions);
userRoute.get("/getSoberDayQuote", userManagementController.getSoberDayQuotes);
userRoute.get("/getPrivacyPolicy", userManagementController.getPrivacyPolicy);
userRoute.get("/getAboutUs", userManagementController.getAboutUs);
userRoute.delete("/delete", auth.validateUserToken, userManagementController.deleteMyAccount);
userRoute.put("/changePassword", auth.validateUserToken, joiSchemaValidation.validateBody(userSchema_1.changePassword), userManagementController.changePassword);
exports.default = userRoute;
//# sourceMappingURL=userRoute.js.map