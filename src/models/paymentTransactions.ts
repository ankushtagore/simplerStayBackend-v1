// models/paymentTransactionModel.ts

import {
  Model,
  DataTypes,
  Sequelize,
  Association,
  BelongsToGetAssociationMixin,
} from "sequelize";
import { Payment } from "./paymentModal";
import { PaymentRequest } from "./paymentRequestModal";
import { sequelize } from "../connection";

// 1. Define the attributes for PaymentTransaction
interface PaymentTransactionAttributes {
  id: number;
  payment_id: number;
  payment_request_id: number;
  amount: string; // Stored as string to handle DECIMAL in Sequelize
  transaction_date: Date;
  description?: string;
  created_at?: Date;
  updated_at?: Date;
}

// 4. Initialize the model
export const PaymentTransactions: any = sequelize.define(
  "PaymentTransactions",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    payment_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: Payment, // Name of the table
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    payment_request_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      // references: {
      //   model: PaymentRequest, // Name of the table
      //   key: "id",
      // },
      // onUpdate: "CASCADE",
      // onDelete: "CASCADE",
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      // validate: {
      //   isDecimal: true,
      //   // min: 0.01,
      // },
    },
    transaction_date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    status: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
  },
  {
    tableName: "payment_transactions",
    timestamps: false, // We are managing timestamps manually
    indexes: [
      {
        name: "idx_payment_id",
        fields: ["payment_id"],
      },
      // {
      //   name: "idx_payment_request_id",
      //   fields: ["payment_request_id"],
      // },
    ],
  }
);

// Define associations
PaymentTransactions.belongsTo(Payment, {
  foreignKey: "payment_id",
  as: "Payment",
});

// PaymentTransactions.belongsTo(PaymentRequest, {
//   foreignKey: "payment_request_id",
//   as: "PaymentRequest",
// });

// Sync model
PaymentTransactions.sync({ alter: true })
  .then(() => {
    console.log("PaymentTransactions table synced with modifications");
  })
  .catch((error) => {
    console.error("Error syncing PaymentTransactions table:", error);
  });
