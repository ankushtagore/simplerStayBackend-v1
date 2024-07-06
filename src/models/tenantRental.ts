import { DataTypes } from 'sequelize';
import { sequelize } from '../connection';
import { User } from './user';
// import { User } from './UserModel';  // Adjust the import path as needed

export const MonthlyRental:any = sequelize.define('monthly_rentals', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  rental_amount: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  payment_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
//   tenant_id: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//     references: {
//       model: User, // Name of the User model/table
//       key: 'id',
//     },
//   },
//   owner_id: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//     references: {
//       model: User, // Name of the User model/table
//       key: 'id',
//     },
//   },
}, {
  tableName: 'monthly_rentals',
  timestamps: true,
});

// User.hasMany(MonthlyRental, { foreignKey: 'owner_id', as: 'ownerRentals' });
// User.hasMany(MonthlyRental, { foreignKey: 'tenant_id', as: 'tenantRentals' });
// MonthlyRental.belongsTo(User, { foreignKey: 'tenant_id', as: 'tenant' });

// // A user can have many rentals as an owner
// MonthlyRental.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

MonthlyRental.sync({ alter: true }).then(async () => {
    // Code for synchronization completion
    console.log('lauda')
});
