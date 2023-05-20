"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.adminModel = connection_1.sequelize.define("admins", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    email: {
        type: sequelize_1.DataTypes.STRING,
        unique: true
    },
    adminRole: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 2,
        comment: '1=>super_admin/2=>sub_admin'
    },
    phoneNumber: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
        unique: {
            name: 'phone',
            msg: 'This phone number is already registered'
        }
    },
    status: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: '0=>inactive,1=>active,2=>deleted'
    },
    password: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    moduleWisePermissions: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.DECIMAL),
        allowNull: true,
    },
    forgotPasswordToken: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    dateOfBirth: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: true,
    },
    address: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    city: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    zipcode: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true
    },
    profilePic: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: "admins"
});
exports.adminModel.sync({ alter: false }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=admin.js.map