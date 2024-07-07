import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Owner } from "./ownerModel";
import { Tenant } from "./tenantModel";
import { Property } from "./propertyModel";

export const Payment: any = sequelize.define('payments', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  amount: {
    type: DataTypes.DECIMAL(),
    allowNull: false
  },
  payment_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT
  },
  image: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.INTEGER,
    // type: DataTypes.ENUM('unpaid', 'pending', 'paid'),
    // defaultValue: 'unpaid'
  },
  payment_mode: {
    type: DataTypes.INTEGER,
    // type: DataTypes.ENUM('online', 'offline')
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Property,
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  tenant_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Tenant,
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  owner_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Owner,
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
}, {
  tableName: 'payments',
});

// Payment.sync({ alter: true }).then(async () => {
// });

Payment.sync({ alter: true }).then(() => {
  console.log('Payment table synced');
}).catch((error) => {
  console.error('Error syncing Payment table:', error);
});