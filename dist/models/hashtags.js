"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashtagsModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.hashtagsModel = connection_1.sequelize.define("hashtagsModel", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    tag: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
}, {
    tableName: "hastags"
});
exports.hashtagsModel.sync({ alter: false });
//# sourceMappingURL=hashtags.js.map