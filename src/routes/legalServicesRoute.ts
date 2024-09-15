import { Router } from "express";
import { LegalServicesController } from "../controllers/legalServicesController";
import * as auth from "../middleware/auth";

const legalServicesController = new LegalServicesController();
const legalServicesRoute = Router();

legalServicesRoute.get("/", auth.validateUserToken, legalServicesController.getLegalServicesByOwner);
legalServicesRoute.post("/create", auth.validateUserToken, legalServicesController.createReport);
legalServicesRoute.get("/:id", auth.validateUserToken, legalServicesController.getReportDetails);
legalServicesRoute.put("/:id", auth.validateUserToken, legalServicesController.updateReport);

export default legalServicesRoute;
