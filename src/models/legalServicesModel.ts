
import { sequelize } from "../connection";
const { DataTypes } = require('sequelize');

// Define the LegalServices model
export const legalServices:any = sequelize.define('legal_services', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // property_id: {
  //   type: DataTypes.INTEGER,
  //   references: {
  //     model: 'properties',
  //     key: 'id',
  //   },
  //   onDelete: 'CASCADE',
  // },
  // owner_id: {
  //   type: DataTypes.INTEGER,
  //   references: {
  //     model: 'owners',
  //     key: 'id',
  //   },
  //   onDelete: 'CASCADE',
  // },
  // tenant_id: {
  //   type: DataTypes.INTEGER,
  //   references: {
  //     model: 'tenants',
  //     key: 'id',
  //   },
  //   onDelete: 'CASCADE',
  // },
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
  timestamps: false, // Disable automatic timestamp fields (createdAt, updatedAt)
  tableName: "legal_services"
});

// Export the LegalServices model

legalServices.sync({ alter: false }).then(async () => {
    console.log('LegalServices model synchronized with the database.');
  
    // Start your application logic here
    // Example: Retrieve all legal_services records
    // const legalServices = await LegalServices.findAll();
    // console.log('Legal services:', legalServices);
  }).catch((error) => {
    console.error('Error synchronizing LegalServices model:', error);
  });
  
