
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";

export const userFcmModel: any = sequelize.define("userFcm", {

    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    type: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: '1-->android,2-->ios'
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    role: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: '1-->user,2-->counselor,3-->contentCreator'
    },
    fcmTokens: {
        type: DataTypes.STRING,
        allowNull: true
    },
}, {
    timestamps: true
});
userFcmModel.sync({ alter: false });