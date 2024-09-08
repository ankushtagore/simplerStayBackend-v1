import { Request, Response } from "express";
import { LegalServicesService } from "../services/legalServices";

const legalServicesService = new LegalServicesService();

export class LegalServicesController {
  public async createReport(req: Request, res: Response) {
    try {
      req.body.owner_user_id = req.user.user_id
      const serviceData = req.body;
      const legalService = await legalServicesService.createReport(serviceData);
      res.status(201).json(legalService);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getReportDetails(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const legalService = await legalServicesService.getReportDetails(parseInt(id, 10));
      res.status(200).json(legalService);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  public async getAllLegalServices(req: Request, res: Response) {
    try {
      const legalServices = await legalServicesService.getAllLegalServices();
      res.status(200).json(legalServices);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

    public async getLegalServicesByOwner(req: Request, res: Response) {
    try {
            console.log("first", req.user)
      const userId = req.user.user_id;
      const legalServices = await legalServicesService.getLegalServicesByOwner(userId);
                  console.log("firlegalServicesst", legalServices)

      res.status(200).json(legalServices);
    } catch (error: any) {
            console.log("first", error)

      res.status(500).json({ error: error.message });
    }
  }

  public async updateReport(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const serviceData = req.body;
      const legalService = await legalServicesService.updateReport(parseInt(id, 10), serviceData);
      res.status(200).json(legalService);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  public async deleteLegalService(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const response = await legalServicesService.deleteLegalService(parseInt(id, 10));
      res.status(200).json(response);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }
}
