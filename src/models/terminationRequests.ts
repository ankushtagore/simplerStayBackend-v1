// models/terminationRequestModel.js
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Tenant } from "./tenantModel";
import { Property } from "./propertyModel";
import { User } from "./user";
import { TenantPropertyHistory } from "./tenantPropertyHistory";

export const TerminationRequest: any = sequelize.define(
  "TerminationRequest",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    tenancy_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: TenantPropertyHistory, // Make sure 'TenantPropertyHistory' model is defined and imported
        key: "id",
      },
    },
    initiated_by_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
    initiated_by_role: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: [["tenant", "owner"]],
      },
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "pending",
      validate: {
        isIn: [["pending", "approved", "rejected"]],
      },
    },
    requested_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    responded_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "termination_requests",
  }
);

// Associations
TerminationRequest.belongsTo(User, {
  foreignKey: "initiated_by_user_id",
  as: "Initiator",
});
TerminationRequest.belongsTo(TenantPropertyHistory, {
  foreignKey: "tenancy_id",
});

// Sync the model
TerminationRequest.sync({ alter: true })
  .then(() => {
    console.log("TerminationRequest table synced");
  })
  .catch((error) => {
    console.error("Error syncing TerminationRequest table:", error);
  });
