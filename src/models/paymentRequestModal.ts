// models/paymentRequestModel.js
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";
import { Property } from "./propertyModel";

export const PaymentRequest: any = sequelize.define(
  "PaymentRequest",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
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
    payment_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: true,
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
    property_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Property,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    requested_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: true,
        min: 0,
      },
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "initiated",
      validate: {
        isIn: {
          args: [["initiated", "approved", "rejected"]],
          msg: "Invalid status value",
        },
      },
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "payment_requests",
    timestamps: false,
  }
);

// Define associations
PaymentRequest.belongsTo(User, {
  as: "TenantUser",
  foreignKey: "tenant_user_id",
});
PaymentRequest.belongsTo(User, {
  as: "OwnerUser",
  foreignKey: "owner_user_id",
});
PaymentRequest.belongsTo(Property, { foreignKey: "property_id" });

// Sync model
PaymentRequest.sync({ alter: true })
  .then(() => {
    console.log("PaymentRequest table synced");
  })
  .catch((error) => {
    console.error("Error syncing PaymentRequest table:", error);
  });
