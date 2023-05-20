"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.answerModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.answerModel = connection_1.sequelize.define("answerModel", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    questionId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    answer: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    tags: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    },
    count: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 0,
        allowNull: true
    }
}, {
    tableName: "answerModel"
});
exports.answerModel.sync({ alter: false });
//# sourceMappingURL=answerModel.js.map