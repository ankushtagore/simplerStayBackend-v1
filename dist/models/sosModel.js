"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sosModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.sosModel = connection_1.sequelize.define("sosModel", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    sosType: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: "1->Message, 2->Post"
    },
    title: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    message: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false
    },
    image: {
        type: sequelize_1.DataTypes.STRING,
    },
    createdBy: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    treatedBy: {
        type: sequelize_1.DataTypes.INTEGER
    },
    status: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "0->unAttended, 1->attended"
    },
    genderPreferred: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    }
}, {
    tableName: "sos"
});
exports.sosModel.sync({ alter: false });
//# sourceMappingURL=sosModel.js.map