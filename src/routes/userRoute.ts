import express from "express";
const userRoute = express.Router();
import * as joiSchemaValidation from "../middleware/joiSchemaValidation";
import * as auth from "../middleware/auth";
import { UserManagementController } from "../controllers/userManagementController";
import {
  activateOrDeActivate,
  deleteUser,
  signUp,
  resendOtp,
  verifyOtp,
  signIn,
  SendforgotPasswordOTP,
  SetNewPassword,
  SetAndUpdateAddress,
  getAddress,
  setupProfile,
  verifyEmail,
  clearAddress,
  birthdays,
  changePassword,
} from "../apiSchema/userSchema";
const userManagementController = new UserManagementController();

userRoute.post(
  "/signup",
  // joiSchemaValidation.validateBody(signUp),
  userManagementController.signUp
);
userRoute.post(
  "/add-device",
  auth.validateUserToken,
  // joiSchemaValidation.validateBody(signUp),
  userManagementController.addDevice
);
userRoute.post("/add-tenant", userManagementController.addTenantByOwner);
userRoute.post(
  "/find-user",
  // joiSchemaValidation.validateBody(resendOtp),
  userManagementController.findUser
);
// userRoute.post("/verifyEmail", joiSchemaValidation.validateBody(verifyEmail), userManagementController.verifyEmail);
userRoute.put(
  "/change-password",
  auth.validateUserToken,
  userManagementController.changePassword
);

userRoute.post("/forgot-password", userManagementController.forgotPassword);
userRoute.post("/reset-password", userManagementController.resetPassword);
userRoute.post(
  "/delete-account",
  auth.validateUserToken,
  userManagementController.deleteMyAccount
);
userRoute.post("/delete-account-web", userManagementController.deleteMyAccount);

userRoute.post(
  "/sign-in",
  // joiSchemaValidation.validateBody(signIn),
  userManagementController.signIn
);
userRoute.post(
  "/register-user",
  // joiSchemaValidation.validateBody(signIn),
  userManagementController.registerUser
);

export default userRoute;
