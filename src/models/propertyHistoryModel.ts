// models/propertyHistoryModel.js
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Property } from "./propertyModel";
import { User } from "./user";

export const PropertyHistory:any = sequelize.define('PropertyHistory', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Property,
      key: 'id',
    },
    onDelete: 'CASCADE'
  },
  tenant_user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id',
    },
    onDelete: 'CASCADE'
  },
  move_in_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  move_out_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  rent_status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'pending', // Values: 'paid', 'pending', 'overdue'
  },
  outstanding_amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    defaultValue: 0.00,
  }
}, {
  tableName: 'property_history',
  timestamps: true,
});

// Sync the model
PropertyHistory.sync({ alter: true }).then(() => {
  console.log('PropertyHistory table synced');
}).catch((error) => {
  console.error('Error syncing PropertyHistory table:', error);
});
