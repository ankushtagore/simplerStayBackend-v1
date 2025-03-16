// rentScheduler.js
import cron from "node-cron";
import { Op } from "sequelize";
import { Tenant } from "../models/tenantModel";
import { sequelize } from "../connection";
import moment from "moment-timezone"; // Use moment-timezone for consistent timezone handling
import { Property } from "../models/propertyModel";
import { PaymentStatus } from "../models/paymentStatus";
import { Payment } from "../models/paymentModal";
import financialService from "../services/financialService";
import { PaymentTransactions } from "../models/paymentTransactions";
import { AppLogger } from "../utils/app-logger";
import { User } from "../models/user";
import { sendEmail } from "../utils/helperFunction";

// Set default timezone for moment.js
moment.tz.setDefault("Asia/Kolkata");

// Helper function to add days to a date using moment.js
const addDays = (date, days) => {
  return moment(date).add(days, "days").format("YYYY-MM-DD");
};

// Rent Scheduler: Runs every 30 seconds to handle rent payments and grace periods
// Rent Scheduler: Runs every 16th of the month to handle rent payments
const rentScheduler = cron.schedule(
  "0 0 0 15 * *", // Runs every 16th of the month
  // "*/30 * * * * *", // Runs every 30 seconds

  // "0 0 0 16 * *", // Runs every 16th of the month
  async () => {
    console.log("Running rent check scheduler...");

    try {
      const transaction = await sequelize.transaction();

      try {
        // Fetch all active tenants with grace_period_days from the associated Property
        const tenants = await Tenant.findAll({
          where: {
            status: 1, // Active tenants
          },
          include: [
            {
              model: Property,
              attributes: ["grace_period_days", "monthly_rent"],
            },
          ],
          transaction,
        });

        const today = moment().startOf("day"); // Ensure time is set to start of the day

        for (const tenant of tenants) {
          // Parse move_in_date
          let moveInDate = moment(tenant?.move_in_date, "YYYY-MM-DD", true);
          if (!moveInDate.isValid()) {
            moveInDate = null;
          }

          // Parse move_out_date
          let moveOutDate = tenant?.move_out_date
            ? moment(tenant?.move_out_date, "YYYY-MM-DD", true)
            : null;
          if (moveOutDate && !moveOutDate.isValid()) {
            moveOutDate = null;
          }
          // Access the associated Property model included in tenant model
          const property = tenant?.property;
          const gracePeriodDays = property?.grace_period_days || 5; // Default to 5 if not set

          // Deactivate tenant if move-out date has passed
          if (moveOutDate && today.isAfter(moveOutDate)) {
            await Tenant.update(
              { status: 2 },
              {
                where: { id: tenant.id },
                transaction,
              }
            );
            console.log(
              `Tenant ID ${tenant?.user_id} deactivated due to move-out date.`
            );
            continue;
          }

          // Skip tenants who haven't moved in yet
          if (moveInDate && today.isBefore(moveInDate)) {
            console.log(`Tenant ID ${tenant?.user_id} has not yet moved in.`);
            continue;
          }

          // If moveInDate is null, cannot proceed
          if (!moveInDate) {
            console.log(
              `Invalid move-in date for Tenant ID ${tenant?.user_id}.`
            );
            continue;
          }

          // Calculate the number of months since move-in date
          let monthDiff = today.diff(moveInDate, "months");

          // If move-out date is before today, adjust monthDiff
          if (moveOutDate && moveOutDate.isBefore(today)) {
            monthDiff = moveOutDate.diff(moveInDate, "months");
          }

          // Ensure monthDiff (number of months since move-in date) is not negative
          if (monthDiff < 0) {
            console.log(
              `No payments to process for Tenant ID ${tenant?.user_id}.`
            );
            continue;
          }

          // Initialize an array to hold new payment records
          const newPayments = [];

          for (let i = 0; i <= monthDiff; i++) {
            const paymentMonth = moveInDate.clone().add(i, "months");

            // Skip future months
            if (paymentMonth.isAfter(today, "month")) {
              continue;
            }

            const paymentDateStr = paymentMonth.format("YYYY-MM-DD");

            // Check if a payment already exists for this month
            const existingPayment = await Payment.findOne({
              where: {
                tenant_user_id: tenant?.user_id,
                payment_date: paymentDateStr || null,
              },
              transaction,
            });

            if (existingPayment) {
              // Determine if the payment is already paid
              const isPaid = existingPayment.status === "paid";

              if (!isPaid) {
                // If the status is not 'paid', update it to 'pending' if necessary
                if (existingPayment.status !== "pending") {
                  existingPayment.status = "pending";
                  await existingPayment.save({ transaction });

                  // Log Status Change Transaction
                  await PaymentTransactions.create(
                    {
                      payment_id: existingPayment.id,
                      payment_request_id: null,
                      amount: "0.00",
                      transaction_date: new Date(),
                      description: `Status changed to pending`,
                      transaction_type: "status_change",
                    },
                    { transaction }
                  );

                  console.log(
                    `[${moment().format()}] Updated status to 'pending' for Payment ID ${
                      existingPayment.id
                    }.`
                  );
                }
              }

              // If the payment is already paid, do not perform any updates
              continue;
            }

            // Create a payment entry for the month
            const dueDateStr = paymentMonth.format("YYYY-MM-DD");
            const gracePeriodEndStr = moment(dueDateStr)
              .add(gracePeriodDays, "days")
              .format("YYYY-MM-DD");

            if (property?.monthly_rent) {
              newPayments.push({
                amount_due: property?.monthly_rent,
                payment_date: paymentDateStr,
                due_date: dueDateStr,
                grace_period_end: gracePeriodEndStr,
                description: `Monthly rent for ${paymentMonth.format(
                  "MMMM YYYY"
                )}`,
                payment_mode: "cash", // Default payment mode
                owner_user_id: tenant?.owner_user_id,
                tenant_user_id: tenant?.user_id,
                property_id: tenant?.property_id,
                tenant_id: tenant?.id, // Use tenant ID
                total_paid: "0.00",
                balance: property?.monthly_rent,
                status: "pending",
              });
            }

            console.log(
              `Rent payment prepared for Tenant ID: ${
                tenant?.user_id
              } for ${paymentMonth.format("MMMM YYYY")}`
            );
          }

          // Bulk create payments
          if (newPayments.length > 0) {
            // Create payments
            const createdPayments = await Payment.bulkCreate(newPayments, {
              transaction,
            });

            // Log status change for each new payment
            const paymentTransactions = createdPayments.map((payment) => ({
              payment_id: payment.id,
              payment_request_id: null,
              amount: "0.00",
              transaction_date: new Date(),
              status: payment?.status,
              transaction_type: "status_change",
              description: `Status set to ${payment?.status}`,
            }));

            await PaymentTransactions.bulkCreate(paymentTransactions, {
              transaction,
            });

            console.log(
              `Bulk rent payments created for Tenant ID: ${tenant?.user_id}, Count: ${newPayments.length}`
            );
          }

          // Update Financial Summary
          try {
            if (tenant?.property_id) {
              await financialService.updateFinancialSummary(
                tenant?.user_id,
                tenant?.property_id,
                tenant?.owner_user_id,
                transaction
              );
            }
            console.log(
              `[${moment().format()}] Financial summary updated for Tenant ID ${
                tenant?.user_id
              }, Property ID ${tenant?.property_id}, Owner ID ${
                tenant?.owner_user_id
              }.`
            );
          } catch (error) {
            console.error(
              `[${moment().format()}] Error updating financial summary for Tenant ID ${
                tenant.user_id
              }:`,
              error
            );
            throw error; // Rethrow to trigger transaction rollback
          }
        }

        // Commit the transaction
        await transaction.commit();
      } catch (error) {
        // Rollback the transaction in case of errors
        await transaction.rollback();
        console.error("Error in rent check scheduler transaction:", error);
      }
    } catch (error) {
      console.error("Error running rent check scheduler:", error);
    }
  },
  {
    timezone: "Asia/Kolkata",
  }
);

