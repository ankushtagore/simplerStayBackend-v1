// models/tenant.js
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Owner } from "./ownerModel";
import { Property } from "./propertyModel";
import { User } from "./user";
import { Payment } from "./paymentModal";

export const Tenant:any = sequelize.define('Tenant', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  tenant_name: {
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
    allowNull: true,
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
    type: DataTypes.STRING(200),
    allowNull: true,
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
  owner_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Owner,
      key: 'id'
    }
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: User,
      key: 'id'
    }
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Property,
      key: 'id'
    }
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1, // 1 means active, 2 inactive, 3 soft deleted
  },
}, {
  tableName: "tenants",
});

// Define associations
Tenant.belongsTo(User, { foreignKey: 'user_id' });
Tenant.belongsTo(Owner, { foreignKey: 'owner_id' });
Tenant.belongsTo(Property, { foreignKey: 'property_id' });
// Tenant.hasMany(Payment, { foreignKey: 'tenant_id' });

// Sync model
Tenant.sync({ alter: true }).then(() => {
  console.log('Tenants table synced');
}).catch((error) => {
  console.error('Error syncing Tenants table:', error);
});
