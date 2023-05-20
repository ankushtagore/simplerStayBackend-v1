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
exports.challengeCommentModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.challengeCommentModel = connection_1.sequelize.define("challengeComments", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    comment: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    addedBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: 'pass Id of user/admin'
    },
    addedByRole: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: '1=>user/2=>couselor/3=>Contentcreator/4=>admin'
    },
    challengeId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    receiversId: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        defaultValue: []
    },
    readStatus: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        defaultValue: []
    },
    isDeleted: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
}, {
    tableName: "challengeComments"
});
exports.challengeCommentModel.sync({ alter: false }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=challengeCommentsModel.js.map