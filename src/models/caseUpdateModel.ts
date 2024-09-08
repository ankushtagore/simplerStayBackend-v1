import { sequelize } from "../connection";
import { LegalServices } from "./legalServicesModel";
import { User } from "./user";
const { DataTypes } = require('sequelize');

// Define the CaseUpdate model
export const CaseUpdate:any = sequelize.define('case_update', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  case_id: {
    type: DataTypes.INTEGER,
    references: {
      model: LegalServices,
      key: 'id',
    },
    onDelete: 'CASCADE',
    allowNull: false,
  },
  user_id: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    },
    onDelete: 'SET NULL',
    allowNull: true,
  },
  user_type: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      customValidator: (value: string) => {
        const enums = ['tenant', 'owner', 'legal_team'];
        if (!enums.includes(value)) {
          throw new Error('not a valid option');
        }
      },
    },
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'comment',
    validate: {
      customValidator: (value: string) => {
        const enums = ['comment', 'document'];
        if (!enums.includes(value)) {
          throw new Error('not a valid option');
        }
      },
    },
  },
  comment: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  images: {
    type: DataTypes.JSONB,
    allowNull: true,
    validate: {
      isUrlArray(value) {
        if (value && !Array.isArray(value)) {
          throw new Error('Images must be an array of URLs.');
        }
        if (value && !value.every(url => typeof url === 'string' && url.startsWith('http'))) {
          throw new Error('Each image URL must be a valid HTTP URL.');
        }
      }
    }
  },
  title: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: 'pending',
       validate: {
      customValidator: (value: string) => {
        const enums = ['pending', 'review', 'resolved', 'rejected'];
        if (!enums.includes(value)) {
          throw new Error('not a valid option');
        }
      },
    },
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    allowNull: false,
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    allowNull: false,
  },
}, {
  timestamps: true, // Automatically manage createdAt and updatedAt
  tableName: 'case_updates',
  indexes: [
    { fields: ['case_id'] },
    { fields: ['user_id'] },
  ]
});

// Sync model with database
CaseUpdate.sync({ alter: true }).then(() => {
  console.log('CaseUpdate table synced.');
}).catch((error) => {
  console.error('Error synchronizing CaseUpdate model:', error);
});
