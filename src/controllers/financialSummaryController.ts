import { Request, Response } from "express";
import { CaseUpdateService } from "../services/caseUpdate";
import { getRole } from "../utils/helperFunction";
import financialService from "../services/financialService";

export class FinancialSummaryController {
  public async getFinancialSummary(req: Request, res: Response) {
    const { propertyId, ownerUserId } = req.query;
    const tenantUserId = req.user.user_id;

    try {
      const summary = await financialService.getFinancialSummary(
        parseInt(tenantUserId, 10),
        parseInt(propertyId, 10),
        parseInt(ownerUserId, 10)
      );

      if (!summary) {
        return res
          .status(404)
          .json({ message: "Financial summary not found." });
      }

      return res.status(200).json(summary);
    } catch (error) {
      return res.status(500).json({ message: "Internal server error." });
    }
  }

  public async getOwnerPaymentSummary(req, res) {
    try {
      const userId = req.user.user_id;
      const totalFinOwner = await financialService.getOwnerPaymentSummary(
        userId
      );
      res.status(200).json(totalFinOwner);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}
