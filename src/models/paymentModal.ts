// models/paymentModel.js
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";
import { Property } from "./propertyModel";
import { Tenant } from "./tenantModel";
import termsRoute from "../routes/termAndConditionRoute";

export const Payment: any = sequelize.define(
  "Payment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    amount_due: {
      type: DataTypes.DECIMAL,
      allowNull: true,
      validate: {
        isDecimal: true,
        min: 0,
      },
    },
    payment_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    due_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    grace_period_end: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
    },
    payment_mode: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "cash",
      validate: {
        isIn: [["cash", "upi", "card"]],
      },
    },
    total_paid: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
      validate: {
        isDecimal: true,
        min: 0,
      },
    },
    // amount: {
    //   type: DataTypes.DECIMAL,
    //   allowNull: termsRoute,
    //   validate: {
    //     isDecimal: true,
    //     min: 0,
    //   },
    // },
    balance: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
      validate: {
        isDecimal: true,
        min: 0,
      },
    },
    credit: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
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
              "surplus_credit", // Include new status
              "credit",
              "rejected",
            ],
          ],
          msg: "Invalid status value",
        },
      },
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
    // tenant_id: {
    //   type: DataTypes.INTEGER,
    //   allowNull: false,
    //   references: {
    //     model: Tenant,
    //     key: "id",
    //   },
    //   onDelete: "CASCADE",
    // },
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "payments",
    timestamps: true,
    paranoid: true, // Enable soft deletes
    indexes: [
      // {
      //   unique: false,
      //   fields: ["tenant_id", "payment_date"],
      // },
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
// Payment.belongsTo(Tenant, { foreignKey: "tenant_id", as: "Tenant" });
// Payment.hasMany(PaymentStatus, { foreignKey: "payment_id", as: "Statuses" });

// Sync model
Payment.sync({ alter: true })
  .then(() => {
    console.log("Payments table synced with modifications");
  })
  .catch((error) => {
    console.error("Error syncing Payments table:", error);
  });
