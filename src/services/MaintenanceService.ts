import { Maintenance } from "../models/maintenanceModel";

export default class MaintenanceService {
  public async createMaintenance(maintenanceData: any) {
    try {
      const maintenance = await Maintenance.create(maintenanceData);
      return maintenance;
    } catch (error) {
      throw new Error("Failed to create maintenance");
    }
  }

  public async getMaintenance(maintenanceId: number) {
    try {
      const maintenance = await Maintenance.findByPk(maintenanceId);
      if (!maintenance) {
        throw new Error("Maintenance not found");
      }
      return maintenance;
    } catch (error) {
      throw new Error("Failed to fetch maintenance");
    }
  }

  public async updateMaintenance(maintenanceId: number, maintenanceData: any) {
    try {
      const maintenance = await Maintenance.findByPk(maintenanceId);
      if (!maintenance) {
        throw new Error("Maintenance not found");
      }
      await maintenance.update(maintenanceData);
      return maintenance;
    } catch (error) {
      throw new Error("Failed to update maintenance");
    }
  }

  public async getAllMaintenances() {
    try {
      const maintenances = await Maintenance.findAll();
      return maintenances;
    } catch (error) {
      throw new Error("Failed to fetch maintenances");
    }
  }

  public async deleteMaintenance(maintenanceId: number) {
    try {
      const maintenance = await Maintenance.findByPk(maintenanceId);
      if (!maintenance) {
        throw new Error("Maintenance not found");
      }
      await maintenance.destroy();
    } catch (error) {
      throw new Error("Failed to delete maintenance");
    }
  }
}
