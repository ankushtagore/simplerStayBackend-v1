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
exports.contentModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.contentModel = connection_1.sequelize.define("contents", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    contentTitle: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    createdBy: {
        type: sequelize_1.DataTypes.INTEGER,
        // references: {
        //     // This is a reference to users model
        //     model: "users",
        //     key: 'id',
        // },
        allowNull: true,
        comment: "FK to user table"
    },
    createdByRole: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false, comment: "1,2"
    },
    description: {
        type: sequelize_1.DataTypes.STRING,
        defaultValue: true
    },
    status: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: '1=> active, 2=>delete'
    },
    location: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    runTime: {
        type: sequelize_1.DataTypes.BIGINT,
        allowNull: true,
        comment: "Time stamp will be saved in milliseconds"
    },
    thumbnail: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    cast: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    },
    viewContent: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    addictionIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true,
        comment: "FK to addiction table"
    },
    contentType: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "1->drug,2->alcohol,3->meditation,4->excercise"
    },
    dailyViews: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    views: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    category: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "1->image ,0->video"
    },
    tags: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    },
    paidContent: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    },
    isNotify: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    tableName: "contents"
});
exports.contentModel.sync({ alter: false }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=content.js.map