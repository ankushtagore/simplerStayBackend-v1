import { DataTypes, literal } from "sequelize";
import { sequelize } from "../connection";
import { Role } from "./roles";
import { DeviceToken } from "./deviceTokenModel";

export const User: any = sequelize.define(
  "users",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(300),
      allowNull: false,
      unique: true,
    },
    phone_number: {
      type: DataTypes.STRING(30),
      allowNull: true,
    },
    password: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    image_url: {
      type: DataTypes.STRING(1000),
      allowNull: true,
    },
    aadhar: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    address: {
      type: DataTypes.STRING(200),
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
    zip_code: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    status: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 1, // active = 1, inactive = 0
    },
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Role,
        key: "id",
      },
    },
    otp: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    otp_expiry: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: literal("CURRENT_TIMESTAMP"),
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: literal("CURRENT_TIMESTAMP"),
    },
    deletion_scheduled_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    is_deletion_scheduled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "users",
    timestamps: false,
  }
);
User.belongsTo(Role, { foreignKey: "role_id" });
// User.hasMany(DeviceToken, { foreignKey: "user_id", as: "deviceTokens" });

User.sync({ alter: true })
  .then(() => {
    console.log("Users table synced");
  })
  .catch((error) => {
    console.error("Error syncing users table:", error);
  });
