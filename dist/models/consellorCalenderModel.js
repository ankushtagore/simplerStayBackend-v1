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
exports.collaboratorCalenderModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.collaboratorCalenderModel = connection_1.sequelize.define("collaboratorCalenders", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    createdBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true
    },
    createdByRole: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false, comment: "1,3"
    },
    fromTime: {
        type: sequelize_1.DataTypes.TIME,
        allowNull: false
    },
    toTime: {
        type: sequelize_1.DataTypes.TIME,
        allowNull: false
    },
    slotDate: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false
    }
}, {
    tableName: "collaboratorCalenders"
});
exports.collaboratorCalenderModel.sync({ alter: true }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=consellorCalenderModel.js.map