// import express from "express";
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import * as ChallengeController from "../controllers/challengesController";
// import { addChallenge, listOfChallenge, detailOfChallenge, updateChallenge, commentAdd, commentList } from "../apiSchema/manageChallengeSchema";
// const Multer = require("../middleware/multer");
// const challengeRoute = express.Router();
// const challengeController = new ChallengeController.ChallengeController()

// /* onBoarding */
// challengeRoute.post("/add", auth.validateAdminToken, joiSchemaValidation.validateBody(addChallenge),
//     challengeController.addChalenge
// );
// challengeRoute.get("/list", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(listOfChallenge),
//     challengeController.listOfChalenge
// );

// challengeRoute.get("/view", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(detailOfChallenge),
//     challengeController.viewChalenge
// );
// challengeRoute.put("/update", auth.validateAdminToken, joiSchemaValidation.validateBody(updateChallenge),
//     challengeController.updateChalenge
// );
// challengeRoute.put("/delete", auth.validateAdminToken, joiSchemaValidation.validateBody(detailOfChallenge),
//     challengeController.deleteChalenge
// );
// challengeRoute.put("/markAsComplete", auth.validateAdminToken, joiSchemaValidation.validateBody(detailOfChallenge),
//     challengeController.markAsCompleteChalenge
// );
// challengeRoute.post("/commentAdd", auth.validateAdminToken, joiSchemaValidation.validateBody(commentAdd),
//     challengeController.addComment
// );
// challengeRoute.get("/commentList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(commentList),
//     challengeController.listOfComments
// );
// challengeRoute.post('/upload', Multer.singleFileUpload("image"), challengeController.uploadFile);

// export default challengeRoute;



