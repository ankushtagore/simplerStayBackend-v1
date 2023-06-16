import { Request, Response } from "express";
import { MaintenanceService } from "./../services/maintenanceService"

const maintenanceService = new MaintenanceService();

export class MaintenanceController {
  public async createMaintenance(req: Request, res: Response) {
    try {
      // Extract maintenance data from the request body
      const maintenanceData = req.body;

      // Create maintenance using the service
      const maintenance = await maintenanceService.createMaintenance(maintenanceData);

      res.status(201).json(maintenance);
    } catch (error) {
      res.status(500).json({ error: "Failed to create maintenance" });
    }
  }

  public async getMaintenance(req: Request, res: Response) {
    try {
      const { id } = req.params;

      // Get maintenance by ID using the service
      const maintenance = await maintenanceService.getMaintenance(id);

      res.json(maintenance);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch maintenance" });
    }
  }

  public async updateMaintenance(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const maintenanceData = req.body;

      // Update maintenance using the service
      const maintenance = await maintenanceService.updateMaintenance(id, maintenanceData);

      res.json(maintenance);
    } catch (error) {
      res.status(500).json({ error: "Failed to update maintenance" });
    }
  }

  public async getAllMaintenances(req: Request, res: Response) {
    try {
      // Get all maintenances using the service
      const maintenances = await maintenanceService.getAllMaintenances();

      res.json(maintenances);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch maintenances" });
    }
  }

  public async deleteMaintenance(req: Request, res: Response) {
    try {
      const { id } = req.params;

      // Delete maintenance using the service
      await maintenanceService.deleteMaintenance(id);

      res.sendStatus(204);
    } catch (error) {
      res.status(500).json({ error: "Failed to delete maintenance" });
    }
  }
}
