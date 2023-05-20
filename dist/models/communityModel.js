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
exports.communityModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.communityModel = connection_1.sequelize.define("community", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    communityName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    communityType: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: '1=>public/2=>private'
    },
    addedByAdmin: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: true,
    },
    createdByUserId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "FK to user table"
    },
    createdByConCreId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "FK to collaborator table"
    },
    createdBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "FK to user table"
    },
    createdByRole: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "1,3"
    },
    status: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: `0=>inActive,1=>active, 2=>delete`
    },
    thumbnail: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    addictionIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    },
    tag: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    },
    description: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: "community"
});
exports.communityModel.sync({ alter: true }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=communityModel.js.map