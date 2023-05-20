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
exports.addresssModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.addresssModel = connection_1.sequelize.define("addresses", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    userType: {
        type: sequelize_1.DataTypes.INTEGER, allowNull: false
    },
    userId: {
        type: sequelize_1.DataTypes.INTEGER, allowNull: false
    },
    address: {
        type: sequelize_1.DataTypes.STRING, allowNull: false
    },
    floorUnit: {
        type: sequelize_1.DataTypes.STRING, allowNull: true
    },
    city: {
        type: sequelize_1.DataTypes.STRING, allowNull: false
    },
    state: {
        type: sequelize_1.DataTypes.STRING, allowNull: true
    },
    zipCode: {
        type: sequelize_1.DataTypes.STRING, allowNull: true
    },
    point: {
        type: sequelize_1.DataTypes.GEOMETRY('POINT'),
        allowNull: false
    },
    isDefault: {
        type: sequelize_1.DataTypes.BOOLEAN, allowNull: true, defaultValue: true
    },
}, {
    tableName: "addresses"
});
exports.addresssModel.sync({ alter: false }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=addressModel.js.map