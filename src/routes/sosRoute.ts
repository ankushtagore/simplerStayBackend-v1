// import express from "express";
// const sosRoute = express.Router();
// import { SosController } from "../controllers/sosController";
// import * as auth from "../middleware/auth";
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import {sosPost} from "../apiSchema/propertySchema";


// const sosController = new SosController();

// sosRoute.get("/messageList",auth.validateAdminToken,sosController.sosMessagelist)
// sosRoute.get("/postList",auth.validateAdminToken,sosController.sosPostlist)
// sosRoute.get("/info",auth.validateAdminToken,sosController.sosDetail)

// sosRoute.post("/user/post",auth.validateUserToken,joiSchemaValidation.validateBody(sosPost),sosController.addSosPost)
// sosRoute.post("/user/speakToCounsellor",auth.validateUserToken,sosController.speakToCounsellor)
// export default sosRoute