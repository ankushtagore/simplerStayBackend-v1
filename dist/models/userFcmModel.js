"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userFcmModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.userFcmModel = connection_1.sequelize.define("userFcm", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    type: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: '1-->android,2-->ios'
    },
    userId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    role: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: '1-->user,2-->counselor,3-->contentCreator'
    },
    fcmTokens: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
}, {
    timestamps: true
});
exports.userFcmModel.sync({ alter: false });
//# sourceMappingURL=userFcmModel.js.map