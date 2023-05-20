import { DataTypes } from "sequelize";

import { sequelize } from "../connection";
export const adminModel: any = sequelize.define("admins", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  email: {
    type: DataTypes.STRING,
    unique: true
  },
  adminRole: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 2,
    comment: '1=>super_admin/2=>sub_admin'
  },
  phoneNumber: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: {
      name: 'phone',
      msg: 'This phone number is already registered'
    }
  },
  status: {//applicable for all type of users
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    comment: '0=>inactive,1=>active,2=>deleted'
  },
  password: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  moduleWisePermissions: {
    type: DataTypes.ARRAY(DataTypes.DECIMAL),
    allowNull: true,
  },
  forgotPasswordToken: {
    type: DataTypes.STRING,
    allowNull: true
  },

  dateOfBirth: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: true
  },
  city: {
    type: DataTypes.STRING,
    allowNull: true
  },
  zipcode: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  profilePic:{
    type: DataTypes.STRING,
    allowNull: true
  }

},
  {
    tableName: "admins"
  }
);
adminModel.sync({ alter: false }).then(async () => {
});


