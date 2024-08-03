import { Maintenance } from "../models/maintenanceModel";

export class MaintenanceService {
  public async createMaintenance(maintenanceData) {
    try {
      console.log("first",maintenanceData)
      const maintenance = await Maintenance.create(maintenanceData);
            console.log("maintenance",maintenance)

      return maintenance;
    } catch (error) {
      throw new Error(error.message);
    }
  }

public async getMaintenanceBySenderId(propertyId:number, senderType:any, senderId:number) {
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

    // Calculate the count of maintenance requests
    const maintenanceCount = maintenance.length;

    // Return the maintenance data along with the count
    return { maintenance, count: maintenanceCount };
  } catch (error) {
    console.error(error);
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
