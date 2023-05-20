// import express from "express";
// import { subAdminList } from "../apiSchema/subAdminSchema";

// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";

// import * as OnboardingController from "../controllers/onboarding";
// import * as ContentManagementController from "../controllers/contentManagementController";
// import * as AdminProfileController from "../controllers/adminProfileController";
// import { AdminQuestionController } from "../controllers/adminQuestionController";
// import { notificationText } from "../apiSchema/userSchema";
// import { activeSoberCount, celebrationList, deleteCelebrationGif, deleteSoberCountGif, soberCountList, soberCountOrCelebration, updateCelebration, viewGif } from "../apiSchema/contentManagementSchema";

// const adminRoute = express.Router();
// const adminProfileController = new AdminProfileController.AdminProfileController()
// const onboardingController = new OnboardingController.OnboardingController();
// const contentManagementController = new ContentManagementController.ContentManagementController();
// const adminQuestionController = new AdminQuestionController()

// /* onBoarding */
// adminRoute.post("/login",
//    onboardingController.login
// );
// adminRoute.post("/forgotPassword",
//    onboardingController.SendforgotPasswordToken
// );
// adminRoute.put("/setNewPassword",
//    onboardingController.setNewPassword
// );

// /* admin profile */
// adminRoute.get("/viewProfile", auth.validateAdminToken, adminProfileController.viewProfile);
// adminRoute.put("/updateProfile", auth.validateAdminToken, adminProfileController.updateProfile);
// /* content management */

// adminRoute.put("/privacyPolicy", auth.validateAdminToken, contentManagementController.privacyPolicy);
// adminRoute.get("/getPrivacyPolicy", auth.validateAdminToken, contentManagementController.getPrivacyPolicy);
// adminRoute.delete("/deletePrivacyPolicy", auth.validateAdminToken, contentManagementController.deletePrivacyPolicy);

// adminRoute.put("/aboutUs", auth.validateAdminToken, contentManagementController.aboutUs);
// adminRoute.get("/getAboutUs", auth.validateAdminToken, contentManagementController.getAboutUs);
// adminRoute.delete("/deleteAboutUs", auth.validateAdminToken, contentManagementController.deleteAboutUs);

// adminRoute.put("/termAndCondition", auth.validateAdminToken, contentManagementController.termAndCondition);
// adminRoute.get("/getTermAndCondition", auth.validateAdminToken, contentManagementController.getTermAndCondition);
// adminRoute.delete("/deleteTermAndCondition", auth.validateAdminToken, contentManagementController.deleteTermsAndCondition);

// adminRoute.put("/soberDayQuote", auth.validateAdminToken, contentManagementController.soberDayQuotes);
// adminRoute.get("/getSoberDayQuote", auth.validateAdminToken, contentManagementController.getSoberDaysQuote);
// adminRoute.delete("/deleteSoberDayQuote", auth.validateAdminToken, contentManagementController.deleteSoberDayQuote);

// /* sub-admin */

// adminRoute.post("/subAdmin", auth.validateAdminToken, onboardingController.addSubadmin)
// adminRoute.get("/getSubAdmin", auth.validateAdminToken, onboardingController.viewSubAdmin)
// adminRoute.put("/subAdminDeactivate", auth.validateAdminToken, onboardingController.deactivateSubAdmin)
// adminRoute.put("/subAdminDelete", auth.validateAdminToken, onboardingController.deleteSubAdmin)
// adminRoute.get("/subAdminList", joiSchemaValidation.validateQueryParams(subAdminList), onboardingController.subAdminList);

// /* Questions */
// adminRoute.post("/addQuestion", auth.validateAdminToken, adminQuestionController.addQuestion)
// adminRoute.get("/questions", auth.validateAdminToken, adminQuestionController.questionList)
// adminRoute.put("/deleteQuestion", auth.validateAdminToken, adminQuestionController.deleteQuestion)

// /*Change Password */
// adminRoute.put("/changePassword", auth.validateAdminToken, adminProfileController.changePassword)
// adminRoute.post("/emailNotificationToUser", auth.validateAdminToken, joiSchemaValidation.validateBody(notificationText), onboardingController.emailNotificationToUser)

// /*Tags*/
// adminRoute.post("/addTag", auth.validateAdminToken, contentManagementController.addTag)

// adminRoute.get("/getTag", contentManagementController.getAllTags)
// adminRoute.delete("/deleteTag", auth.validateAdminToken, contentManagementController.deleteTag)
// adminRoute.post("/mapTagWithQuestion", auth.validateAdminToken, adminQuestionController.mapTagsWithQuestion)
// adminRoute.get("/question", auth.validateAdminToken, adminQuestionController.getQuestion)

// adminRoute.post("/soberCountOrCelebration", auth.validateAdminToken, joiSchemaValidation.validateBody(soberCountOrCelebration), contentManagementController.soberCountOrCelebration);
// adminRoute.get("/celebrationList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(celebrationList), contentManagementController.celebrationList);
// adminRoute.get("/soberCountList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(soberCountList), contentManagementController.soberCountList);
// adminRoute.put("/deleteSoberCountGif", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(deleteSoberCountGif), contentManagementController.deleteSoberCountGif);
// adminRoute.put("/deleteCelebrationGif", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(deleteCelebrationGif), contentManagementController.deleteCelebrationGif);
// adminRoute.put("/updateCelebrationGif", auth.validateAdminToken, joiSchemaValidation.validateBody(updateCelebration), contentManagementController.updateCelebration);
// adminRoute.get("/viewGif", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(viewGif), contentManagementController.viewGif);
// adminRoute.put("/activeSoberCount", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(activeSoberCount), contentManagementController.activeSoberCount);

// export default adminRoute;



