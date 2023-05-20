import express from "express";
const legalServiceRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { AddictionManagementController } from "../controllers/legalServicesController";
// import { addAddiction } from "../apiSchema/propertySchema";

// const addictionManagementController = new AddictionManagementController();



legalServiceRoute.post("/", () => console.log("hello"));
// addictionRoute.get("/list", addictionManagementController.listAddiction);

// export default addictionRoute