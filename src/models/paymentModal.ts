// models/paymentModel.js
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";
import { Property } from "./propertyModel";
import { Tenant } from "./tenantModel";

export const Payment: any = sequelize.define(
  "Payment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    amount: {
      type: DataTypes.DECIMAL,
      allowNull: false,
      validate: {
        isDecimal: true,
        min: 0,
      },
    },
    payment_date: {
      type: DataTypes.DATEONLY, // Changed from DATE to DATEONLY
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
    },
    image: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "pending",
      validate: {
        isIn: [
          [
            "pending",
            "initiated",
            "received",
            "done",
            "not successful",
            "money returned",
            "late",
            "checking",
            "problem reported",
          ],
        ],
      },
    },
    payment_mode: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "cash",
      validate: {
        isIn: [["cash", "upi", "card"]],
      },
    },
    property_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Property,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    owner_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    tenant_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    grace_period_end: {
      // **New Field Added**
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    tenant_id: {
      // **New Field Added**
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Tenant,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "payments",
    timestamps: true, // Ensure timestamps are enabled
    paranoid: true, // Enable soft deletes
    indexes: [
      // **Added Indexes for Performance**
      {
        unique: false,
        fields: ["tenant_id", "payment_date"],
      },
      {
        unique: false,
        fields: ["owner_user_id"],
      },
      {
        unique: false,
        fields: ["tenant_user_id"],
      },
    ],
  }
);

// Define associations
Payment.belongsTo(Property, { foreignKey: "property_id" });
Payment.belongsTo(User, { as: "OwnerUser", foreignKey: "owner_user_id" });
Payment.belongsTo(User, { as: "TenantUser", foreignKey: "tenant_user_id" });
Payment.belongsTo(Tenant, { foreignKey: "tenant_id", as: "Tenant" });

// Sync model
Payment.sync({ alter: true })
  .then(() => {
    console.log("Payments table synced with modifications");
  })
  .catch((error) => {
    console.error("Error syncing Payments table:", error);
  });
