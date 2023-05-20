// import express from "express";
// const contentCreatorRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { contentCreatorController } from "../controllers/contentCreatorController";
// import { activateOrDeActivate } from "../apiSchema/userSchema";
// import { setupProfile } from "../apiSchema/contentCreatorSchema";
// const ContentCreatorController = new contentCreatorController();

// contentCreatorRoute.put("/updateStatus", auth.validateAdminToken, ContentCreatorController.updateStatus);
// contentCreatorRoute.get("/list", auth.validateAdminToken, ContentCreatorController.counselorlist)
// contentCreatorRoute.get("/requestList", auth.validateAdminToken, ContentCreatorController.counselorRequestlist)
// contentCreatorRoute.put("/updateRequestListStatus", auth.validateAdminToken, ContentCreatorController.counselorRequestlistStatus)
// contentCreatorRoute.put("/deleteCounselor/:id", auth.validateAdminToken, ContentCreatorController.deleteCounselor);
// contentCreatorRoute.get("/contentCreatorProfile/:id", auth.validateAdminToken, ContentCreatorController.contentCreatorProfile);
// contentCreatorRoute.put("/activateDeActivate", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(activateOrDeActivate), ContentCreatorController.activateDeActivate);
// contentCreatorRoute.get("/contentCreatorProfileRequest/:id", auth.validateAdminToken, ContentCreatorController.contentCreatorProfileRequest);
// contentCreatorRoute.put("/setupProfile", auth.validateTokenByRole, joiSchemaValidation.validateBody(setupProfile), ContentCreatorController.profileSetup);
// contentCreatorRoute.get("/contentCreatorEvent", auth.validateAdminToken, ContentCreatorController.contentCreatorEvent);
// contentCreatorRoute.get("/contentCreatorContent", auth.validateAdminToken, ContentCreatorController.contentCreatorContent);
// export default contentCreatorRoute