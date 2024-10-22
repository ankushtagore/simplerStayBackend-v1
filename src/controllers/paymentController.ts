// controllers/paymentController.ts

import { Request, Response } from "express";
import { PaymentService } from "../services/paymentService";

const paymentService = new PaymentService();

export class PaymentController {
  public async createPaymentRequest(req: Request, res: Response) {
    try {
      req.body.tenant_user_id = req.user.user_id;
      const paymentData = req.body;
      const payment = await paymentService.createPaymentRequest(paymentData);
      res.status(201).json(payment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
  /**
   * Create a new payment (Tenant)
   */
  public async createPayment(req: Request, res: Response) {
    try {
      req.body.tenant_user_id = req.user.user_id;
      const paymentData = req.body;
      const payment = await paymentService.createPayment(paymentData);
      res.status(201).json(payment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Retrieve payments by owner or tenant ID based on user type
   */
  public async getPaymentbySenderId(req: Request, res: Response) {
    try {
      const userType = req.user.role_id === 2 ? "owner" : "tenant";
      const payment = await paymentService.getPaymentByOwnerId(
        userType,
        req.user.user_id
      );
      res.json(payment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getPaymentDetailsOfTenant(req: Request, res: Response) {
    try {
      const userType = req.user.role_id === 2 ? "owner" : "tenant";
      const tenantUserId = parseInt(req.params.tenantUserId);
      const ownerUserId = parseInt(req.user.user_id);
      const payment = await paymentService.getPaymentDetailsOfTenant(
        userType,
        tenantUserId,
        ownerUserId
      );
      res.json(payment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Retrieve payments by tenant ID
   */
  public async getPaymentByTenantId(req: Request, res: Response) {
    try {
      console.log("first", req);

      const userType = "tenant";
      const payment = await paymentService.getPaymentByTenantId(
        userType,
        req.user.user_id
      );
      res.json(payment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getPaymentRequest(req: Request, res: Response) {
    try {
      console.log("first", req);
      const tenantUserId = parseInt(req.params.tenantUserId);

      const payment = await paymentService.getPaymentRequest(
        req.user.user_id,
        tenantUserId
      );
      res.json(payment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Retrieve a specific payment by ID
   */
  public async getPayment(req: Request, res: Response) {
    try {
      const paymentId = parseInt(req.params.id);
      const payment = await paymentService.getPayment(paymentId);
      res.json(payment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Retrieve payments by property ID
   */
  public async getPaymentsByPropertyId(req: Request, res: Response) {
    try {
      const propertyId = parseInt(req.params.id);
      const payment = await paymentService.getPaymentsByPropertyId(propertyId);
      res.json(payment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Retrieve all payments
   */
  public async getAllPayments(req: Request, res: Response) {
    try {
      const payments = await paymentService.getAllPayments();
      res.json(payments);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Update the status of a payment (Owner)
   */
  public async updatePaymentStatus(req: Request, res: Response) {
    try {
      const requestId = parseInt(req.params.id);
      const userId = parseInt(req.user.user_id);

      const payment = await paymentService.updatePaymentStatus(
        requestId,
        userId
      );
      res.json(payment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Delete a payment by ID
   */
  public async deletePayment(req: Request, res: Response) {
    try {
      const paymentId = parseInt(req.params.id);
      await paymentService.deletePayment(paymentId);
      res.json({ message: "Payment deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
