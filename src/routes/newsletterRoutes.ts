// routes/invitesRoutes.js
import express from "express";
import newsletterSocyUController from "../controllers/newsletterController";
const newsletterRoute = express.Router();

newsletterRoute.post("/register", newsletterSocyUController.createNewsletter);

export default newsletterRoute;
