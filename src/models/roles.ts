// roleModel.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../connection';

export const Role = sequelize.define('roles', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  role_name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
  },
}, {
  tableName: 'roles',
  timestamps: false,
});

Role.sync({ alter: true }).then(() => {
  console.log('Roles table synced');
});
