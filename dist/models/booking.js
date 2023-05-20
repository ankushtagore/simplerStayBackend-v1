"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
const user_1 = require("./user");
exports.bookingModel = connection_1.sequelize.define("bookingModel", {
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
    meetingLink: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    bookingDate: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false
    },
    bookingTime: {
        type: sequelize_1.DataTypes.TIME,
        allowNull: true,
        comment: "hh:mm:ss"
    },
    membersIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING),
        allowNull: true
    },
    createdBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    bookingStatus: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        comment: "0-pending , 1->completed, 2-> cancel"
    },
    amount: {
        type: sequelize_1.DataTypes.DECIMAL,
        allowNull: true,
        defaultValue: 0,
    },
}, {
    tableName: "bookings"
});
exports.bookingModel.sync({ alter: true });
exports.bookingModel.hasOne(user_1.userModel, { foreignKey: 'id', sourceKey: "createdBy", targetKey: 'createdBy' });
//# sourceMappingURL=booking.js.map