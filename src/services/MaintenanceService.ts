import { Maintenance } from "../models/maintenanceModel";

export class MaintenanceService {
  public async createMaintenance(maintenanceData) {
    try {
      const maintenance = await Maintenance.create(maintenanceData);
      return maintenance;
    } catch (error) {
      throw new Error(error.message);
    }
  }

public async getMaintenanceBySenderId(propertyId, senderType, senderId) {
  try {
    const whereCondition = {};
    const parameters = [
      { key: 'property_id', value: propertyId },
      { key: 'sender_type', value: senderType },
      { key: 'sender_id', value: senderId }
    ];

    parameters.forEach(param => {
      if (param.value) {
        whereCondition[param.key] = param.value;
      }
    });

    const maintenance = await Maintenance.findAll({
      where: whereCondition
    });

    if (!maintenance || maintenance.length === 0) {
      throw new Error("Maintenance not found");
    }

    return maintenance;
  } catch (error) {
    throw new Error("Failed to fetch maintenances");
  }
}


  public async getMaintenance(maintenanceId) {
    try {
      const maintenance = await Maintenance.findByPk(maintenanceId);
      if (!maintenance) {
        throw new Error("Maintenance not found");
      }
      return maintenance;
    } catch (error) {
      throw new Error("Failed to fetch maintenance ");
    }
  }

  public async updateMaintenance(maintenanceId, maintenanceData: any) {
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
      throw new Error("Failed to fetch maintenances list");
    }
  }

  public async deleteMaintenance(maintenanceId) {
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
