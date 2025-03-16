import { Maintenance } from "../models/maintenanceModel";
import { User } from "../models/user";
import { AppLogger } from "../utils/app-logger";
import deviceService from "./deviceTokenService";

export class MaintenanceService {
  public async createMaintenance(maintenanceData) {
    try {
      const ownerId = maintenanceData?.receiver_id;

      const maintenance = await Maintenance.create(maintenanceData);

      // Define the notification data
      const notificationData = {
        title: "New Maintenance Request",
        body: `${maintenanceData?.description} 
        `,
        data: {
          type: "MAINTENANCE_REQUEST", // Identifier for notification type
          maintenanceId: maintenance.id.toString(),
          propertyId: maintenanceData.property_id.toString(),
          urgencyLevel: maintenanceData.urgency_level,
          route: `/MaintenancePage`, // Deep link or in-app route for navigation
          // params: {
          //   maintenanceId: maintenance.id.toString(),
          //   propertyId: maintenanceData.property_id.toString(),
          // },
        },
      };

      await deviceService.sendNotificationToUser(ownerId, notificationData);
      return maintenance;
    } catch (error) {
      AppLogger.error("Error creating maintenance:", error);
      throw new Error(error.message);
    }
  }

  public async getMaintenanceBySenderId(
    propertyId: number,
    senderType: any,
    receiverId: number,
    userType: string
  ) {
    try {
      const whereCondition: any = {};
      const parameters = [
        { key: "property_id", value: propertyId },
        { key: "sender_type", value: senderType },
      ];

      const roleKey = userType === "owner" ? "receiver_id" : "sender_id";
      parameters.push({ key: roleKey, value: receiverId });

      parameters.forEach((param) => {
        if (param.value) {
          whereCondition[param.key] = param.value;
        }
      });

      const maintenance = await Maintenance.findAll({
        where: whereCondition,
        include: [
          {
            model: User,
            as: "sender",
            attributes: ["name", "phone_number"],
            required: true,
          },
        ],
      });

      // if (!maintenance || maintenance.length === 0) {
      //   throw new Error("Maintenance not found");
      // }

      const maintenanceCount = maintenance.length;
      return {
        maintenance,
        count: maintenanceCount,
      };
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