// Grace Period Checker: Runs every 5 days
const gracePeriodChecker = cron.schedule(
  "0 0 0 */5 * *", // Runs every 5 days
  async () => {
    console.log("Running grace period check...");

    try {
      const transaction = await sequelize.transaction();

      try {
        const today = moment().format("YYYY-MM-DD");

        // Fetch all pending payments where grace_period_end has passed and status is still 'pending'
        const overduePayments = await Payment.findAll({
          where: {
            grace_period_end: {
              [Op.lt]: today, // Grace period has ended
            },
            status: "pending",
          },
          transaction,
        });

        for (const payment of overduePayments) {
          // Update payment status to 'pending & due'
          payment.status = "pending & due";
          await payment.save({ transaction });

          // Log Status Change Transaction
          await PaymentTransactions.create(
            {
              payment_id: payment.id,
              payment_request_id: null,
              amount: "0.00",
              transaction_date: new Date(),
              status: payment?.status,
            },
            { transaction }
          );

          // Update Financial Summary
          if (payment?.property_id) {
            await financialService.updateFinancialSummary(
              payment?.tenant_user_id,
              payment?.property_id,
              payment?.owner_user_id,
              transaction
            );
          }

          console.log(
            `Payment ID ${payment?.id} is now marked as pending & due.`
          );

          // Optional: Notify tenant and owner about the pending & due payment
          // await sendLatePaymentNotification(payment);
        }

        // Commit the transaction
        await transaction.commit();
      } catch (error) {
        await transaction.rollback();
        console.error("Error in grace period check transaction:", error);
      }
    } catch (error) {
      console.error("Error running grace period check scheduler:", error);
    }
  },
  {
    timezone: "Asia/Kolkata",
  }
);

async function deleteScheduledAccounts() {
  // AppLogger.info("Running scheduled task: deleteScheduledAccounts");

  try {
    const now = new Date();
    const usersToDelete = await User.findAll({
      where: {
        is_deletion_scheduled: true,
        deletion_scheduled_at: {
          [Op.lte]: now,
        },
      },
    });

    if (usersToDelete.length === 0) {
      // AppLogger.info("No user accounts scheduled for deletion at this time.");
      return;
    }

    for (const user of usersToDelete) {
      await User.destroy({ where: { id: user.id } });
      // AppLogger.info(`Deleted user account: ${user.id} (${user.email})`);

      // Send deletion completed email
      await sendEmail(user);
    }

    AppLogger.info(
      "Scheduled account deletions completed successfully.",
      usersToDelete
    );
  } catch (error) {
    AppLogger.error("Error during scheduled account deletions:", error);
  }
}

/**
 * Initializes the cron job to run the deletion task daily at midnight.
 */
function scheduleDeletionTask() {
  // Schedule the task to run daily at midnight (00:00)
  cron.schedule("0 0 * * *", () => {
    deleteScheduledAccounts();
  });

  // AppLogger.info(
  //   "Scheduled account deletion task initialized to run daily at midnight.",
  //   "ds"
  // );
}

export { rentScheduler, gracePeriodChecker, scheduleDeletionTask };
