import adminRoute from "./adminRoute";
const express = require('express');
const router = express.Router();
import * as tenantController from "./../controllers/tenantController"
// import userRoute from "./userRoute";
// import counselorRoute from "./counselorRoute";
// import challengeRoute from './challengesRoute';
// import meetingRoute from "./meetingRoute";
// import castRoute from "./castRoute";
// import contentCreatorRoute from "./contentCreatorRoute";
// import eventContentRoute from "./eventContentRoute";
// import sosRoute from "./sosRoute";
// import homeScreenRoute from "./homeScreenRoute";
// import addictionRoute from "./addictionRoute";
// import userRecentSearchRoute from './userRecentSearchRoute';
// import reviewRoute from './reviewRoute';
// import bankRoute from './bankRoute';
// import blockedUserRoute from './blockedRoute';
// import birthdayRoute from './birthdayRoutes';
// import favoutieRoute from "./favouriteRoute";
// import playlistRoute from "./playlistRoutes";
// const ROUTE_PREFIX = process.env.ROUTE_PREFIX;
module.exports = function (app) {
  app.use(`localhost:3000/admin`, adminRoute);

  router.get('/', tenantController.getAllTenants);
router.get('/:id', tenantController.getTenantById);
router.post('/', tenantController.createTenant);
router.put('/:id', tenantController.updateTenant);
router.delete('/:id', tenantController.deleteTenant);
//   app.use(`${ROUTE_PREFIX}/user`, userRoute);
//   app.use(`${ROUTE_PREFIX}/counselor`, counselorRoute);
//   app.use(`${ROUTE_PREFIX}/meeting`, meetingRoute);
//   app.use(`${ROUTE_PREFIX}/eventContent`, eventContentRoute);
//   app.use(`${ROUTE_PREFIX}/challenge`, challengeRoute);
//   app.use(`${ROUTE_PREFIX}/contentCreator`, contentCreatorRoute);
//   app.use(`${ROUTE_PREFIX}/cast`, castRoute);
//   app.use(`${ROUTE_PREFIX}/sos`, sosRoute);
//   app.use(`${ROUTE_PREFIX}/homeScreen`, homeScreenRoute);
//   app.use(`${ROUTE_PREFIX}/addiction`, addictionRoute);
//   app.use(`${ROUTE_PREFIX}/recentSearch`, userRecentSearchRoute);
//   app.use(`${ROUTE_PREFIX}/review`, reviewRoute);
//   app.use(`${ROUTE_PREFIX}/bank`, bankRoute);
//   app.use(`${ROUTE_PREFIX}/blockUser`, blockedUserRoute);
//   app.use(`${ROUTE_PREFIX}/birthday`, birthdayRoute);
//   app.use(`${ROUTE_PREFIX}/favourite`, favoutieRoute);
//   app.use(`${ROUTE_PREFIX}/playlist`, playlistRoute);

};

// import express from "express";
// const legalServiceRoute = express.Router();
// // import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// // import * as auth from "../middleware/auth";
// // import { AddictionManagementController } from "../controllers/legalServicesController";
// // import { addAddiction } from "../apiSchema/propertySchema";

// // const addictionManagementController = new AddictionManagementController();



// legalServiceRoute.post("/", () => console.log("dwdwdwd"));
// // addictionRoute.get("/list", addictionManagementController.listAddiction);

// // export default addictionRoute

