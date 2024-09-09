import { LegalServices } from "../models/legalServicesModel";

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
        throw new Error('LegalService not found');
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

  public async updateReport(id: number, serviceData: Partial<LegalServiceData>) {
    try {
      const legalService = await LegalServices.findByPk(id);
      if (!legalService) {
        throw new Error('LegalService not found');
      }
      await legalService.update(serviceData);
      return legalService;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

   public async getLegalServicesByOwner(userId: number, roleId:number) {
    try {
      const currUserId = roleId ===2 ? {owner_user_id : userId} : {tenant_user_id: userId};
      const legalServices = await LegalServices.findAll({
        where: currUserId,
        attributes: ['id','report_reason', 'sender_type', 'status', 'receiver_name'], // Specify the relevant fields

      });
      if (!legalServices || legalServices.length === 0) {
        throw new Error('No LegalServices found for the specified owner_user_id');
      }
      return legalServices;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async deleteLegalService(id: number) {
    try {
      const legalService = await LegalServices.findByPk(id);
      if (!legalService) {
        throw new Error('LegalService not found');
      }
      await legalService.destroy();
      return { message: 'LegalService deleted successfully' };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}
