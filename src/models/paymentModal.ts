import { DataTypes } from "sequelize";
import { sequelize } from "../connection";


export const Payment:any = sequelize.define('payments', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  payment_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  image: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.ENUM('unpaid', 'pending', 'paid'),
    defaultValue: 'unpaid'
  },
  payment_mode: {
    type: DataTypes.ENUM('0', '1', '2')
  },
  // property_id: {
  //   type: DataTypes.INTEGER,
  //   allowNull: false,
  //   references: {
  //     model: 'properties',
  //     key: 'id'
  //   },
  //   onDelete: 'CASCADE'
  // },
  // tenant_id: {
  //   type: DataTypes.INTEGER,
  //   allowNull: false,
  //   references: {
  //     model: 'tenants',
  //     key: 'id'
  //   },
  //   onDelete: 'CASCADE'
  // },
  // owner_id: {
  //   type: DataTypes.INTEGER,
  //   allowNull: false,
  //   references: {
  //     model: 'owners',
  //     key: 'id'
  //   },
  //   onDelete: 'CASCADE'
  // },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updated_at: {
    type: DataTypes.DATE
  }
}, {
  tableName: 'payments',
});

