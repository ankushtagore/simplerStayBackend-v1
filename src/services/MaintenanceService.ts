import { Maintenance } from "../models/maintenanceModel";

export class MaintenanceService {
  public async createMaintenance(maintenanceData) {
    try {
      const maintenance = await Maintenance.create(maintenanceData);
      return maintenance;
    } catch (error) {
      throw new Error('Failed to create maintenance');
    }
  }

  public async getMaintenance(maintenanceId) {
    try {
      const maintenance = await Maintenance.findByPk(maintenanceId);
      if (!maintenance) {
        throw new Error('Maintenance not found');
      }
      return maintenance;
    } catch (error) {
      throw new Error('Failed to fetch maintenance');
    }
  }

  public async getAllMaintenance() {
    try {
      const maintenance = await Maintenance.findAll();
      return maintenance;
    } catch (error) {
      throw new Error('Failed to fetch maintenance');
    }
  }

  public async updateMaintenance(maintenanceId, maintenanceData) {
    try {
      const maintenance = await Maintenance.findByPk(maintenanceId);
      if (!maintenance) {
        throw new Error('Maintenance not found');
      }
      await maintenance.update(maintenanceData);
      return maintenance;
    } catch (error) {
      throw new Error('Failed to update maintenance');
    }
  }

  public async deleteMaintenance(maintenanceId) {
    try {
      const maintenance = await Maintenance.findByPk(maintenanceId);
      if (!maintenance) {
        throw new Error('Maintenance not found');
      }
      await maintenance.destroy();
      return { message: 'Maintenance deleted successfully' };
    } catch (error) {
      throw new Error('Failed to delete maintenance');
    }
  }
}
