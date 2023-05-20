"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.questionModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.questionModel = connection_1.sequelize.define("questionModel", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    question: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    options: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.JSONB),
        allowNull: true
    },
    multiChoice: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    },
    descriptive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    },
    answeredBy: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER)
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    tableName: "question"
});
exports.questionModel.sync({ alter: false });
//# sourceMappingURL=questionModel.js.map