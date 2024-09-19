// models/paymentModel.js
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Owner } from "./ownerModel";
import { Tenant } from "./tenantModel";
import { Property } from "./propertyModel";
import { User } from "./user";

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
    },
    payment_date: {
      type: DataTypes.DATE,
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
      defaultValue: "pending", // or another default state as needed
      validate: {
        isIn: [
          [
            "pending",
            "initiated",
            "received",
            "done",
            "not successful",
            "money returned",
            "checking",
            "problem reported",
          ],
        ],
      },
    },
    payment_mode: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "cash", // or another default state as needed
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
    // tenant_id: {
    //   type: DataTypes.INTEGER,
    //   allowNull: true,
    //   references: {
    //     model: Tenant,
    //     key: 'user_id'
    //   },
    //   onDelete: 'CASCADE'
    // },
    // owner_id: {
    //   type: DataTypes.INTEGER,
    //   allowNull: true,
    //   references: {
    //     model: Owner,
    //     key: 'user_id'
    //   },
    //   onDelete: 'CASCADE'
    // },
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
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "payments",
  }
);

// Define associations
// Payment.belongsTo(Owner, { foreignKey: 'owner_id' });
Payment.belongsTo(Property, { foreignKey: "property_id" });
// Payment.belongsTo(Tenant, { foreignKey: 'tenant_id' });
Payment.belongsTo(User, { as: "OwnerUser", foreignKey: "owner_user_id" });
Payment.belongsTo(User, { as: "Tenant", foreignKey: "tenant_user_id" });

// Sync model
Payment.sync({ alter: true })
  .then(() => {
    console.log("Payments table synced");
  })
  .catch((error) => {
    console.error("Error syncing Payments table:", error);
  });
