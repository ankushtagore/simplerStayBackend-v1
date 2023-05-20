import { DataTypes } from "sequelize";

import { sequelize } from "../connection";

export const blockedUserModel: any = sequelize.define("blockedUsers", {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    blockedTo: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    blockeddBy: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    blockedByRole: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    blockToRole: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: false
    }
},
    {
        tableName: "blockedUsers"
    }
)
blockedUserModel.sync({ alter: true })