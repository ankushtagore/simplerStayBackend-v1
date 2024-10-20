// services/financialService.ts

import { Transaction } from "sequelize";
import { Payment } from "../models/paymentModal";
import { PaymentStatus } from "../models/paymentStatus";
import { FinancialSummary } from "../models/financialSummary";

/**
 * FinancialService handles operations related to financial summaries.
 */
export class FinancialService {
  /**
   * Recalculates and updates the financial summary for a tenant, property, and owner.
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
      let totalAmountPending = 0;

      // Analyze each payment
      payments.forEach((payment) => {
        const latestStatusRecord = payment.Statuses[0];
        const latestStatus = latestStatusRecord
          ? latestStatusRecord.status
          : "unknown";
        if (payment.amount_due === null || payment.amount_due === undefined) {
          console.warn(
            `Payment ID ${payment.id} has null or undefined amount_due.`
          );
          return; // Skip this payment in calculations
        }
        const amount = parseFloat(payment.amount_due.toString());

        if (["paid", "received", "done"].includes(latestStatus)) {
          totalAmountPaid += amount;
        } else if (
          [
            "pending",
            "overdue",
            "late",
            // "initiated",
            "not successful",
            "checking",
            "problem reported",
          ].includes(latestStatus)
        ) {
          totalAmountDue += amount;
        }
        // Rejected payments are ignored in due and paid calculations
      });

      // Calculate pending amount
      totalAmountPending = totalAmountDue - totalAmountPaid;

      // Upsert the financial summary
      await FinancialSummary.upsert(
        {
          tenant_user_id: tenantUserId,
          property_id: propertyId,
          owner_user_id: ownerUserId,
          total_amount_due: totalAmountDue,
          total_amount_paid: totalAmountPaid,
          total_amount_pending: totalAmountPending,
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
      ); // Enhanced error message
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
