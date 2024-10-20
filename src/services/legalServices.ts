import { LegalServices } from "../models/legalServicesModel";
import { User } from "../models/user";

interface LegalServiceData {
  property_id: number;
  owner_user_id: number;
  tenant_user_id: number;
  description?: string;
  service_cost?: number;
  invoice_date: Date;
  payment_status?: string;
  paid_date?: Date;
  image_url?: string;
}

export class LegalServicesService {
  public async createReport(serviceData: LegalServiceData) {
    try {
      // serviceData.payment_status = serviceData.payment_status || 'unpaid';
      const legalService = await LegalServices.create(serviceData);
      return legalService;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async getReportDetails(id: number) {
    try {
      const legalService = await LegalServices.findByPk(id);
      if (!legalService) {
        throw new Error("LegalService not found");
      }
      return legalService;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async getAllLegalServices() {
    try {
      const legalServices = await LegalServices.findAll();
      return legalServices;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async updateReport(
    id: number,
    serviceData: Partial<LegalServiceData>
  ) {
    try {
      const legalService = await LegalServices.findByPk(id);
      if (!legalService) {
        throw new Error("LegalService not found");
      }
      await legalService.update(serviceData);
      return legalService;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async getLegalServicesByOwner(userId: number, roleId: number) {
    try {
      // Determine the filter condition based on the role
      const whereCondition =
        roleId === 2 ? { owner_user_id: userId } : { tenant_user_id: userId };

      // Fetch the relevant legal services
      const legalServices = await LegalServices.findAll({
        where: whereCondition,
        attributes: [
          "id",
          "report_reason",
          "sender_type",
          "status",
          "receiver_name",
          "owner_user_id",
          "tenant_user_id",
        ],
        raw: true,
      });

      // Check if any legal services were found
      if (!legalServices || legalServices.length === 0) {
        throw new Error("No LegalServices found for the specified user_id");
      }

      // Extract sender IDs based on sender_type
      const senderIds = legalServices
        .map((service) => {
          if (service.sender_type === "tenant") {
            return service.tenant_user_id;
          } else if (service.sender_type === "owner") {
            return service.owner_user_id;
          } else if (service.sender_type === "legal_service") {
            return service.owner_user_id; // Adjust if you have different logic
          }
          return null;
        })
        .filter((id) => id !== null);

      // Get unique sender IDs to minimize queries
      const uniqueSenderIds = [...new Set(senderIds)];

      // Fetch all senders in one query
      const senders = await User.findAll({
        where: { id: uniqueSenderIds },
        attributes: ["id", "name"],
        raw: true,
      });

      // Create a map of senderId to senderName
      const senderMap: { [key: number]: string } = {};
      senders.forEach((sender) => {
        senderMap[sender.id] = sender.name;
      });

      // Attach sender_name to each legalService
      const updatedLegalServices = legalServices.map((service) => {
        let senderId: number | null = null;
        if (service.sender_type === "tenant") {
          senderId = service.tenant_user_id;
        } else if (service.sender_type === "owner") {
          senderId = service.owner_user_id;
        } else if (service.sender_type === "legal_service") {
          senderId = service.owner_user_id; // Adjust if needed
        }

        const senderName =
          senderId && senderMap[senderId] ? senderMap[senderId] : "Unknown";

        return {
          ...service,
          sender_name: senderName,
        };
      });

      return updatedLegalServices;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async deleteLegalService(id: number) {
    try {
      const legalService = await LegalServices.findByPk(id);
      if (!legalService) {
        throw new Error("LegalService not found");
      }
      await legalService.destroy();
      return { message: "LegalService deleted successfully" };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}
