import { sequelize } from "../connection";
const { DataTypes } = require('sequelize');


export const Maintenance:any = sequelize.define('maintenances', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  images: {
    type: DataTypes.JSONB
  },
  file_path: {
    type: DataTypes.STRING(255)
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updated_at: {
    type: DataTypes.DATE
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'properties',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  sender_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sender_type: {
    type: DataTypes.STRING(1000),
    allowNull: false,
    validate: {
      isIn: [['tenants', 'owners']]
    }
  }
}, {
  tableName: 'maintenances',
  timestamps: false
});

