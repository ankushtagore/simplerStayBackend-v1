// rentScheduler.js
import cron from "node-cron";
import { Op } from "sequelize";
import { Tenant } from "../models/tenantModel";
import { Payment } from "../models/paymentModal";
import { sequelize } from "../connection";

// Helper function to add days to a date
const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

// Schedule a task to run at 6:30 AM IST on the 1st day of every month
cron.schedule(
  "30 6 1 * *",
  async () => {
    console.log("Running monthly rent check scheduler...");

    try {
      // Start a transaction to ensure data integrity
      const transaction = await sequelize.transaction();

      try {
        // Fetch all active tenants along with their associated Property to get grace_period_days
        const tenants = await Tenant.findAll({
          where: {
            status: 1, // Active tenants
          },
          include: [
            {
              model: sequelize.models.Property,
              attributes: ["grace_period_days"],
            },
          ],
          transaction,
        });

        const today = new Date();

        for (const tenant of tenants) {
          const moveInDate = new Date(tenant.move_in_date);
          const moveOutDate = tenant.move_out_date
            ? new Date(tenant.move_out_date)
            : null;
          const property = tenant.Property; // Access included Property
          const gracePeriodDays = property.grace_period_days || 5; // Default to 5 if not set

          // Deactivate tenant if move-out date has passed
          if (moveOutDate && today > moveOutDate) {
            await tenant.update({ status: 2 }, { transaction }); // Inactive status
            console.log(
              `Tenant ID ${tenant.id} deactivated due to move-out date.`
            );
            continue; // Skip to next tenant
          }

          // Skip tenants who have not yet moved in
          if (today < moveInDate) {
            console.log(`Tenant ID ${tenant.id} has not yet moved in.`);
            continue;
          }

          // Define the current month's start and end dates
          const startOfMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
          );
          const endOfMonth = new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            0,
            23,
            59,
            59
          );

          // Check if payment already exists for the current month
          const existingPayment = await Payment.findOne({
            where: {
              tenant_id: tenant.id,
              payment_date: {
                [Op.gte]: startOfMonth,
                [Op.lte]: endOfMonth,
              },
            },
            transaction,
          });

          if (existingPayment) {
            console.log(
              `Payment already exists for Tenant ID ${tenant.id} for this month.`
            );
            continue; // Skip to next tenant
          }

          // Create payment entry for the current month
          const dueDate = new Date(today.getFullYear(), today.getMonth(), 1); // 1st of current month
          const gracePeriodEnd = addDays(dueDate, gracePeriodDays); // Due date + grace period

          await Payment.create(
            {
              amount: tenant.monthly_rent,
              payment_date: dueDate,
              due_date: dueDate,
              grace_period_end: gracePeriodEnd,
              description: `Monthly rent for ${dueDate.toLocaleString(
                "default",
                { month: "long" }
              )} ${dueDate.getFullYear()}`,
              status: "pending",
              owner_user_id: tenant.owner_user_id,
              tenant_user_id: tenant.user_id,
              property_id: tenant.property_id,
              tenant_id: tenant.id,
            },
            { transaction }
          );

          console.log(`Rent payment created for Tenant ID: ${tenant.id}`);
        }

        // Commit the transaction
        await transaction.commit();
      } catch (error) {
        // Rollback the transaction in case of errors
        await transaction.rollback();
        throw error;
      }
    } catch (error) {
      console.error("Error running monthly rent check scheduler:", error);
    }
  },
  {
    timezone: "Asia/Kolkata", // Ensure scheduler runs in India Standard Time
  }
);

// Schedule a task to run daily at 12:00 AM IST to check for overdue payments
cron.schedule(
  "0 0 * * *",
  async () => {
    console.log("Running daily grace period check scheduler...");

    try {
      // Start a transaction to ensure data integrity
      const transaction = await sequelize.transaction();

      try {
        const today = new Date();

        // Fetch all pending payments where grace_period_end has passed and status is still 'pending'
        const overduePayments = await Payment.findAll({
          where: {
            status: "pending",
            grace_period_end: {
              [Op.lt]: today, // Grace period has ended
            },
          },
          transaction,
        });

        for (const payment of overduePayments) {
          // Update payment status to 'late'
          await payment.update({ status: "late" }, { transaction });

          console.log(`Payment ID ${payment.id} is now marked as late.`);

          // Optional: Notify tenant and owner about the late payment
          // await sendLatePaymentNotification(payment);
        }

        // Commit the transaction
        await transaction.commit();
      } catch (error) {
        // Rollback the transaction in case of errors
        await transaction.rollback();
        throw error;
      }
    } catch (error) {
      console.error("Error running daily grace period check scheduler:", error);
    }
  },
  {
    timezone: "Asia/Kolkata", // Ensure scheduler runs in India Standard Time
  }
);
