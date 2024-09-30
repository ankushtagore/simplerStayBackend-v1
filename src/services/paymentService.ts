import { Tenant } from "../models/tenantModel";
import { Owner } from "../models/ownerModel";
import { Payment } from "../models/paymentModal";
import { User } from "../models/user";
import { PaymentStatus } from "../models/PaymentStatus";
import { Property } from "../models/propertyModel";

interface PaymentData {
  amount: number;
  payment_date?: Date;
  description?: string;
  image?: string;
  status?:
    | "pending"
    | "received"
    | "done"
    | "not successful"
    | "money returned"
    | "checking"
    | "problem reported"
    | "initiated";
  payment_mode?: number;
  property_id?: number;
  tenant_id: number;
  owner_id: number;
  user_id: number;
}

export class PaymentService {
  public async createPayment(paymentData: PaymentData) {
    try {
      paymentData.status = "initiated";
      const payment = await Payment.create(paymentData);
      return payment;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async getPaymentByOwnerId(userType: string | null, userId: number) {
    try {
      // Initialize the where condition as an empty object
      let whereCondition: { tenant_user_id?: number; owner_user_id?: number } =
        {};

      // Check if the userType is tenant or owner and set the appropriate condition
      if (userType === "tenant") {
        whereCondition.tenant_user_id = userId;
      } else if (userType === "owner") {
        whereCondition.owner_user_id = userId;
      } else {
        throw new Error("Invalid userType. It should be 'tenant' or 'owner'.");
      }

      // Fetch payments based on the condition
      const payments = await Payment.findAll({
        where: whereCondition,
        include: [
          {
            model: User,
            as: "TenantUser", // Ensure this alias matches your association
            attributes: ["id", "name", "email", "phone_number", "address"], // Select necessary fields
          },
          {
            model: PaymentStatus,
            as: "Statuses",
            // attributes: ["status", "updated_at"],
            separate: true, // Fetch associated PaymentStatus records separately
            limit: 1, // Limit to the latest status
            order: [["updated_at", "DESC"]], // Order by updated_at descending
          },
        ],
      });
      // Map payments to include the latest status
      const paymentsWithStatus = payments.map((payment: any) => {
        const latestStatus = payment.Statuses[0]
          ? payment.Statuses[0].status
          : "unknown";
        return {
          id: payment.id,
          amount: payment.amount,
          payment_date: payment.payment_date,
          due_date: payment.due_date,
          grace_period_end: payment.grace_period_end,
          description: payment.description,
          payment_mode: payment.payment_mode,
          property_id: payment.property_id,
          owner_user_id: payment.owner_user_id,
          tenant_user_id: payment.tenant_user_id,
          tenant_id: payment.tenant_id,
          deleted_at: payment.deleted_at,
          createdAt: payment.createdAt,
          updatedAt: payment.updatedAt,
          TenantUser: payment.TenantUser,
          current_status: latestStatus,
        };
      });

      return paymentsWithStatus;
    } catch (error: any) {
      // Log more details for better debugging
      console.log(
        `Error in getPaymentByOwnerId for userType: ${userType}, userId: ${userId} - ${error.message}`
      );
      throw new Error(error.message);
    }
  }

  public async getPaymentByTenantId(userType: string | null, userId: number) {
    try {
      // Assuming authentication middleware attaches tenantId to req.user
      const tenantId = userId;
      // Fetch payments for the tenant with the latest status
      const payments = await Payment.findAll({
        where: { tenant_user_id: tenantId },
        include: [
          {
            model: PaymentStatus,
            as: "Statuses",
            attributes: ["status", "updated_at"],
            separate: true,
            limit: 1,
            order: [["updated_at", "DESC"]],
          },
        ],
        order: [["payment_date", "DESC"]],
      });

      // Format the response to include current status
      const formattedPayments = payments.map((payment) => {
        const latestStatus = payment.Statuses[0]
          ? payment.Statuses[0].status
          : "unknown";
        return {
          id: payment.id,
          amount: payment.amount,
          payment_date: payment.payment_date,
          due_date: payment.due_date,
          grace_period_end: payment.grace_period_end,
          description: payment.description,
          payment_mode: payment.payment_mode,
          property: payment.Property,
          current_status: latestStatus,
          createdAt: payment.createdAt,
          updatedAt: payment.updatedAt,
        };
      });

      return formattedPayments;
    } catch (error) {
      console.error("Error fetching tenant payments:", error);
      throw new Error(error.message);
    }
  }

  public async getPayment(paymentId: number) {
    try {
      const payment = await Payment.findByPk(paymentId, {
        include: [
          { model: Tenant, attributes: { exclude: [] } },
          { model: Owner, attributes: { exclude: [] } },
        ],
      });

      if (!payment) {
        throw new Error("Payment not found");
      }
      return payment;
    } catch (error: any) {
      throw new Error("Failed to fetch payment");
    }
  }

  public async getPaymentsByPropertyId(propertyId: number) {
    try {
      const payments = await Payment.findAll({
        where: { property_id: propertyId },
        include: [
          { model: Tenant, attributes: { exclude: [] } },
          { model: Owner, attributes: { exclude: [] } },
        ],
      });

      return payments;
    } catch (error: any) {
      console.error("Error in getPaymentsByPropertyId:", error.message);
      throw new Error(error.message);
    }
  }

  public async getAllPayments() {
    try {
      const payments = await Payment.findAll({
        include: [
          { model: Tenant, attributes: { exclude: [] } },
          { model: Owner, attributes: { exclude: [] } },
        ],
      });
      return payments;
    } catch (error: any) {
      throw new Error("Failed to fetch payments");
    }
  }

  public async updatePayment(paymentId: number, paymentData: PaymentData) {
    try {
      const payment = await Payment.findByPk(paymentId);
      if (!payment) {
        throw new Error("Payment not found");
      }
      await payment.update(paymentData);
      return payment;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async deletePayment(paymentId: number) {
    try {
      const payment = await Payment.findByPk(paymentId);
      if (!payment) {
        throw new Error("Payment not found");
      }
      await payment.destroy();
      return { message: "Payment deleted successfully" };
    } catch (error: any) {
      throw new Error("Failed to delete payment");
    }
  }
}
