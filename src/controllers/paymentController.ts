import { Request, Response } from "express";
import { PaymentService } from "../services/paymentService";

const paymentService = new PaymentService();

export class PaymentController {
  public async createPayment(req: Request, res: Response) {
    try {
      req.body.tenant_user_id = req.user.user_id;
      const paymentData = req.body;
      const payment = await paymentService.createPayment(paymentData);
      res.status(201).json(payment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getPaymentbySenderId(req, res) {
    try {
      // const { userType } = req.params;
      const userType = req.user.role_id === 2 ? "owner" : "tenant";
      // Get payment by ID using the service
      const payment = await paymentService.getPaymentByOwnerId(
        userType,
        req.user.user_id
      );
      res.json(payment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getPaymentByTenantId(req, res) {
    try {
      // const { userType } = req.params;
      console.log("first", req);

      const userType = "tenant";
      // Get payment by ID using the service
      const payment = await paymentService.getPaymentByTenantId(
        userType,
        req.user.user_id
      );
      res.json(payment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getPayment(req: Request, res: Response) {
    try {
      const paymentId = parseInt(req.params.id);
      const payment = await paymentService.getPayment(paymentId);
      res.json(payment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getPaymentsByPropertyId(req: Request, res: Response) {
    try {
      const propertyId = parseInt(req.params.id);
      const payment = await paymentService.getPaymentsByPropertyId(propertyId);
      res.json(payment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getAllPayments(req: Request, res: Response) {
    try {
      const payments = await paymentService.getAllPayments();
      res.json(payments);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async updatePayment(req: Request, res: Response) {
    try {
      const paymentId = parseInt(req.params.id);
      const paymentData = req.body;
      const payment = await paymentService.updatePayment(
        paymentId,
        paymentData
      );
      res.json(payment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async deletePayment(req: Request, res: Response) {
    try {
      const paymentId = parseInt(req.params.id);
      await paymentService.deletePayment(paymentId);
      res.json({ message: "Payment deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
