
import { sequelize } from "../connection";
import { Owner } from "./ownerModel";
import { Property } from "./propertyModel";
import { Tenant } from "./tenantModel";
const { DataTypes } = require('sequelize');

// Define the LegalServices model
export const legalServices:any = sequelize.define('legal_services', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  property_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Property,
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  owner_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Owner,
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  tenant_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Tenant,
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  service_cost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },
  invoice_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  payment_status: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: 'unpaid',
  },
  paid_date: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, 
{
  timestamps: true, // Disable automatic timestamp fields (createdAt, updatedAt)
  tableName: "legal_services"
});

// Export the LegalServices model

legalServices.sync({ alter: true }).then(async () => {
    console.log('LegalServices model synchronized with the database.');
  
  }).catch((error) => {
    console.error('Error synchronizing LegalServices model:', error);
  });
  
