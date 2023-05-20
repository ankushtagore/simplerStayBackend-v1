// import express from "express";
// const blockRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { BlockedUserController } from "../controllers/blockedUserController";
// import { blockUser, myBoundary, unBlockUser } from "../apiSchema/blockedUserSchema";


// const blockedUserController = new BlockedUserController();

// blockRoute.post("/add", auth.validateTokenByRole, joiSchemaValidation.validateBody(blockUser), blockedUserController.blockUsers)
// blockRoute.get("/myBoundary", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(myBoundary), blockedUserController.myBoundary);
// blockRoute.post("/unblock", auth.validateTokenByRole, joiSchemaValidation.validateBody(unBlockUser), blockedUserController.unBlockUser)
// export default blockRoute