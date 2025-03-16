// models/financialSummaryModel.js

import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";
import { Property } from "./propertyModel";
import { Tenant } from "./tenantModel";

export const FinancialSummary: any = sequelize.define(
  "FinancialSummary",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    tenant_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Tenant,
        key: "user_id",
      },
      // unique: true,
    },
    property_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Property,
        key: "id",
      },
    },
    owner_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
    total_amount_due: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    total_amount_paid: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    total_amount_pending: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    total_credit: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    surplus_credit: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "financial_summaries",
    timestamps: false, // Assuming you manage timestamps manually
    indexes: [
      {
        unique: true,
        fields: ["tenant_user_id", "property_id", "owner_user_id"],
      },
    ],
  }
);

// Define associations if needed
FinancialSummary.belongsTo(Tenant, {
  foreignKey: "user_id",
  as: "TenantDetails",
});
FinancialSummary.belongsTo(User, {
  foreignKey: "tenant_user_id",
  as: "TenantUser",
});
FinancialSummary.belongsTo(Property, {
  foreignKey: "property_id",
  as: "Property",
});
FinancialSummary.belongsTo(User, {
  foreignKey: "owner_user_id",
  as: "OwnerUser",
});

// Sync the model
FinancialSummary.sync({ alter: true })
  .then(() => {
    console.log("FinancialSummary table synced with unique constraints.");
  })
  .catch((error) => {
    console.error("Error syncing FinancialSummary table:", error);
  });
