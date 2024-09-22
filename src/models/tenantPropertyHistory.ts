import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Property } from "./propertyModel";
import { Tenant } from "./tenantModel";

export const TenantPropertyHistory: any = sequelize.define(
  "tenant_property_history",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    tenant_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Tenant,
        key: "id",
      },
    },
    property_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Property,
        key: "id",
      },
    },
    move_in_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    move_out_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    monthly_rent: {
      type: DataTypes.DECIMAL,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING, // Store values as plain strings
      allowNull: true,
      defaultValue: "",
      validate: {
        customValidator: (value: string) => {
          const enums = ["pending", "approved", "canceled"]; // These are your enum values
          if (!enums.includes(value)) {
            // Use Array.includes() to validate.
            throw new Error("not a valid option");
          }
        },
      },
    },
    // Additional fields...
  },
  {
    tableName: "tenant_property_history",
  }
);

// Define associations
TenantPropertyHistory.belongsTo(Tenant, { foreignKey: "tenant_id" });
TenantPropertyHistory.belongsTo(Property, { foreignKey: "property_id" });
