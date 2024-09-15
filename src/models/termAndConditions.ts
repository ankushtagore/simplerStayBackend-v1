import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../connection';
import { User } from './user';
import { Property } from './propertyModel';

// Define the TermsAndConditions model
export const TermsAndConditions:any = sequelize.define('term_conditions', {
  owner_user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id',
    },
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Property,
      key: 'id',
    },
  },
  security_deposit: {
    type: DataTypes.DECIMAL,
    allowNull: false,
  },
  rent_due_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  friends_allowed: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
  maintenance_responsibility: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  tenant_background_check: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
  property_access: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  damage_responsibility: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

// Associations
TermsAndConditions.belongsTo(User, { foreignKey: 'owner_user_id', as: 'owner' });
// TermsAndConditions.belongsTo(Property, { foreignKey: 'property_id', as: 'property' });

// Sync model
TermsAndConditions.sync({ alter: true }).then(() => {
  console.log('TermAndConditions table synced');
}).catch((error) => {
  console.error('Error syncing TermAndConditions table:', error);
});

