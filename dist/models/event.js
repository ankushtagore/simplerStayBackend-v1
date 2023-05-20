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
exports.eventModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.eventModel = connection_1.sequelize.define("events", {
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
        allowNull: false, comment: "1,3"
    },
    name: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    image: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    type: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: "Local Events-->1,virtual Events-->2"
    },
    eventDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true
    },
    status: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 1,
        comment: '0=>deleted,1=>active,2=>inactive'
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    link: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    addictionIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true,
        comment: "FK to addiction table"
    },
    tagIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    },
    isNotify: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    tableName: "events"
});
exports.eventModel.sync({ alter: false }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=event.js.map