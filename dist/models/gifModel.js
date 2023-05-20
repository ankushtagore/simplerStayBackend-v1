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
exports.gifModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.gifModel = connection_1.sequelize.define("gifs", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    type: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: "sober count -->1, celebrations-->2"
    },
    title: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    gif: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    gifDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    status: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 1,
        comment: '0=>inactive, 1=>active,2=>delete'
    },
}, {
    tableName: "gifs"
});
exports.gifModel.sync({ alter: true }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=gifModel.js.map