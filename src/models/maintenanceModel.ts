import { sequelize } from "../connection";
import { Property } from "./propertyModel";
const { DataTypes } = require('sequelize');

export const Maintenance: any = sequelize.define('maintenance', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  description: {
    type: DataTypes.STRING(1000),
    allowNull: true
  },
  images: {
    type: DataTypes.JSONB
  },
  urgency_level: {
    type: DataTypes.STRING(50),
    // type: DataTypes.ENUM('low', 'medium', 'high'),
    // defaultValue: 'low',
    // allowNull: true
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Property,
      key: 'id'
    },
  },
  sender_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
    receiver_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sender_type: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      isIn: [['tenant', 'owner']]
    }
  },
  status: {
        type: DataTypes.STRING, // Store values as plain strings
        allowNull: false,
        defaultValue: '',
        validate: {
            customValidator: (value) => {
                const enums = ['pending', 'resolved', 'rejected'] // These are your enum values
                if (!enums.includes(value)) { // Use Array.includes() to validate.
                    throw new Error('not a valid option')
                }
            }
        }
    },
  sender_name: {
    type: DataTypes.STRING(200),
    allowNull: true
  }
}, {
  tableName: 'maintenance',
  timestamps: false
});

// Maintenance.sync({ alter: true }).then(async () => {
// });

Maintenance.sync({ alter: true }).then(() => {
  console.log('Maintenance table synced');
}).catch((error) => {
  console.error('Error syncing Maintenance table:', error);
});