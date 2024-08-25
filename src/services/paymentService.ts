import { Tenant } from "../models/tenantModel";
import { Owner } from "../models/ownerModel";
import { Payment } from "../models/paymentModal";
import { User } from "../models/user";

interface PaymentData {
  amount: number;
  payment_date?: Date;
  description?: string;
  image?: string;
  status?: 'pending' | 'received' | 'done' | 'not successful' | 'money returned' | 'checking' | 'problem reported' | 'initiated';
  payment_mode?: number;
  property_id?: number;
  tenant_id: number;
  owner_id: number;
  user_id: number;
}

export class PaymentService {
  public async createPayment(paymentData: PaymentData) {
    try {
      paymentData.status ='initiated'
      const payment = await Payment.create(paymentData);
      return payment;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

public async getPaymentByOwnerId(userType: string | null, userId: number) {
  try {
    // if (propertyId) {
    //   whereCondition.property_id = propertyId;
    // }
        let whereCondition:any
        if (userType==='tenant') {
             whereCondition = { tenant_user_id: userId };
        }
        if (userType==='owner') {
             whereCondition = { owner_user_id: userId };
        }
    const payments = await Payment.findAll({
      where: whereCondition,
      include: [
        {
          model: User,
          as: 'Tenant', // Alias must match the association alias
          attributes: ['id', 'name', 'email', 'phone_number', 'address'], // Select the fields you want
        },
      ],
    });

    if (!payments || payments.length === 0) {
      throw new Error("Payments not found");
    }

    return payments;
  } catch (error: any) {
    console.log("Error in getPaymentByOwnerId:", error.message);
    throw new Error(error.message);
  }
}

  public async getPayment(paymentId: number) {
    try {
      const payment = await Payment.findByPk(paymentId, {
        include: [
          { model: Tenant, attributes: { exclude: [] } },
          { model: Owner, attributes: { exclude: [] } }
        ]
      });

      if (!payment) {
        throw new Error('Payment not found');
      }
      return payment;
    } catch (error: any) {
      throw new Error('Failed to fetch payment');
    }
  }

  public async getPaymentsByPropertyId(propertyId: number) {
    try {
      const payments = await Payment.findAll({
        where: { property_id: propertyId },
        include: [
          { model: Tenant, attributes: { exclude: [] } },
          { model: Owner, attributes: { exclude: [] } }
        ]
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
          { model: Owner, attributes: { exclude: [] } }
        ]
      });
      return payments;
    } catch (error: any) {
      throw new Error('Failed to fetch payments');
    }
  }

  public async updatePayment(paymentId: number, paymentData: PaymentData) {
    try {
      const payment = await Payment.findByPk(paymentId);
      if (!payment) {
        throw new Error('Payment not found');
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
        throw new Error('Payment not found');
      }
      await payment.destroy();
      return { message: 'Payment deleted successfully' };
    } catch (error: any) {
      throw new Error('Failed to delete payment');
    }
  }
}
