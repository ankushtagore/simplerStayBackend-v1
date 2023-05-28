import express from "express";
import { PaymentController } from "../controllers/paymentController";
import * as auth from "../middleware/auth";

const paymentRoute = express.Router();
const paymentController = new PaymentController();

paymentRoute.post("/createPayment", paymentController.createPayment);
paymentRoute.get("/payment/:id", auth.validateUserToken, paymentController.getPayment);
paymentRoute.put("/updatePayment/:id", auth.validateUserToken, paymentController.updatePayment);
paymentRoute.get("/allPayments", auth.validateUserToken, paymentController.getAllPayments);
paymentRoute.delete("/deletePayment/:id", auth.validateUserToken, paymentController.deletePayment);

export default paymentRoute;
