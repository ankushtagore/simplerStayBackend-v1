import { DataTypes } from "sequelize";
import { sequelize } from "../connection";

export const supportModel: any = sequelize.define('support', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    send_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "users",
            key: 'id'
        },
        comment: "FK "
    },
    send_to: {
        type: DataTypes.INTEGER,
        references: {
            model: "users",
            key: 'id'
        },
        allowNull: false,
        comment: "FK "
    },
    send_by_role: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    send_to_role: {
        type: DataTypes.INTEGER,
        allowNull: false,
    }
},
    {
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

// supportModel.sync({ alter: false }).then(async () => {
// });

supportModel.sync({ alter: true }).then(() => {
    console.log('Support table synced');
}).catch((error) => {
    console.error('Error syncing Support table:', error);
});