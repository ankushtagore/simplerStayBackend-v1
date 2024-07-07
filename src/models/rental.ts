import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";


export const Rental: any = sequelize.define('rentals', {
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
    tableName: 'rentals',
    timestamps: true, // Enable timestamps
});

Rental.belongsTo(User, { foreignKey: 'user_id' }); // Define the association

// Rental.sync({ alter: true }).then(async () => {
//     // Code for synchronization completion
// });

Rental.sync({ alter: true }).then(() => {
    console.log('Rental table synced');
}).catch((error) => {
    console.error('Error syncing Rental table:', error);
});