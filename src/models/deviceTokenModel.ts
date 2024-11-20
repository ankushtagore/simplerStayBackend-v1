// src/models/deviceToken.ts

import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";

// Define the attributes for DeviceToken
export const DeviceToken: any = sequelize.define(
  "device_tokens",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User, // 'users' refers to table name
        key: "id",
      },
      onDelete: "CASCADE",
    },
    token: {
      type: DataTypes.STRING(500),
      allowNull: false,
      unique: true,
    },
    platform: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
  },
  {
    tableName: "device_tokens",
    timestamps: true,
  }
);

// Define associations
// User.hasMany(DeviceToken, { foreignKey: "user_id", as: "deviceTokens" });
DeviceToken.belongsTo(User, { foreignKey: "user_id", as: "user" });

// Sync the model with the database
DeviceToken.sync({ alter: true })
  .then(() => {
    console.log("DeviceTokens table synced");
  })
  .catch((error) => {
    console.error("Error syncing DeviceTokens table:", error);
  });
