import { DataTypes } from "sequelize";
import { sequelize } from "../connection";

export const Tenant: any = sequelize.define('tenants', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(30),
    allowNull: false,
  },
  phone_number: {
    type: DataTypes.STRING(15),
    allowNull: false,
  },
  address: {
    type: DataTypes.STRING(40),
    allowNull: false,

  },
  occupation: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },
  aadhar: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  monthly_rent: {
    type: DataTypes.DECIMAL,
    allowNull: true,

  },
  move_in_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  move_out_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,

  },
  lease_term: {
    type: DataTypes.STRING(20),
    allowNull: true,

  },
  emergency_contact_name: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  emergency_contact_phone: {
    type: DataTypes.STRING(15),
    allowNull: true,
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  created_at: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW,
  },
}, 
{
    tableName: "tenants",
}
);

module.exports = Tenant;

Tenant.sync({ alter: false }).then(async () => {
});
