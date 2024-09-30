import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";
import { Property } from "./propertyModel";
import { Payment } from "./paymentModal";

export const Tenant: any = sequelize.define(
  "Tenant",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(80),
      allowNull: true,
    },
    phone_number: {
      type: DataTypes.STRING(15),
      allowNull: true,
    },
    address: {
      type: DataTypes.STRING(1000),
      allowNull: true,
    },
    occupation: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    aadhar: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    monthly_rent: {
      type: DataTypes.DECIMAL,
      allowNull: true, // Changed to false as rent should always be set
      validate: {
        isDecimal: true,
        min: 0, // Rent should be a positive value
      },
    },

    move_in_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    move_out_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    lease_term: {
      type: DataTypes.DECIMAL, // Changed from STRING to INTEGER
      allowNull: true,
      // validate: {
      //   isInt: true,
      //   min: 1, // Lease term should be at least 1 month
      // },
    },
    profile_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    emergency_contact_name: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    emergency_contact_phone: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    owner_user_id: {
      // Renaming this to owner_user_id for clarity
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: User, // Referencing the User model directly
        key: "id",
      },
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: User,
        key: "id",
      },
    },
    property_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Property,
        key: "id",
      },
    },
    status: {
      type: DataTypes.INTEGER,
      defaultValue: 1, // 1 means active, 2 inactive, 3 soft deleted
    },
  },
  {
    tableName: "tenants",
    timestamps: true,
  }
);

// Define associations
Tenant.belongsTo(User, { foreignKey: "user_id", as: "TenantUser" });
Tenant.belongsTo(User, { foreignKey: "owner_user_id", as: "OwnerUser" });
Tenant.belongsTo(Property, { foreignKey: "property_id" });

// Tenant.hasMany(Payment, { foreignKey: 'tenant_id' });

// Sync model
Tenant.sync({ alter: true })
  .then(() => {
    console.log("Tenants table synced");
  })
  .catch((error) => {
    console.error("Error syncing Tenants table:", error);
  });
