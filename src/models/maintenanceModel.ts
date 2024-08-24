import { sequelize } from "../connection";
import { Property } from "./propertyModel";
import { User } from "./user";
const { DataTypes } = require('sequelize');

export const Maintenance: any = sequelize.define('maintenance', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  description: {
    type: DataTypes.STRING(1000),
    allowNull: true,
  },
  images: {
    type: DataTypes.JSONB,
  },
  urgency_level: {
    type: DataTypes.STRING(50),
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Property,
      key: 'id',
    },
  },
  sender_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  receiver_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  sender_type: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      isIn: [['tenant', 'owner']],
    },
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '',
    validate: {
      customValidator: (value) => {
        const enums = ['pending', 'resolved', 'rejected'];
        if (!enums.includes(value)) {
          throw new Error('Not a valid option');
        }
      },
    },
  },
    receiver_update: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  sender_name: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
}, {
  tableName: 'maintenance',
  timestamps: false,
});

// Define the associations
Maintenance.belongsTo(User, { as: 'sender', foreignKey: 'sender_id' });
Maintenance.belongsTo(User, { as: 'receiver', foreignKey: 'receiver_id' });

// Sync the Maintenance table with the database
Maintenance.sync({ alter: true }).then(() => {
  console.log('Maintenance table synced');
}).catch((error) => {
  console.error('Error syncing Maintenance table:', error);
});
