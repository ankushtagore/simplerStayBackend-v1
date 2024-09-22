import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Property } from "./propertyModel";
import { User } from "./user"; // Tenant and owner users can be referenced

export const PropertyHistory: any = sequelize.define(
  "PropertyHistory",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    property_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Property,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    tenant_user_id: {
      type: DataTypes.INTEGER,
      allowNull: true, // Can be null if the history event is property-level only
      references: {
        model: User, // Referencing User table for tenant
        key: "id",
      },
      onDelete: "CASCADE",
    },
    owner_user_id: {
      type: DataTypes.INTEGER,
      allowNull: true, // Reference owner if needed for ownership history
      references: {
        model: User, // Referencing User table for owner
        key: "id",
      },
      onDelete: "CASCADE",
    },
    move_in_date: {
      type: DataTypes.DATEONLY,
      allowNull: true, // Can be null if it's a property-level event
    },
    move_out_date: {
      type: DataTypes.DATEONLY,
      allowNull: true, // Can be null if it's a property-level event
    },
    rent_status: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "pending", // Can track rent status if applicable
    },
    outstanding_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0.0,
    },
    rent_paid: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0.0, // Track total rent paid if applicable
    },
    property_condition: {
      type: DataTypes.STRING,
      allowNull: true, // Track property condition like 'Good', 'Damaged', etc.
    },
    status: {
      type: DataTypes.STRING,
      allowNull: true, // Track tenancy or property status: 'pending', 'completed', 'canceled'
      defaultValue: "pending",
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true, // Any additional notes about the tenancy or property event
    },
  },
  {
    tableName: "property_history", // This table now handles both property and tenancy history
    timestamps: true,
  }
);

// Sync the model
PropertyHistory.sync({ alter: true })
  .then(() => {
    console.log("PropertyHistory table synced");
  })
  .catch((error) => {
    console.error("Error syncing PropertyHistory table:", error);
  });
