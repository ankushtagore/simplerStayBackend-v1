
import { sequelize } from "../connection";
const { DataTypes } = require('sequelize');
import { Tenant } from "./tenantModel"
import { Property } from "./propertyModel";
import { Owner } from "./ownerModel";


export const OwnerTenantMapping: any = sequelize.define('OwnerTenantMapping', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  owner_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Owner,
      key: 'id',
    },
  },
  tenant_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Tenant,
      key: 'id',
    },
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Property,
      key: 'id',
    },
  },
  start_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  end_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  rent: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  security_deposit: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATE,
  },
}, {
  tableName: 'owner_tenant_mapping',
  timestamps: false,
  indexes: [
    {
      unique: true,
      fields: ['owner_id', 'tenant_id', 'property_id'],
    },
  ],
});

// OwnerTenantMapping.sync({ alter: false })


OwnerTenantMapping.sync({ alter: true }).then(() => {
  console.log('OwnerTenantMapping table synced');
}).catch((error) => {
  console.error('Error syncing OwnerTenantMapping table:', error);
});