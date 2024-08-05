// models/inviteModel.js
import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../connection';

export const Invites: any = sequelize.define('invites', {
  receiver_email: {
    type: DataTypes.STRING(100),
    allowNull: true, // Made it optional as it might be an owner invite
  },
receiver_id: {
    type: DataTypes.INTEGER,
    allowNull: true, // Made it optional as it might be an owner invite
  },
  phone_number: {
    type: DataTypes.STRING(15),
    allowNull: true,
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sender_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  status: {
        type: DataTypes.STRING, // Store values as plain strings
        allowNull: false,
        defaultValue: 'pending',
        validate: {
            customValidator: (value:string) => {
                const enums = ['pending', 'accepted', 'rejected'] // These are your enum values
                if (!enums.includes(value)) { // Use Array.includes() to validate.
                    throw new Error('not a valid option')
                }
            }
        }
    },
  token: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'invites',
});

Invites.sync({ alter: true }).then(async () => {
  console.log('Invites table synced.');
}).catch((error) => {
  console.error('Error synchronizing Invites model:', error);
});
