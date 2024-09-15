import { DataTypes, literal } from "sequelize";
import { sequelize } from "../connection";
import { User } from "./user";

export const Owner: any = sequelize.define('owners', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    aadhar: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    address: {
        type: DataTypes.STRING(200),
        allowNull: true,
    },
    city: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    state: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    zip_code: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    status: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 1, // active = 1, inactive = 0
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
       name: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    occupation: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: literal('CURRENT_TIMESTAMP'),
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: literal('CURRENT_TIMESTAMP'),
  },
}, {
    tableName: 'owners',
    timestamps: true,
});

Owner.belongsTo(User, { foreignKey: 'user_id' });

Owner.sync({ alter: true }).then(async () => {
    // Syncing model changes
});
