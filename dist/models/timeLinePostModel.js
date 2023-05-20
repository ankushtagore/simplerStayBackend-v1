"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timelinePostModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.timelinePostModel = connection_1.sequelize.define("timelinePostModel", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    rolePostBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: "role of user who is posting on timeline"
    },
    rolePostedTo: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: "role of user who is being posted by other  on timeline"
    },
    idPostBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: "id of user who is posting on timeline"
    },
    idPostedTo: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: "id of user who is being posted by other  on timeline"
    },
    type: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: "1->Birthday Messages"
    },
    message: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false
    },
    image: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    status: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        comment: "0->active, 1->inActive"
    }
}, {
    tableName: "timelinePosts"
});
exports.timelinePostModel.sync({ alter: false });
//# sourceMappingURL=timeLinePostModel.js.map