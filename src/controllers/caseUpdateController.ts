import { Request, Response } from "express";
import { CaseUpdateService } from "../services/caseUpdate";
import { getRole } from "../utils/helperFunction";

const caseUpdateService = new CaseUpdateService();

export class CaseUpdateController {
  public async createCaseUpdate(req: Request, res: Response) {
    try {
      req.body.user_id = req.user.user_id;
      req.body.user_type = getRole(req.user.role_id)
      const data = req.body;
      const caseUpdate = await caseUpdateService.createCaseUpdate(data);
      res.status(201).json(caseUpdate);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getCaseUpdateById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const caseUpdate = await caseUpdateService.getCaseUpdateById(Number(id));
      if (caseUpdate) {
        res.status(200).json(caseUpdate);
      } else {
        res.status(404).json({ error: "CaseUpdate not found" });
      }
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  public async updateCaseUpdate(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;
      const updatedCaseUpdate = await caseUpdateService.updateCaseUpdate(Number(id), data);
      if (updatedCaseUpdate) {
        res.status(200).json(updatedCaseUpdate);
      } else {
        res.status(404).json({ error: "CaseUpdate not found" });
      }
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  public async deleteCaseUpdate(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await caseUpdateService.deleteCaseUpdate(Number(id));
      if (deleted) {
        res.status(204).json();
      } else {
        res.status(404).json({ error: "CaseUpdate not found" });
      }
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
