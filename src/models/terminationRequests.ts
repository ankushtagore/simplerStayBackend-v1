import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";
import { Property } from "./propertyModel";

export const TerminationRequest: any = sequelize.define(
  "TerminationRequest",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    property_id: {
      type: DataTypes.INTEGER,
      allowNull: false, // The property associated with the termination
      references: {
        model: Property,
        key: "id",
      },
    },
    initiated_by_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false, // The user who is initiating the request (tenant or owner)
      references: {
        model: User,
        key: "id",
      },
    },
    initiated_to_user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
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

TerminationRequest.belongsTo(Property, {
  foreignKey: "property_id",
  as: "Property",
});

// Sync the model
TerminationRequest.sync({ alter: true })
  .then(() => {
    console.log("TerminationRequest table synced");
  })
  .catch((error) => {
    console.error("Error syncing TerminationRequest table:", error);
  });
