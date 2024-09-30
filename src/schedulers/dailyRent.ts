// rentScheduler.js
import cron from "node-cron";
import { Op } from "sequelize";
import { Tenant } from "../models/tenantModel";
import { Payment } from "../models/paymentModal";
import { sequelize } from "../connection";
import moment from "moment"; // Import moment for date handling
import { Property } from "../models/propertyModel";
import { PaymentStatus } from "../models/PaymentStatus";

// Helper function to add days to a date using moment.js
const addDays = (date, days) => {
  return moment(date).add(days, "days").toDate();
};

// Rent Scheduler: Runs daily at 2:00 AM IST to handle rent payments and grace periods
const rentScheduler = cron.schedule(
  "0 0 * * 0", // Runs at 00:00 (midnight) every Sunday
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
              attributes: ["grace_period_days"],
            },
          ],
          transaction,
        });

        const today = moment();

        for (const tenant of tenants) {
          const moveInDate = moment(tenant.move_in_date);
          const moveOutDate = tenant.move_out_date
            ? moment(tenant.move_out_date)
            : null;
          const property = tenant.property;
          const gracePeriodDays = property?.grace_period_days || 5; // Default to 5 if not set

          // Deactivate tenant if move-out date has passed
          if (moveOutDate && today.isAfter(moveOutDate)) {
            await tenant.update({ status: 2 }, { transaction });
            console.log(
              `Tenant ID ${tenant.id} deactivated due to move-out date.`
            );
            continue;
          }

          // Skip tenants who haven't moved in yet
          if (today.isBefore(moveInDate, "month")) {
            console.log(`Tenant ID ${tenant.id} has not yet moved in.`);
            continue;
          }

          // Calculate the number of months since move-in date
          let monthDiff = today.diff(moveInDate, "months");

          // If move-out date is before today, adjust monthDiff
          if (moveOutDate && moveOutDate.isBefore(today, "month")) {
            monthDiff = moveOutDate.diff(moveInDate, "months");
          }

          // Determine the last month to process
          const lastMonthToProcess = moveOutDate
            ? moment(moveOutDate).endOf("month")
            : today.endOf("month");

          // Initialize an array to hold new payment records
          const newPayments = [];

          for (let i = 0; i <= monthDiff; i++) {
            const paymentMonth = moment(moveInDate).add(i, "months");
            const startOfMonth = paymentMonth.startOf("month").toDate();
            const endOfMonth = paymentMonth.endOf("month").toDate();

            // Skip future months
            if (paymentMonth.isAfter(today, "month")) {
              continue;
            }

            // Check if a payment already exists for this month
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
                  },
                  { transaction }
                );
              }

              continue;
            }

            // Create a payment entry for the month
            const dueDate = paymentMonth.startOf("month").toDate();
            const gracePeriodEnd = addDays(dueDate, gracePeriodDays); // Due date + grace period

            newPayments.push({
              amount: tenant.property.monthly_rent,
              payment_date: dueDate,
              due_date: dueDate,
              grace_period_end: gracePeriodEnd,
              description: `Monthly rent for ${paymentMonth.format(
                "MMMM YYYY"
              )}`,
              payment_mode: "cash", // Default payment mode
              owner_user_id: tenant.owner_user_id,
              tenant_user_id: tenant.user_id,
              property_id: tenant.property_id,
              tenant_id: tenant.id,
              Statuses: [
                {
                  status: "pending",
                  updated_at: new Date(),
                },
              ],
            });

            console.log(
              `Rent payment prepared for Tenant ID: ${
                tenant.id
              } for ${paymentMonth.format("MMMM YYYY")}`
            );
          }

          // Bulk create payments with associated statuses
          if (newPayments.length > 0) {
            await Payment.bulkCreate(newPayments, {
              include: [{ model: PaymentStatus, as: "Statuses" }],
              transaction,
            });

            console.log(
              `Bulk rent payments created for Tenant ID: ${tenant.id}, Count: ${newPayments.length}`
            );
          }
        }

        // Commit the transaction
        await transaction.commit();
      } catch (error) {
        // Rollback the transaction in case of errors
        await transaction.rollback();
        throw error;
      }
    } catch (error) {
      console.error("Error running rent check scheduler:", error);
    }
  },
  {
    timezone: "Asia/Kolkata",
  }
);

// Grace Period Checker: Runs daily at 3:00 AM IST
const gracePeriodChecker = cron.schedule(
  "0 3 */2 * *", // Runs every 2nd day at 3:00 AM IST
  async () => {
    console.log("Running daily grace period check...");

    try {
      const transaction = await sequelize.transaction();

      try {
        const today = moment();

        // Fetch all pending payments where grace_period_end has passed and status is still 'pending'
        const overduePayments = await Payment.findAll({
          where: {
            grace_period_end: {
              [Op.lt]: today.toDate(), // Grace period has ended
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
              updated_at: today.toDate(),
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
        throw error;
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
