import express from "express";
import * as auth from "../middleware/auth";
import { FinancialSummaryController } from "../controllers/financialSummaryController";

const financialSummaryRoute = express.Router();
const financialSummaryController = new FinancialSummaryController();

financialSummaryRoute.get(
  "/",
  auth.validateUserToken,
  financialSummaryController.getFinancialSummary
);
// {{localEnv}}maintenance/maintenanceData?propertyId=11&senderId=3&senderType=owner

// financialSummaryRoute.put(
//   "/:id",
//   auth.validateUserToken,
//   financialSummaryController.updateMaintenance
// );

export default financialSummaryRoute;
