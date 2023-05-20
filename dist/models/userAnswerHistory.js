"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.homeScreenHistory = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.homeScreenHistory = connection_1.sequelize.define("homeScreenHistory", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    createdByUserRole: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    // createdByConCreRole:{
    //     type: DataTypes.INTEGER,
    //     allowNull: true,
    // },
    soberDayRating: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "0-10, for progress bar"
    },
    myAnswers: {
        type: sequelize_1.DataTypes.JSONB,
        allowNull: true
    },
    tags: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING),
        allowNull: true
    }
}, {
    tableName: "homeScreenHistory"
});
exports.homeScreenHistory.sync({ alter: true });
//# sourceMappingURL=userAnswerHistory.js.map