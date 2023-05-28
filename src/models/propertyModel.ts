import { DataTypes } from "sequelize";
import { sequelize } from "../connection";

export const Property:any = sequelize.define('properties', {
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
  },
  // owner_id: {
  //   type: DataTypes.INTEGER,
  //   allowNull: true,
  //   references: {
  //     model: 'Owner',
  //     key: 'id',
  //   },
  // },
  status: {
    type: DataTypes.SMALLINT,
    allowNull: true,
    defaultValue: 1,
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'properties',
});



Property.sync({ alter: true }).then(async () => {
});

