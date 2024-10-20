// services/paymentService.ts

import { Tenant } from "../models/tenantModel";
import { Owner } from "../models/ownerModel";
import { User } from "../models/user";
import { Property } from "../models/propertyModel";
import moment from "moment";
import { sequelize } from "../connection";
// Import the helper function
import { Op, Transaction } from "sequelize";
import { Payment } from "../models/paymentModal";
import { PaymentStatus } from "../models/paymentStatus";
import financialService from "./financialService";
import { FinancialSummary } from "../models/financialSummary";
import { PaymentRequest } from "../models/paymentRequestModal";
import { PaymentTransactions } from "../models/paymentTransactions";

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
  payment_mode?: string; // Changed to string to match earlier validation
  property_id?: number;
  tenant_id: number;
  owner_id: number;
  user_id: number;
}

export class PaymentService {
  // initiated by tenant
  public async createPaymentRequest(paymentRequestData: any) {
    const transaction = await sequelize.transaction();
    try {
      // Validate tenant and property existence
      const property = await Property.findOne({
        where: { id: paymentRequestData.property_id },
        transaction,
      });

      if (!property) {
        throw new Error("Property not found");
      }

      // Create PaymentRequest
      const paymentRequest = await PaymentRequest.create(paymentRequestData, {
        transaction,
      });

      // Optionally, notify the owner about the new payment request
      // await NotificationService.notifyOwner(paymentRequest.owner_user_id, paymentRequest);

      await transaction.commit();
      return paymentRequest;
    } catch (error: any) {
      await transaction.rollback();
      throw new Error(error.message);
    }
  }

  /**
   * Create a new payment and set initial status to "initiated".
   * @param paymentData - Data for the new payment
   * @returns The created payment
   */ public async getPaymentRequest(ownerUserId: number) {
    try {
      const payment = await PaymentRequest.findAll({
        where: { owner_user_id: ownerUserId },
      });

      if (!payment) {
        throw new Error("Payment Request not found");
      }
      return payment;
    } catch (error: any) {
      throw new Error("Failed to fetch payment request");
    }
  }

  public async createPayment(paymentData: any) {
    const transaction = await sequelize.transaction();
    try {
      // Parse the tenant's payment amount
      let remainingAmount = parseFloat(paymentData.amount);
      if (isNaN(remainingAmount) || remainingAmount <= 0) {
        throw new Error("Invalid payment amount");
      }

      // Fetch the property to retrieve monthly_rent
      const property = await Property.findOne({
        where: { id: paymentData.property_id },
        transaction,
      });

      if (!property) {
        throw new Error("Property not found");
      }

      const monthlyRent = parseFloat(property.monthly_rent.toString());
      if (isNaN(monthlyRent) || monthlyRent <= 0) {
        throw new Error("Invalid monthly rent for the property");
      }

      // Fetch all payments for the tenant and property with latest status 'pending' or 'partial', ordered by due_date ascending
      const pendingPayments = await Payment.findAll({
        where: {
          tenant_user_id: paymentData.tenant_user_id,
          property_id: paymentData.property_id,
        },
        include: [
          {
            model: PaymentStatus,
            as: "Statuses",
            separate: true,
            order: [["updated_at", "DESC"]],
            limit: 1,
            where: {
              status: ["pending", "partial"],
            },
          },
        ],
        order: [["due_date", "ASC"]],
        transaction,
      });

      const updatedPayments = [];

      for (const payment of pendingPayments) {
        if (remainingAmount <= 0) break; // Exit loop if no amount left to apply

        // Calculate the total amount paid so far for this payment
        const totalPaid = 1;
        //  payment.payment_transactions
        //   ? payment.payment_transactions.reduce(
        //       (acc: number, txn: any) => acc + parseFloat(txn.amount),
        //       0
        //     )
        //   : 0;

        const amountNeeded = monthlyRent - totalPaid;

        if (amountNeeded <= 0) continue; // Skip if already fully paid

        // Determine the amount to apply to this payment
        const amountToApply = Math.min(remainingAmount, amountNeeded);
        if (amountToApply <= 0) continue; // Skip if no amount is needed

        // Append the new transaction
        const transactions = [];
        // payment.payment_transactions || [];
        // transactions.push({
        //   amount: amountToApply.toFixed(2),
        //   date: moment().toDate(),
        //   description: paymentData.description,
        // });
        // payment.payment_transactions = transactions;

        // Update the payment record
        await payment.save({ transaction });

        // Determine the new status based on the updated amount
        const newTotalPaid = totalPaid + amountToApply;
        const newStatus = newTotalPaid >= monthlyRent ? "initiated" : "partial";

        // Create a new PaymentStatus record
        await PaymentStatus.create(
          {
            payment_id: payment.id,
            status: newStatus,
            updated_at: moment().toDate(),
          },
          { transaction }
        );

        // Update the financial summary
        await financialService.updateFinancialSummary(
          payment.tenant_user_id,
          payment.property_id,
          payment.owner_user_id,
          transaction
        );

        // Push the updated payment to the array to return later
        updatedPayments.push(payment);

        // Deduct the applied amount from the remaining amount
        remainingAmount -= amountToApply;
      }

      // If there's remaining amount after covering all pending payments, handle it
      if (remainingAmount > 0) {
        // Option 1: Create a new payment for future rent
        const futureDueDate = moment(paymentData.payment_date)
          .add(1, "months")
          .startOf("month")
          .format("YYYY-MM-DD");

        const newPayment = await Payment.create(
          {
            tenant_user_id: paymentData.tenant_user_id,
            property_id: paymentData.property_id,
            owner_user_id: paymentData.owner_user_id,
            amount: monthlyRent.toFixed(2), // Set amount due for future rent
            payment_date: paymentData.payment_date,
            due_date: futureDueDate,
            description: paymentData.description,
            payment_mode: paymentData.payment_mode,
            upi_id:
              paymentData.payment_mode === "upi" ? paymentData.upi_id : null,
            // payment_transactions: [
            //   {
            //     amount: remainingAmount.toFixed(2),
            //     date: moment().toDate(),
            //     description: paymentData.description,
            //   },
            // ],
          },
          { transaction }
        );

        // Determine the status based on the payment amount
        const initialStatus =
          remainingAmount >= monthlyRent ? "initiated" : "partial";

        // Create a new PaymentStatus record
        await PaymentStatus.create(
          {
            payment_id: newPayment.id,
            status: initialStatus,
            updated_at: moment().toDate(),
          },
          { transaction }
        );

        // Update the financial summary
        await financialService.updateFinancialSummary(
          newPayment.tenant_user_id,
          newPayment.property_id,
          newPayment.owner_user_id,
          transaction
        );

        // Push the new payment to the array to return later
        updatedPayments.push(newPayment);
      }

      // Commit the transaction
      await transaction.commit();

      // Return all updated and newly created payments
      return updatedPayments;
    } catch (error: any) {
      // Rollback the transaction in case of any error
      await transaction.rollback();
      throw new Error(error.message);
    }
  }

