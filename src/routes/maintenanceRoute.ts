import express from "express";
import { MaintenanceController } from "../controllers/maintenanceController";
import * as auth from "../middleware/auth";

const maintenanceRoute = express.Router();
const maintenanceController = new MaintenanceController();

maintenanceRoute.post("/", auth.validateUserToken, maintenanceController.createMaintenance);
maintenanceRoute.get("/:userType", auth.validateUserToken, maintenanceController.getMaintenancebySenderId);
// {{localEnv}}maintenance/maintenanceData?propertyId=11&senderId=3&senderType=owner
maintenanceRoute.get("/details/:id", auth.validateUserToken, maintenanceController.getMaintenance);
maintenanceRoute.put("/:id", auth.validateUserToken, maintenanceController.updateMaintenance);
maintenanceRoute.get("/", auth.validateUserToken, maintenanceController.getAllMaintenances);
maintenanceRoute.delete("/:id", auth.validateUserToken, maintenanceController.deleteMaintenance);

export default maintenanceRoute;
