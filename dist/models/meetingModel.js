"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.meetingModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.meetingModel = connection_1.sequelize.define("meetingModel", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    meetingType: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "0-virtual , 1->local"
    },
    meetingLink: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    meetingStartTime: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false
    },
    meetingEndTime: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true
    },
    membersIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING),
        allowNull: true
    },
    createdBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true
    },
    isCreatedByAdmin: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    },
    image: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    isNotify: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    tableName: "meeting"
});
exports.meetingModel.sync({ alter: true });
//# sourceMappingURL=meetingModel.js.map