  /**
   * Update the status of a payment (approve/reject).
   * @param paymentId - ID of the payment to update
   * @param status - New status ("received", "paid", or "rejected")
   * @param userId - ID of the user performing the update (must be the owner)
   * @returns An object containing the update result and financial summary
   */
  public async updatePaymentStatus(requestId: number, ownerUserId: number) {
    const transaction = await sequelize.transaction();
    try {
      // Step 1: Fetch the PaymentRequest
      const paymentRequest = await PaymentRequest.findOne({
        where: {
          id: requestId,
          owner_user_id: ownerUserId,
          status: "initiated",
        },
        transaction,
      });

      if (!paymentRequest) {
        throw new Error("Payment request not found or already processed.");
      }

      // Step 2: Fetch existing Payment with balance > 0
      let payment = await Payment.findOne({
        where: {
          tenant_user_id: paymentRequest.tenant_user_id,
          property_id: paymentRequest.property_id,
          balance: { [Op.gt]: 0 },
        },
        order: [["due_date", "ASC"]], // Oldest due date first
        transaction,
      });

      const paymentAmount = parseFloat(paymentRequest.requested_amount);

      if (payment) {
        // Existing pending payment found
        const newTotalPaid = parseFloat(payment.total_paid) + paymentAmount;
        const newBalance = payment.balance - paymentAmount;

        if (newBalance < 0) {
          // Payment exceeds the current balance; calculate the excess as credit
          const excessAmount = Math.abs(newBalance);

          // Update Payment
          payment.total_paid = newTotalPaid.toFixed(2);
          payment.balance = "0.00"; // Balance is fully paid
          payment.credit = (parseFloat(payment.credit) + excessAmount).toFixed(
            2
          ); // Add excess to credit
          payment.status = "paid";
          await payment.save({ transaction });

          // Log Status Change
          await PaymentStatus.create(
            {
              payment_id: payment.id,
              status: "paid",
              updated_at: moment().toDate(),
            },
            { transaction }
          );

          // Log the excess as a separate credit transaction (Optional)
          await PaymentStatus.create(
            {
              payment_id: payment.id,
              status: "credit",
              updated_at: moment().toDate(),
            },
            { transaction }
          );

          // Update FinancialSummary with the payment and credit
          await financialService.updateFinancialSummary(
            payment.tenant_user_id,
            payment.property_id,
            payment.owner_user_id,
            transaction
          );
        } else {
          // Payment does not exceed the balance; regular partial or full payment
          payment.total_paid = newTotalPaid.toFixed(2);
          payment.balance = newBalance.toFixed(2);
          payment.status = newBalance === 0 ? "paid" : "partial";
          await payment.save({ transaction });

          // Create PaymentStatus entry
          await PaymentStatus.create(
            {
              payment_id: payment.id,
              status: payment.status,
              updated_at: moment().toDate(),
            },
            { transaction }
          );

          // Update FinancialSummary
          await financialService.updateFinancialSummary(
            payment.tenant_user_id,
            payment.property_id,
            payment.owner_user_id,
            transaction
          );
        }
      } else {
        // No pending payments; treat as advance payment
        // Check if there's existing credit to apply
        const existingCreditPayment = await Payment.findOne({
          where: {
            tenant_user_id: paymentRequest.tenant_user_id,
            property_id: paymentRequest.property_id,
            credit: { [Op.gt]: 0 },
          },
          transaction,
        });

        if (existingCreditPayment) {
          // Apply existing credit to the new payment
          const existingCredit = parseFloat(existingCreditPayment.credit);
          const newBalance = paymentAmount - existingCredit;

          if (newBalance < 0) {
            // PaymentAmount is less than existing credit; reduce credit
            existingCreditPayment.credit = (
              existingCredit - paymentAmount
            ).toFixed(2);
            await existingCreditPayment.save({ transaction });

            // Create PaymentStatus as credit adjustment
            await PaymentStatus.create(
              {
                payment_id: existingCreditPayment.id,
                status: "credit_adjustment",
                updated_at: moment().toDate(),
              },
              { transaction }
            );

            // No new Payment needed as the credit covers the payment
          } else {
            // PaymentAmount covers the credit and exceeds it; use all credit and create a new Payment for the remaining amount
            existingCreditPayment.credit = "0.00"; // Clear existing credit
            await existingCreditPayment.save({ transaction });

            // Create PaymentStatus for credit used
            await PaymentStatus.create(
              {
                payment_id: existingCreditPayment.id,
                status: "credit_used",
                updated_at: moment().toDate(),
              },
              { transaction }
            );

            // Create new Payment with the remaining amount
            const newPayment = await Payment.create(
              {
                tenant_user_id: paymentRequest.tenant_user_id,
                property_id: paymentRequest.property_id,
                owner_user_id: paymentRequest.owner_user_id,
                amount_due: paymentAmount.toFixed(2), // Total obligation
                total_paid: newBalance.toFixed(2), // Amount paid towards the obligation
                balance: "0.00", // Balance remains zero after payment
                credit: "0.00", // No credit initially
                due_date: moment()
                  .add(1, "months")
                  .startOf("month")
                  .format("YYYY-MM-DD"),
                description: `Advance payment for ${moment()
                  .add(1, "months")
                  .format("MMMM YYYY")}`,
                payment_mode: paymentRequest.payment_mode || "cash",
                status: newBalance === 0 ? "paid" : "partial",
              },
              { transaction }
            );

            // Create PaymentStatus entry for the new payment
            await PaymentStatus.create(
              {
                payment_id: newPayment.id,
                status: newPayment.status,
                updated_at: moment().toDate(),
              },
              { transaction }
            );

            // Update FinancialSummary
            await financialService.updateFinancialSummary(
              newPayment.tenant_user_id,
              newPayment.property_id,
              newPayment.owner_user_id,
              transaction
            );
          }
        } else {
          // No existing credit; create a new Payment as an advance payment
          const newPayment = await Payment.create(
            {
              tenant_user_id: paymentRequest.tenant_user_id,
              property_id: paymentRequest.property_id,
              owner_user_id: paymentRequest.owner_user_id,
              amount_due: paymentAmount.toFixed(2), // Total obligation
              total_paid: paymentAmount.toFixed(2), // Full payment
              balance: "0.00", // No balance remains
              credit: "0.00", // No credit initially
              due_date: moment()
                .add(1, "months")
                .startOf("month")
                .format("YYYY-MM-DD"),
              description: `Advance payment for ${moment()
                .add(1, "months")
                .format("MMMM YYYY")}`,
              payment_mode: paymentRequest.payment_mode || "cash",
              status: "paid",
            },
            { transaction }
          );

          // Create PaymentStatus entry
          await PaymentStatus.create(
            {
              payment_id: newPayment.id,
              status: "paid",
              updated_at: moment().toDate(),
            },
            { transaction }
          );

          // Update FinancialSummary
          await financialService.updateFinancialSummary(
            newPayment.tenant_user_id,
            newPayment.property_id,
            newPayment.owner_user_id,
            transaction
          );
        }
      }

      // Step 3: Update PaymentRequest status to 'approved'
      paymentRequest.status = "approved";
      paymentRequest.updated_at = moment().toDate();
      await paymentRequest.save({ transaction });

      // Commit the transaction
      await transaction.commit();

      return paymentRequest;
    } catch (error) {
      await transaction.rollback();
      throw new Error(`Approval failed: ${error.message}`);
    }
  }

