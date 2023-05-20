// import express from "express";
// const userRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { UserManagementController } from "../controllers/userManagementController";
// import { activateOrDeActivate, deleteUser, signUp, resendOtp, verifyOtp, signIn, SendforgotPasswordOTP, SetNewPassword, SetAndUpdateAddress, getAddress, setupProfile, verifyEmail, clearAddress, birthdays, changePassword } from "../apiSchema/userSchema";
// const userManagementController = new UserManagementController();


// userRoute.get("/userList", auth.validateAdminToken, userManagementController.userList);
// userRoute.put("/deleteUser", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(deleteUser), userManagementController.deleteUser);

// userRoute.get("/viewProfile", auth.validateAdminToken, userManagementController.viewProfile);

// userRoute.put("/activateOrDeActivateUser", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(activateOrDeActivate), userManagementController.activateOrDeActivate)

// userRoute.post("/signup", joiSchemaValidation.validateBody(signUp), userManagementController.userSignUp);

// userRoute.post("/resendOtp", joiSchemaValidation.validateBody(resendOtp), userManagementController.resendOtp);
// userRoute.post("/verifyEmail", joiSchemaValidation.validateBody(verifyEmail), userManagementController.verifyEmail);
// userRoute.post("/verifyOtp", joiSchemaValidation.validateBody(verifyOtp), userManagementController.verifyOtp);
// userRoute.post("/signIn", joiSchemaValidation.validateBody(signIn), userManagementController.signIn);
// userRoute.post("/forgotPassword", joiSchemaValidation.validateBody(SendforgotPasswordOTP), userManagementController.SendforgotPasswordOTP);
// userRoute.post("/setNewPassword", joiSchemaValidation.validateBody(SetNewPassword), userManagementController.SetNewPassword);
// userRoute.post("/addAddress", auth.validateTokenByRole, joiSchemaValidation.validateBody(SetAndUpdateAddress), userManagementController.SetNewAddress);
// userRoute.get("/getAddress", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(getAddress), userManagementController.getAddress);
// userRoute.put("/deleteAddress", auth.validateTokenByRole, joiSchemaValidation.validateBody(clearAddress), userManagementController.clearAddress);
// userRoute.post("/setupProfile", auth.validateUserToken, joiSchemaValidation.validateBody(setupProfile), userManagementController.profileSetup);
// userRoute.get("/home", auth.validateUserToken, joiSchemaValidation.validateQueryParams(birthdays), userManagementController.home);
// userRoute.get("/getTermAndCondition", userManagementController.getTermsAndConditions);
// userRoute.get("/getSoberDayQuote", userManagementController.getSoberDayQuotes);
// userRoute.get("/getPrivacyPolicy", userManagementController.getPrivacyPolicy);
// userRoute.get("/getAboutUs", userManagementController.getAboutUs);

// userRoute.delete("/delete", auth.validateUserToken, userManagementController.deleteMyAccount);
// userRoute.put("/changePassword", auth.validateUserToken, joiSchemaValidation.validateBody(changePassword), userManagementController.changePassword);

// export default userRoute