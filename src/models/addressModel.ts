import { DataTypes } from "sequelize";

import { sequelize } from "../connection";

export const addresssModel: any = sequelize.define("addresses", {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    userType: {
        type: DataTypes.INTEGER, allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER, allowNull: false
    },
    address: {
        type: DataTypes.STRING, allowNull: false
    },
    floorUnit: {
        type: DataTypes.STRING, allowNull: true
    },
    city: {
        type: DataTypes.STRING, allowNull: false
    },
    state: {
        type: DataTypes.STRING, allowNull: true
    },
    zipCode: {
        type: DataTypes.STRING, allowNull: true
    },
    point: {
        type: DataTypes.GEOMETRY('POINT'),
        allowNull: false
    },
    isDefault: {
        type: DataTypes.BOOLEAN, allowNull: true, defaultValue: true
    },
},
    {
        tableName: "addresses"
    }
);
addresssModel.sync({ alter: false }).then(async () => {
});


