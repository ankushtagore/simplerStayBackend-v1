import express from "express";
import { PaymentController } from "../controllers/paymentController";
import * as auth from "../middleware/auth";

const paymentRoute = express.Router();
const paymentController = new PaymentController();

paymentRoute.post("/", auth.validateUserToken, paymentController.createPayment);
paymentRoute.get("/payment/:id", auth.validateUserToken, paymentController.getPayment);
paymentRoute.get("/paymentOwner", auth.validateUserToken, paymentController.getMaintenancebySenderId);
paymentRoute.get("/payment-property/:id", auth.validateUserToken, paymentController.getPaymentsByPropertyId);
paymentRoute.put("/updatePayment/:id", auth.validateUserToken, paymentController.updatePayment);
paymentRoute.get("/payments", auth.validateUserToken, paymentController.getAllPayments);
paymentRoute.delete("/payment/:id", auth.validateUserToken, paymentController.deletePayment);

export default paymentRoute;
