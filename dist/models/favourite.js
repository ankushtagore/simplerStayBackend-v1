"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.favouriteModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.favouriteModel = connection_1.sequelize.define("favouriteModel", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    contentIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: false
    }
}, {
    tableName: "favourite"
});
exports.favouriteModel.sync({ alter: false });
//# sourceMappingURL=favourite.js.map