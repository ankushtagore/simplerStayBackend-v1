import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";


export const AccountDetails: any = sequelize.define('account_details', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: User,
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    account_holder_name: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    bank_name: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    account_number: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    ifsc_number: {
        type: DataTypes.STRING,
        allowNull: true,
    },

    upi_id: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    pan_card: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    user_type: {
        type: DataTypes.STRING,
        allowNull: true,
    }
}, {
    tableName: 'account_details',
    timestamps: true, // Enable timestamps
});

AccountDetails.belongsTo(User, { foreignKey: 'user_id' }); // Define the association

AccountDetails.sync({ alter: true }).then(async () => {
    // Code for synchronization completion
    console.log("AccountDetails table synced.")
}); 
