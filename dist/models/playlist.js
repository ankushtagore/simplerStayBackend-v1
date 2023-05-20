"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.playlistModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.playlistModel = connection_1.sequelize.define("playlistModel", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    title: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    image: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    contentIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    }
}, {
    tableName: "playlist"
});
exports.playlistModel.sync({ alter: false });
//# sourceMappingURL=playlist.js.map