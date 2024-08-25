// import { DataTypes } from 'sequelize';
// import { sequelize } from '../../connection';

// export const TenantPropertyOwnerViews:any = sequelize.define('TenantPropertyOwnerViews', {
//   tenant_id: {
//     type: DataTypes.INTEGER,
//     primaryKey: true
//   },
//   tenant_name: DataTypes.STRING,
//   tenant_phone: DataTypes.STRING,
//   tenant_address: DataTypes.STRING,
//   tenant_occupation: DataTypes.STRING,  // Added for tenant occupation
//   tenant_aadhar: DataTypes.STRING,      // Added for tenant aadhar
//   tenant_monthly_rent: DataTypes.DECIMAL,  // Updated to match view
//   tenant_move_in_date: DataTypes.DATE,  // Added for tenant move-in date
//   tenant_move_out_date: DataTypes.DATE, // Added for tenant move-out date
//   tenant_lease_term: DataTypes.STRING,  // Added for tenant lease term
//   tenant_status: DataTypes.STRING,      // Added for tenant status
//   property_id: DataTypes.INTEGER,
//   property_name: DataTypes.STRING,
//   property_address_line_1: DataTypes.STRING,  // Updated to match view
//   property_address_line_2: DataTypes.STRING,  // Updated to match view
//   property_city: DataTypes.STRING,            // Updated to match view
//   property_state: DataTypes.STRING,           // Updated to match view
//   property_pincode: DataTypes.STRING,          // Updated to match view
//   property_country: DataTypes.STRING,         // Updated to match view
//   property_price: DataTypes.DECIMAL,
//   property_bedrooms: DataTypes.INTEGER,
//   property_bathrooms: DataTypes.INTEGER,
//   property_type: DataTypes.STRING,            // Added for property type
//   property_area: DataTypes.DECIMAL,           // Added for property area
//   property_furnished: DataTypes.BOOLEAN,      // Added for property furnished
//   property_pets_allowed: DataTypes.BOOLEAN,   // Added for property pets allowed
//   property_parking_available: DataTypes.BOOLEAN, // Added for property parking available
//   owner_id: DataTypes.INTEGER,
//   owner_name: DataTypes.STRING,
//   owner_aadhar: DataTypes.STRING,          // Added for owner aadhar
//   owner_address: DataTypes.STRING,         // Added for owner address
//   owner_city: DataTypes.STRING,            // Added for owner city
//   owner_state: DataTypes.STRING,           // Added for owner state
//   owner_zip_code: DataTypes.STRING,        // Added for owner zip code
//   owner_status: DataTypes.STRING           // Added for owner status
// }, {
//   tableName: 'tenant_property_owner_views', // Updated to match view name
//   timestamps: false
// });
