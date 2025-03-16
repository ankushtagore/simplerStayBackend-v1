// models/paymentStatusModel.js
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Payment } from "./paymentModal";

export const PaymentStatus: any = sequelize.define(
  "PaymentStatus",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    payment_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Payment,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [
            [
              "pending",
              "pending & due",
              "paid",
              "initiated",
              "received",
              "done",
              "not successful",
              "money returned",
              "checking",
              "partial",
              "problem reported",
              "overdue",
              "credit",
              "rejected", // Added "rejected" status
            ],
          ],
          msg: "Invalid status value",
        },
      },
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "payment_statuses",
    timestamps: false,
  }
);

// Define associations
PaymentStatus.belongsTo(Payment, { foreignKey: "payment_id" });
Payment.hasMany(PaymentStatus, { foreignKey: "payment_id", as: "Statuses" });

// Sync model
PaymentStatus.sync({ alter: true })
  .then(() => {
    console.log("PaymentStatus table synced");
  })
  .catch((error) => {
    console.error("Error syncing PaymentStatus table:", error);
  });
