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
exports.supportModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.supportModel = connection_1.sequelize.define('support', {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    send_by: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "users",
            key: 'id'
        },
        comment: "FK "
    },
    send_to: {
        type: sequelize_1.DataTypes.INTEGER,
        references: {
            model: "users",
            key: 'id'
        },
        allowNull: false,
        comment: "FK "
    },
    send_by_role: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    send_to_role: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    }
}, {
    tableName: "support",
    indexes: [
        {
            fields: ['send_by', 'send_by_role']
        },
        {
            fields: ['send_to', 'send_to_role']
        }
    ]
});
exports.supportModel.sync({ alter: false }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=support.js.map