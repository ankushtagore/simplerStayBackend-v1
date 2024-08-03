// routes/invitesRoutes.js
import express from "express";
import invitesController from "../controllers/invitesController";
import * as auth from "../middleware/auth";

const invitesRoute = express.Router();

invitesRoute.post("/send",  auth.validateUserToken, invitesController.sendInvite);
invitesRoute.get("/",  auth.validateUserToken, invitesController.getInvite);
invitesRoute.post("/accept/:token",  auth.validateUserToken, invitesController.acceptInvite);

export default invitesRoute;
