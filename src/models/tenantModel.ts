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
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone_number: {
    type: DataTypes.STRING,
  },
  address: {
    type: DataTypes.STRING,
  },
  occupation: {
    type: DataTypes.STRING,
  },
  monthly_rent: {
    type: DataTypes.DECIMAL,
  },
  move_in_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  move_out_date: {
    type: DataTypes.DATEONLY,
  },
  lease_term: {
    type: DataTypes.STRING,
  },
  emergency_contact_name: {
    type: DataTypes.STRING,
  },
  emergency_contact_phone: {
    type: DataTypes.STRING,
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
