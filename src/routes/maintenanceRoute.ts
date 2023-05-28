import express from "express";
import { MaintenanceController } from "../controllers/maintenanceController";

const maintenanceRoute = express.Router();
const maintenanceController = new MaintenanceController();

maintenanceRoute.post("/maintenance", maintenanceController.createMaintenance);
maintenanceRoute.get("/maintenance/:id", maintenanceController.getMaintenance);
maintenanceRoute.put("/maintenance/:id", maintenanceController.updateMaintenance);
maintenanceRoute.get("/maintenances", maintenanceController.getAllMaintenances);
maintenanceRoute.delete("/maintenance/:id", maintenanceController.deleteMaintenance);

export default maintenanceRoute;
