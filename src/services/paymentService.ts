import { Payment } from "../models/paymentModal";

export class PaymentService {
  public async createPayment(paymentData: any) {
    try {
      const payment = await Payment.create(paymentData);
      return payment;
    } catch (error) {
      // Log the error or handle it as needed
      throw new Error('Failed to create payment');
    }
  }

  public async getPaymentByOwnerId(propertyId, ownerId, senderId) {
    try {
      const whereCondition = {};
      const parameters = [
        { key: 'property_id', value: propertyId },
        { key: 'owner_id', value: ownerId },
        { key: 'sender_id', value: senderId }
      ];

      parameters.forEach(param => {
        if (param.value) {
          whereCondition[param.key] = param.value;
        }
      });

      const maintenance = await Payment.findAll({
        where: whereCondition
      });

      if (!maintenance || maintenance.length === 0) {
        throw new Error("Maintenance not found");
      }

      return maintenance;
    } catch (error) {
      throw new Error("Failed to fetch maintenances");
    }
  }

  public async getPayment(paymentId: number) {
    try {
      const payment = await Payment.findByPk(paymentId);
      if (!payment) {
        throw new Error('Payment not found');
      }
      return payment;
    } catch (error) {
      // Log the error or handle it as needed
      throw new Error('Failed to fetch payment');
    }
  }

  public async getPaymentsByPropertyId(propertyId: number) {
    try {
      const payments = await Payment.findAll({ where: { property_id: propertyId } });
      return payments
    } catch (error) {
      console.error(error);
      throw new Error(error);
    }
  }

  public async getAllPayments() {
    try {
      const payments = await Payment.findAll();
      return payments;
    } catch (error) {
      // Log the error or handle it as needed
      throw new Error('Failed to fetch payments');
    }
  }

  public async updatePayment(paymentId: number, paymentData: any) {
    try {
      const payment = await Payment.findByPk(paymentId);
      if (!payment) {
        throw new Error('Payment not found');
      }
      await payment.update(paymentData);
      return payment;
    } catch (error) {
      // Log the error or handle it as needed
      throw new Error('Failed to update payment');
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
    } catch (error) {
      // Log the error or handle it as needed
      throw new Error('Failed to delete payment');
    }
  }
}
