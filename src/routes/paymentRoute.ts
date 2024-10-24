import express from "express";
import { PaymentController } from "../controllers/paymentController";
import * as auth from "../middleware/auth";

const paymentRoute = express.Router();
const paymentController = new PaymentController();

paymentRoute.get(
  "/requests/:tenantUserId",
  auth.validateUserToken,
  paymentController.getPaymentRequest
);
paymentRoute.get(
  "/tenant-payment",
  auth.validateUserToken,
  paymentController.getPaymentByTenantId
);
paymentRoute.get(
  "/payment-property/:id",
  auth.validateUserToken,
  paymentController.getPaymentsByPropertyId
);
paymentRoute.put(
  "/:id",
  auth.validateUserToken,
  paymentController.updatePaymentStatus
);
paymentRoute.get(
  "/:userType",
  auth.validateUserToken,
  paymentController.getPaymentbySenderId
);
paymentRoute.post("/", auth.validateUserToken, paymentController.createPayment);
paymentRoute.post(
  "/request",
  auth.validateUserToken,
  paymentController.createPaymentRequest
);
paymentRoute.get("/:id", auth.validateUserToken, paymentController.getPayment);

paymentRoute.get(
  "/tenantdetails/:tenantUserId",
  auth.validateUserToken,
  paymentController.getPaymentDetailsOfTenant
);
// paymentRoute.get("/", auth.validateUserToken, paymentController.getAllPayments);
// paymentRoute.delete("/payment/:id", auth.validateUserToken, paymentController.deletePayment);

export default paymentRoute;
