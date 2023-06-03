import { DataTypes } from "sequelize";
import { sequelize } from "../connection";

export const Owner: any = sequelize.define('owners', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(60),
    allowNull: false,
    unique: true,
  },
  phone_number: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  password: {
    type: DataTypes.STRING(40),
    allowNull: true,
},
aadhar: {
  type: DataTypes.STRING(20),
  allowNull: true,
},
  address: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  city: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  state: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  zip_code: {
    type: DataTypes.STRING(10),
    allowNull: true,
  },
  status: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 1, //active = 1, inactive = 0
  },
}, {
  tableName: 'owners',
  timestamps: false,

});

Owner.sync({ alter: true }).then(async () => {
});
