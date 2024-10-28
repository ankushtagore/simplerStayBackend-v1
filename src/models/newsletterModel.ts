import { sequelize } from "../connection";
const { DataTypes } = require("sequelize");

export const NewsLetter: any = sequelize.define(
  "newsletter",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    phone_number: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: null,
    },
    city: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(200),
      allowNull: true,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
  },
  {
    tableName: "newsletter",
    timestamps: false,
  }
);

// Sync the NewsLetter table with the database
NewsLetter.sync({ alter: true })
  .then(() => {
    console.log("NewsLetter table synced");
  })
  .catch((error) => {
    console.error("Error syncing NewsLetter table:", error);
  });
