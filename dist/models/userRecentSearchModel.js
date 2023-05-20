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
exports.userRecentSearchModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.userRecentSearchModel = connection_1.sequelize.define("userRecentSearches", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    createdBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "FK to user table"
    },
    createdByRole: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: "0,1,2"
    },
    tableName: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    tableId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: "refer id of table"
    },
    status: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 1,
        comment: '0=>deleted,1=>active,2=>inactive'
    }
}, {
    tableName: "userRecentSearches"
});
exports.userRecentSearchModel.sync({ alter: true }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=userRecentSearchModel.js.map