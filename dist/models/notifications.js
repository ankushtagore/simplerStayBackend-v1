"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.notificationModel = connection_1.sequelize.define('notifications', {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    userType: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: '0=>active,1=>custom'
    },
    notificationBody: {
        type: sequelize_1.DataTypes.STRING(4096),
        allowNull: true,
    },
    notificationTitle: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    sendersId: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: null
    },
    userId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    role: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true
    },
    readStatus: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    },
    notificationType: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
        defaultValue: "",
        comment: 'Email,Push,SMS'
    },
    actionRequired: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    },
    notificationMetadata: {
        type: sequelize_1.DataTypes.JSONB,
    },
    receiverType: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: null,
        comment: '1=>subadmin,2=>user'
    },
    profilePic: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
}, {
    timestamps: true
});
exports.notificationModel.sync({ alter: false });
//# sourceMappingURL=notifications.js.map