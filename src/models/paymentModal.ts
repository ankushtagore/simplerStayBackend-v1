// models/paymentModel.js
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Owner } from "./ownerModel";
import { Tenant } from "./tenantModel";
import { Property } from "./propertyModel";

export const Payment:any = sequelize.define('Payment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  amount: {
    type: DataTypes.DECIMAL,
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
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: 'pending', // or another default state as needed
    validate: {
      isIn: [['pending', 'authorized', 'captured', 'failed', 'refunded', 'dispute', 'chargeback']]
    }
  },
  payment_mode: {
    type: DataTypes.INTEGER,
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
  user_id: {
    type: DataTypes.INTEGER,
    allowNull:false
  },
}, {
  tableName: 'payments',
});

// Define associations
Payment.belongsTo(Owner, { foreignKey: 'owner_id' });
Payment.belongsTo(Property, { foreignKey: 'property_id' });
Payment.belongsTo(Tenant, { foreignKey: 'tenant_id' });


// Sync model
Payment.sync({ alter: true }).then(() => {
  console.log('Payments table synced');
}).catch((error) => {
  console.error('Error syncing Payments table:', error);
});
