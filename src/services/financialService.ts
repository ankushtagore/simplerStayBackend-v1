// services/financialService.ts

import { Sequelize, Transaction } from "sequelize";
import { Payment } from "../models/paymentModal";
import { PaymentStatus } from "../models/paymentStatus";
import { FinancialSummary } from "../models/financialSummary";
import { sequelize } from "../connection";

export class FinancialService {
  /**
   * @param tenantUserId - ID of the tenant
   * @param propertyId - ID of the property
   * @param ownerUserId - ID of the owner
   * @param transaction - Current database transaction
   * @returns Promise resolving to void
   */
  public async updateFinancialSummary(
    tenantUserId: number,
    propertyId: number,
    ownerUserId: number,
    transaction: Transaction
  ): Promise<void> {
    try {
      // Fetch sums from payments
      const paymentSums = await Payment.findOne({
        attributes: [
          [
            Sequelize.literal(`
            COALESCE(SUM(CASE WHEN status NOT IN ('credit', 'surplus_credit') THEN amount_due ELSE 0 END), 0)
          `),
            "totalAmountDue",
          ],
          [
            Sequelize.literal(`
            COALESCE(SUM(CASE WHEN status NOT IN ('credit', 'surplus_credit') THEN total_paid ELSE 0 END), 0)
          `),
            "totalAmountPaid",
          ],
          [
            Sequelize.literal(`
            COALESCE(SUM(CASE WHEN status = 'credit' THEN credit ELSE 0 END), 0)
          `),
            "totalCredit",
          ],
          [
            Sequelize.literal(`
            COALESCE(SUM(CASE WHEN status = 'surplus_credit' THEN credit ELSE 0 END), 0)
          `),
            "surplusCredit",
          ],
        ],
        where: {
          tenant_user_id: tenantUserId,
          property_id: propertyId,
          owner_user_id: ownerUserId,
        },
        transaction,
        raw: true,
      });

      const totalAmountDue = parseFloat(paymentSums.totalAmountDue) || 0.0;
      const totalAmountPaid = parseFloat(paymentSums.totalAmountPaid) || 0.0;
      const totalCredit = parseFloat(paymentSums.totalCredit) || 0.0;
      const surplusCredit = parseFloat(paymentSums.surplusCredit) || 0.0;

      // Calculate net balance
      const netBalance = totalAmountDue - totalAmountPaid - totalCredit;

      let totalAmountPending = 0;
      let updatedSurplusCredit = surplusCredit;

      if (netBalance >= 0) {
        totalAmountPending = netBalance;
      } else {
        totalAmountPending = 0;
        updatedSurplusCredit += -netBalance; // Add surplus overpayment
      }

      // Upsert the financial summary
      await FinancialSummary.upsert(
        {
          tenant_user_id: tenantUserId,
          property_id: propertyId,
          owner_user_id: ownerUserId,
          total_amount_due: totalAmountDue.toFixed(2),
          total_amount_paid: totalAmountPaid.toFixed(2),
          total_credit: totalCredit.toFixed(2),
          total_amount_pending: totalAmountPending.toFixed(2),
          surplus_credit: updatedSurplusCredit.toFixed(2),
          updated_at: new Date(),
        },
        {
          transaction,
        }
      );

      console.log(
        `Financial summary updated for Tenant ID: ${tenantUserId}, Property ID: ${propertyId}, Owner ID: ${ownerUserId}.`
      );
    } catch (error) {
      console.error(
        `Error updating financial summary for Tenant ID: ${tenantUserId}, Property ID: ${propertyId}, Owner ID: ${ownerUserId}:`,
        error
      );
      throw new Error(
        `Failed to update financial summary: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
    }
  }

  /**
   * Retrieves the financial summary for a tenant, property, and owner.
   * @param tenantUserId - ID of the tenant
   * @param propertyId - ID of the property
   * @param ownerUserId - ID of the owner
   * @returns Promise resolving to FinancialSummary object or null if not found
   */

  public async getFinancialSummary(
    tenantUserId: number,
    propertyId: number,
    ownerUserId: number
  ) {
    try {
      // Fetch the financial summary record
      const financialSummary = await FinancialSummary.findOne({
        where: {
          tenant_user_id: tenantUserId,
          property_id: propertyId,
          owner_user_id: ownerUserId,
        },
      });

      if (!financialSummary) {
        console.log(
          `No financial summary found for Tenant ID: ${tenantUserId}, Property ID: ${propertyId}, Owner ID: ${ownerUserId}.`
        );
        return null;
      }

      return financialSummary;
    } catch (error) {
      console.error(
        `Error retrieving financial summary for Tenant ID: ${tenantUserId}, Property ID: ${propertyId}, Owner ID: ${ownerUserId}:`,
        error
      );
      throw new Error(
        `Failed to retrieve financial summary: ${
          error instanceof Error ? error.message : String(error)
        }`
      ); // Enhanced error message
    }
  }

  public async getOwnerPaymentSummary(ownerUserId: number) {
    try {
      const summary = await FinancialSummary.findOne({
        attributes: [
          [
            Sequelize.fn("SUM", Sequelize.col("total_amount_due")),
            "totalAmountDue",
          ],
          [
            Sequelize.fn("SUM", Sequelize.col("total_amount_paid")),
            "totalAmountPaid",
          ],
          [
            Sequelize.fn("SUM", Sequelize.col("total_amount_pending")),
            "totalAmountPending",
          ],
          [Sequelize.fn("SUM", Sequelize.col("total_credit")), "totalCredit"],
        ],
        where: { owner_user_id: ownerUserId },
        raw: true,
      });

      if (!summary || Object.values(summary).every((value) => value === null)) {
        console.log(
          `No financial owner summary found for Owner ID: ${ownerUserId}.`
        );
        return null;
      }

      return {
        totalAmountDue: parseFloat(summary.totalAmountDue) || 0.0,
        totalAmountPaid: parseFloat(summary.totalAmountPaid) || 0.0,
        totalAmountPending: parseFloat(summary.totalAmountPending) || 0.0,
        totalCredit: parseFloat(summary.totalCredit) || 0.0,
      };
    } catch (error) {
      console.error(
        `Error retrieving financial owner summary for Owner ID: ${ownerUserId}:`,
        error
      );
      throw new Error(
        `Failed to retrieve financial summary: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
    }
  }
}

const financialService = new FinancialService();
export default financialService;
