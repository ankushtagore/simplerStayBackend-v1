import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Tenant } from "./tenantModel";
import { Owner } from "./ownerModel";

export const AccountDetails: any = sequelize.define('account_details', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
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
    },
    tenant_id: {  // Make sure this matches your database schema
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: Tenant,
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    owner_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: Owner,
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
}, {
    tableName: 'account_details',
    timestamps: true, // Enable timestamps
});

AccountDetails.belongsTo(Owner, { foreignKey: 'owner_id' }); // Define the association
AccountDetails.belongsTo(Tenant, { foreignKey: 'tenant_id' }); // Define the association

AccountDetails.sync({ alter: true }).then(async () => {
    // Code for synchronization completion
});
