import { Payment } from "../models/paymentModal";
import { Tenant } from "../models/tenantModel";

export class PaymentService {
  public async createPayment(paymentData: any) {
    try {
      const payment = await Payment.create(paymentData);
      return payment;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async getPaymentByOwnerId(propertyId, ownerId) {
    try {
      const whereCondition = {};
      const parameters = [
        // { key: 'property_id', value: propertyId },
        { key: 'owner_id', value: ownerId },
      ];

      parameters.forEach(param => {
        if (param.value) {
          whereCondition[param.key] = param.value;
        }
      });

      // const payment = await Payment.findAll({
      //   where: whereCondition,
      //   includes: []
      // });
                console.log('data in payments',ownerId)

          const payment = await Payment.findAll({
            where: {
              owner_id: ownerId
            },
            include: {
              model: Tenant,
              attributes: { exclude: [] }
      }
    });
          console.log('data in payments', payment)

      // const tenantId = payment[0].dataValues.tenant_id;



      if (!payment || payment.length === 0) {
        throw new Error("payment not found");
      }

      return payment;
    } catch (error) {
      console.log("error in pay", error.message)
      throw new Error(error.message);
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
      throw new Error('Failed to fetch paymentd');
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
