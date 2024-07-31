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
    type: DataTypes.STRING,
    defaultValue: 'pending',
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
