import express from "express";
import { MaintenanceController } from "../controllers/maintenanceController";

const maintenanceRoute = express.Router();
const maintenanceController = new MaintenanceController();

maintenanceRoute.post("/", maintenanceController.createMaintenance);
maintenanceRoute.get("/maintenanceData", maintenanceController.getMaintenancebySenderId);
maintenanceRoute.get("/:id", maintenanceController.getMaintenance);
maintenanceRoute.put("/:id", maintenanceController.updateMaintenance);
maintenanceRoute.get("/", maintenanceController.getAllMaintenances);
maintenanceRoute.delete("/:id", maintenanceController.deleteMaintenance);

export default maintenanceRoute;
