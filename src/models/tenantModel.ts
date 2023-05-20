import { DataTypes } from "sequelize";
import { sequelize } from "../connection";

export const Tenant: any = sequelize.define('tenant', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  phone_number: {
    type: DataTypes.STRING(20),
  },
  address: {
    type: DataTypes.STRING(255),
  },
  occupation: {
    type: DataTypes.STRING(255),
  },
  monthly_rent: {
    type: DataTypes.DECIMAL(10, 2),
  },
  move_in_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  move_out_date: {
    type: DataTypes.DATE,
  },
  lease_term: {
    type: DataTypes.STRING(255),
  },
  emergency_contact_name: {
    type: DataTypes.STRING(255),
  },
  emergency_contact_phone: {
    type: DataTypes.STRING(20),
  },
  status: {
    type: DataTypes.INTEGER,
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
}, 
{
    tableName: "tenant",
}
);

module.exports = Tenant;

Tenant.sync({ alter: false }).then(async () => {
});
