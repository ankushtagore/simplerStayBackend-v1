// rentScheduler.js
import cron from "node-cron";
import { Op } from "sequelize";
import { Tenant } from "../models/tenantModel";
import { sequelize } from "../connection";
import moment from "moment-timezone"; // Use moment-timezone for consistent timezone handling
import { Property } from "../models/propertyModel";
import { PaymentStatus } from "../models/paymentStatus";
import { Payment } from "../models/paymentModal";

// Set default timezone for moment.js
moment.tz.setDefault("Asia/Kolkata");

// Helper function to add days to a date using moment.js
const addDays = (date, days) => {
  return moment(date).add(days, "days").format("YYYY-MM-DD");
};

// Rent Scheduler: Runs every 30 seconds to handle rent payments and grace periods
const rentScheduler = cron.schedule(
  "*/30 * * * * *", // Runs every 30 seconds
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
          const moveInDate = moment(tenant.move_in_date, "YYYY-MM-DD");
          const moveOutDate = tenant.move_out_date
            ? moment(tenant.move_out_date, "YYYY-MM-DD")
            : null;
          const property = tenant.property; // Access the associated Property model
          const gracePeriodDays = property?.grace_period_days || 5; // Default to 5 if not set

          console.log("first property", tenant.property);

          // Deactivate tenant if move-out date has passed
          if (moveOutDate && today.isAfter(moveOutDate)) {
            await tenant.update({ status: 2 }, { transaction });
            console.log(
              `Tenant ID ${tenant.user_id} deactivated due to move-out date.`
            );
            continue;
          }

          // Skip tenants who haven't moved in yet
          if (today.isBefore(moveInDate)) {
            console.log(`Tenant ID ${tenant.user_id} has not yet moved in.`);
            continue;
          }

          // Calculate the number of months since move-in date
          let monthDiff = today.diff(moveInDate, "months");

          // If move-out date is before today, adjust monthDiff
          if (moveOutDate && moveOutDate.isBefore(today)) {
            monthDiff = moveOutDate.diff(moveInDate, "months");
          }

          // Ensure monthDiff is not negative
          if (monthDiff < 0) {
            console.log(
              `No payments to process for Tenant ID ${tenant.user_id}.`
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
                tenant_user_id: tenant.user_id,
                payment_date: paymentDateStr,
              },
              transaction,
            });

            if (existingPayment) {
              // Ensure a corresponding PaymentStatus exists
              const latestStatus = await PaymentStatus.findOne({
                where: { payment_id: existingPayment.id },
                order: [["updated_at", "DESC"]],
                transaction,
              });

              if (!latestStatus) {
                // If no status exists, create 'pending'
                await PaymentStatus.create(
                  {
                    payment_id: existingPayment.id,
                    status: "pending",
                    updated_at: moment().format("YYYY-MM-DD"),
                  },
                  { transaction }
                );
              }

              continue;
            }

            // Create a payment entry for the month
            const dueDateStr = paymentMonth.format("YYYY-MM-DD");
            const gracePeriodEndStr = addDays(dueDateStr, gracePeriodDays);

            newPayments.push({
              amount: property.monthly_rent,
              payment_date: dueDateStr,
              due_date: dueDateStr,
              grace_period_end: gracePeriodEndStr,
              description: `Monthly rent for ${paymentMonth.format(
                "MMMM YYYY"
              )}`,
              payment_mode: "cash", // Default payment mode
              owner_user_id: tenant.owner_user_id,
              tenant_user_id: tenant.user_id,
              property_id: tenant.property_id,
              tenant_id: tenant.id, // Use tenant ID
            });

            console.log(
              `Rent payment prepared for Tenant ID: ${
                tenant.user_id
              } for ${paymentMonth.format("MMMM YYYY")}`
            );
          }

          // Bulk create payments
          if (newPayments.length > 0) {
            // Create payments first
            const createdPayments = await Payment.bulkCreate(newPayments, {
              transaction,
            });

            // Create associated 'pending' statuses
            const paymentStatuses = createdPayments.map((payment) => ({
              payment_id: payment.id,
              status: "pending",
              updated_at: moment().format("YYYY-MM-DD"),
            }));

            await PaymentStatus.bulkCreate(paymentStatuses, { transaction });

            console.log(
              `Bulk rent payments created for Tenant ID: ${tenant.user_id}, Count: ${newPayments.length}`
            );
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

// Grace Period Checker: Runs every 30 seconds
const gracePeriodChecker = cron.schedule(
  "*/30 * * * * *", // Runs every 30 seconds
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
          },
          include: [
            {
              model: PaymentStatus,
              as: "Statuses",
              where: {
                status: "pending",
              },
              required: true,
            },
          ],
          transaction,
        });

        for (const payment of overduePayments) {
          // Update payment status to 'late'
          await PaymentStatus.create(
            {
              payment_id: payment.id,
              status: "late",
              updated_at: today,
            },
            { transaction }
          );

          console.log(`Payment ID ${payment.id} is now marked as late.`);

          // Optional: Notify tenant and owner about the late payment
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

export { rentScheduler, gracePeriodChecker };