  /**
   * Retrieve the latest status of a payment.
   * @param paymentId - ID of the payment
   * @param transaction - Current database transaction
   * @returns The latest status as a string
   */
  private async getLatestPaymentStatus(
    paymentId: number,
    transaction: Transaction
  ): Promise<string> {
    const latestStatusRecord = await PaymentStatus.findOne({
      where: { payment_id: paymentId },
      order: [["updated_at", "DESC"]],
      transaction,
    });

    return latestStatusRecord ? latestStatusRecord.status : "unknown";
  }

  /**
   * Retrieve financial summaries for a specific owner and property.
   * Includes payments with status "initiated" for approval/rejection.
   * @param ownerUserId - ID of the owner
   * @param propertyId - ID of the property
   * @returns An array of financial summaries with initiated payments
   */
  public async getFinancialSummaries(ownerUserId: number, propertyId: number) {
    try {
      const financialSummaries = await FinancialSummary.findAll({
        where: {
          owner_user_id: ownerUserId,
          property_id: propertyId,
        },
        include: [
          {
            model: Payment,
            as: "Payments",
            include: [
              {
                model: PaymentStatus,
                as: "Statuses",
                separate: true,
                limit: 1,
                order: [["updated_at", "DESC"]],
              },
            ],
          },
        ],
      });

      // Fetch initiated payments for each summary
      const summariesWithInitiatedPayments = await Promise.all(
        financialSummaries.map(async (summary) => {
          const initiatedPayments = await Payment.findAll({
            where: {
              tenant_user_id: summary.tenant_user_id,
              property_id: summary.property_id,
              owner_user_id: summary.owner_user_id,
            },
            include: [
              {
                model: PaymentStatus,
                as: "Statuses",
                where: { status: "initiated" },
                required: false,
                separate: true,
                order: [["updated_at", "DESC"]],
              },
            ],
            transaction: null, // No transaction needed here
          });

          return {
            financialSummary: summary,
            initiatedPayments: initiatedPayments.filter(
              (p) => p.Statuses.length > 0
            ),
          };
        })
      );

      return summariesWithInitiatedPayments;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  /**
   * Delete a payment by its ID.
   * @param paymentId - ID of the payment to delete
   * @returns An object containing a success message
   */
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

  /**
   * Retrieve a payment by its ID.
   * @param paymentId - ID of the payment
   * @returns The payment with associated tenant and owner
   */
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

  /**
   * Retrieve payments by property ID.
   * @param propertyId - ID of the property
   * @returns An array of payments with associated tenant and owner
   */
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

  /**
   * Retrieve all payments.
   * @returns An array of all payments with associated tenant and owner
   */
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

  /**
   * Retrieve payments by owner or tenant ID based on user type
   * @param userType - "owner" or "tenant"
   * @param userId - ID of the user
   * @returns An object containing payments and financial summary
   */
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
            separate: true, // Fetch associated PaymentStatus records separately
            limit: 1, // Limit to the latest status
            order: [["updated_at", "DESC"]], // Order by updated_at descending
          },
          // Removed FinancialSummary inclusion to fix the error
        ],
      });

      // Map payments to include the latest status
      const paymentsWithStatus = payments.map((payment: any) => {
        const latestStatus = payment.Statuses[0]
          ? payment.Statuses[0].status
          : "unknown";
        return {
          id: payment.id,
          amount: payment.amount_due,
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
          status: latestStatus,
          // Removed financialSummary from each payment
        };
      });

      // Fetch FinancialSummary separately and include it in the response
      const financialData = await FinancialSummary.findAll({
        where: {
          ...whereCondition,
          // Add property_id and tenant_user_id if needed
        },
        include: [
          {
            model: User,
            as: "TenantUser", // Ensure this alias matches your association
            attributes: [
              "id",
              "name",
              "email",
              "phone_number",
              "address",
              "image_url",
            ], // Select necessary fields
          },
        ],
      });
      console.log("paymentsWithStatus", financialData);
      return financialData;
      // return {
      //   payments: paymentsWithStatus,
      //   financialSummary: financialSummary,
      // };
    } catch (error: any) {
      // Log more details for better debugging
      console.log(
        `Error in getPaymentByOwnerId for userType: ${userType}, userId: ${userId} - ${error.message}`
      );
      throw new Error(error.message);
    }
  }

  public async getPaymentDetailsOfTenant(
    userType: string | null,
    tenantUserId: number,
    ownerUserId: number
  ) {
    try {
      // Initialize the where condition as an empty object
      let whereCondition: { tenant_user_id?: number; owner_user_id?: number } =
        {};

      // Check if the userType is tenant or owner and set the appropriate condition
      if (userType === "tenant") {
        whereCondition.tenant_user_id = tenantUserId;
      } else if (userType === "owner") {
        whereCondition.tenant_user_id = tenantUserId;
        whereCondition.owner_user_id = ownerUserId;
      } else {
        throw new Error("Invalid userType. It should be 'tenant' or 'owner'.");
      }

      // Fetch payments based on the condition
      const payments = await Payment.findAll({
        where: whereCondition,
        include: [
          {
            model: PaymentStatus,
            as: "Statuses",
            separate: true, // Fetch associated PaymentStatus records separately
            limit: 1, // Limit to the latest status
            order: [["updated_at", "DESC"]], // Order by updated_at descending
          },
          // Removed FinancialSummary inclusion to fix the error
        ],
      });

      // Map payments to include the latest status
      const paymentsWithStatus = payments.map((payment: any) => {
        const latestStatus = payment.Statuses[0]
          ? payment.Statuses[0].status
          : "unknown";
        return {
          id: payment.id,
          amount: payment.amount_due,
          payment_date: payment.payment_date,
          due_date: payment.due_date,
          grace_period_end: payment.grace_period_end,
          description: payment.description,
          payment_mode: payment.payment_mode,
          property_id: payment.property_id,
          tenant_user_id: payment.tenant_user_id,
          deleted_at: payment.deleted_at,
          createdAt: payment.createdAt,
          updatedAt: payment.updatedAt,
          status: latestStatus,
          // Removed financialSummary from each payment
        };
      });

      // Fetch FinancialSummary separately and include it in the response
      // const financialSummary = await FinancialSummary.findAll({
      //   where: {
      //     owner_user_id: userId,
      //     // Add property_id and tenant_user_id if needed
      //   },
      //   include: [
      //     {
      //       model: User,
      //       as: "TenantUser", // Ensure this alias matches your association
      //       attributes: ["id", "name", "email", "phone_number", "address"], // Select necessary fields
      //     },
      //   ],
      // });
      console.log("paymentsWithStatus", paymentsWithStatus);
      return paymentsWithStatus;
      // return {
      //   payments: paymentsWithStatus,
      //   financialSummary: financialSummary,
      // };
    } catch (error: any) {
      // Log more details for better debugging
      console.log(
        `Error in getPaymentByOwnerId for userType: ${userType}, userId: ${tenantUserId} - ${error.message}`
      );
      throw new Error(error.message);
    }
  }

  /**
   * Retrieve payments by tenant ID.
   * @param userType - "tenant"
   * @param userId - ID of the tenant
   * @returns An array of payments with the latest status and property details
   */
  public async getPaymentByTenantId(userType: string | null, userId: number) {
    try {
      // Assuming authentication middleware attaches tenantId to req.user
      const tenantUserId = userId;
      // Fetch payments for the tenant with the latest status
      const payments = await Payment.findAll({
        where: { tenant_user_id: tenantUserId },
        include: [
          {
            model: PaymentStatus,
            as: "Statuses",
            attributes: ["status", "updated_at"],
            separate: true,
            limit: 1,
            order: [["updated_at", "DESC"]],
          },
          {
            model: Property,
            attributes: ["id", "name", "address"], // Include property details if needed
          },
        ],
        order: [["payment_date", "DESC"]],
      });

      // Format the response to include current status
      const formattedPayments = payments.map((payment) => {
        const latestStatus = payment.Statuses[0]
          ? payment.Statuses[0].status
          : "Pending";
        return {
          id: payment.id,
          amount: payment.amount_due,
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
    } catch (error: any) {
      console.error("Error fetching tenant payments:", error);
      throw new Error(error.message);
    }
  }
}
