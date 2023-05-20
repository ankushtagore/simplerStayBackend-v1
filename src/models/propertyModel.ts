import { DataTypes } from "sequelize";
import { sequelize } from "../connection";

export const Property:any = sequelize.define('property', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  address_line_1: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  address_line_2: {
    type: DataTypes.STRING(255),
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  state: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  pincode: {
    type: DataTypes.STRING(10),
    allowNull: false,
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  bedrooms: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  bathrooms: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  area: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  furnished: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
  pets_allowed: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
  parking_available: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
  images: {
    type: DataTypes.JSONB,
  },
  owner_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Owner',
      key: 'id',
    },
  },
  status: {
    type: DataTypes.SMALLINT,
    allowNull: false,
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
  tableName: 'property',
});

Property.sync({ alter: false }).then(async () => {
});