// import { User } from './UserModel';  // Adjust the import path as needed
// import { MonthlyRental } from './MonthlyRentalModel';  // Adjust the import path as needed

import { MonthlyRental } from "../tenantRental";
import { User } from "../user";

// A user can have many rentals as a tenant
User.hasMany(MonthlyRental, { foreignKey: 'tenant_id', as: 'tenantRentals' });
MonthlyRental.belongsTo(User, { foreignKey: 'tenant_id', as: 'tenant' });

// A user can have many rentals as an owner
User.hasMany(MonthlyRental, { foreignKey: 'owner_id', as: 'ownerRentals' });
MonthlyRental.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

export { User, MonthlyRental };
