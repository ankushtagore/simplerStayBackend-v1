import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Owner } from "./ownerModel"
import { Tenant } from "./tenantModel";
import { User } from "./user";
// import { Tenant } from "./tenantModel";

export const Property: any = sequelize.define('properties', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  address_line_1: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  address_line_2: {
    type: DataTypes.STRING(255),
    allowNull: true,

  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  state: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  pincode: {
    type: DataTypes.STRING(10),
    allowNull: true,
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },
  bedrooms: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  bathrooms: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  property_type: { // 0 === "House, villa, flat", 1=== PG, 2 === Shops
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: '0: House, 1: PG, 2: Shop, 3: Other', // Comment explaining property types
  },
  area: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },
  furnished: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  pets_allowed: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  parking_available: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  images: {
    type: DataTypes.JSONB,
    allowNull: true,

  },
    owner_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
   user_id: {  // Changed from owner_id to user_id
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: User,
      key: 'id',
    },
  },
  //   tenant_id: {
  //   type: DataTypes.INTEGER,
  //   allowNull: true,
  //   references: {
  //     model: Tenant,
  //     key: 'id',
  //   },
  // },
  status: {
    type: DataTypes.SMALLINT,
    allowNull: true,
    defaultValue: 1,
  },

}, {
  tableName: 'properties',
});
// Property.sync({ alter: true }).then(async () => {
// });


Property.sync({ alter: true }).then(() => {
  console.log('Property table synced');
}).catch((error) => {
  console.error('Error syncing property table:', error);
});
Property.belongsTo(User, { foreignKey: 'user_id', targetKey: 'id', as: 'user' });
// Property.belongsTo(Owner, { foreignKey: 'owner_id', targetKey: 'id', as: 'owner' });
// Property.hasMany(Tenant, { foreignKey: 'tenant_id', targetKey: 'id', as: 'tenant' });

