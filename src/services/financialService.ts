// services/financialService.ts

import { Transaction } from "sequelize";
import { Payment } from "../models/paymentModal";
import { PaymentStatus } from "../models/paymentStatus";
import { FinancialSummary } from "../models/financialSummary";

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
      // Fetch all payments for the tenant, property, and owner
      const payments = await Payment.findAll({
        where: {
          tenant_user_id: tenantUserId,
          property_id: propertyId,
          owner_user_id: ownerUserId,
        },
        include: [
          {
            model: PaymentStatus,
            as: "Statuses",
            separate: true,
            order: [["updated_at", "DESC"]],
            limit: 1, // Get the latest status
          },
        ],
        transaction,
      });

      // Initialize financial metrics
      let totalAmountDue = 0;
      let totalAmountPaid = 0;
      let totalCredit = 0;
      let totalAmountPending = 0;

      // Analyze each payment
      payments.forEach((payment) => {
        const latestStatusRecord = payment.Statuses[0];
        const latestStatus = latestStatusRecord
          ? latestStatusRecord.status
          : "unknown";

        // Parse numeric fields safely
        const amountDue = parseFloat(payment.amount_due?.toString() || "0");
        const totalPaid = parseFloat(payment.total_paid?.toString() || "0");
        const currentBalance = parseFloat(payment.balance?.toString() || "0");
        const credit = parseFloat(payment.credit?.toString() || "0");

        if (["paid", "received", "done", "credit"].includes(latestStatus)) {
          totalAmountPaid += totalPaid;
          totalCredit += credit;
        } else if (["partial"].includes(latestStatus)) {
          totalAmountDue += currentBalance;
        } else if (
          [
            "pending",
            "overdue",
            "late",
            "not successful",
            "checking",
            "problem reported",
          ].includes(latestStatus)
        ) {
          totalAmountDue += amountDue - totalPaid;
        }
        // Rejected or unknown statuses are ignored in due and paid calculations
      });

      // Calculate pending amount
      totalAmountPending = totalAmountDue - totalAmountPaid - totalCredit;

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
}

const financialService = new FinancialService();
export default financialService;
