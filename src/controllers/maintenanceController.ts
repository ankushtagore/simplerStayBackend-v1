import { MaintenanceService } from "../services/MaintenanceService";

const maintenanceService = new MaintenanceService();
export class MaintenanceController {
  public async createMaintenance(req,res) {
    try {
      req.body.sender_id = req.user.user_id
      const maintenanceData = req.body;
      const maintenance = await maintenanceService.createMaintenance(maintenanceData);
      res.status(201).json(maintenance);
    } catch (error) {
      res.status(500).json({ error: error.message});
    }
  }

  public async getMaintenance(req,res) {
    try {
      const { id } = req.params;
      // Get maintenance by ID using the service
      const maintenance = await maintenanceService.getMaintenance(id);
      res.json(maintenance);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch maintenance data" });
    }
  }

    public async getMaintenancebySenderId(req,res) {
    try {

      const { propertyId, senderType } = req.query
      const senderId = req.user.user_id
      const {userType} = req.params

      // Get maintenance by ID using the service
      const maintenance = await maintenanceService.getMaintenanceBySenderId(propertyId, senderType, senderId, userType);

      res.json(maintenance);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch maintenances " + error.message });
    }
  }

  public async updateMaintenance(req,res) {
    try {
      const { id } = req.params;
      const maintenanceData = req.body;

      // Update maintenance using the service
      const maintenance = await maintenanceService.updateMaintenance(parseInt(id), maintenanceData);

      res.json(maintenance);
    } catch (error) {
      res.status(500).json({ error: "Failed to update maintenance" });
    }
  }

  public async getAllMaintenances(req,res) {
    try {
      // Get all maintenances using the service
      const maintenances = await maintenanceService.getAllMaintenances();

      res.json(maintenances);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch maintenances" });
    }
  }

  public async deleteMaintenance(req,res) {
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
