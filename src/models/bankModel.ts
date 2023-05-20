import { DataTypes } from "sequelize";

import { sequelize } from "../connection";
export const bankModel: any = sequelize.define("banks", {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    recipentName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    createdBy: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: "FK to user table"
    },
    bankName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    accountNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    routingNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    isDeleted :{
        type:DataTypes.BOOLEAN,
        allowNull : false,
        defaultValue : false
    }
},
    {
        tableName: "banks"
    }
);
bankModel.sync({ alter: true }).then(async () => {
});


