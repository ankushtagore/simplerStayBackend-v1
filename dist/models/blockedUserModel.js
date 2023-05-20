"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blockedUserModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.blockedUserModel = connection_1.sequelize.define("blockedUsers", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    blockedTo: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    blockeddBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    blockedByRole: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    blockToRole: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: false
    }
}, {
    tableName: "blockedUsers"
});
exports.blockedUserModel.sync({ alter: true });
//# sourceMappingURL=blockedUserModel.js.map