import { DataTypes } from "sequelize";
import { sequelize } from "../connection";

export const Tenant: any = sequelize.define('tenants', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING(300),
    allowNull: true,
},
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  phone_number: {
    type: DataTypes.STRING(15),
    allowNull: false,
  },
  address: {
    type: DataTypes.STRING(1000),
    allowNull: false,
  },
  occupation: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  aadhar: {
    type: DataTypes.STRING(50),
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
    type: DataTypes.STRING(200),
    allowNull: true,

  },
  emergency_contact_name: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  emergency_contact_phone: {
    type: DataTypes.STRING(150),
    allowNull: true,
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
}, 
{
    tableName: "tenants",
}
);

Tenant.sync({ alter: true }).then(async () => {
});
