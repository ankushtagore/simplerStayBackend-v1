import { DataTypes } from "sequelize";
import { sequelize } from "../connection";
import { Owner } from "./ownerModel";
import { Property } from "./propertyModel";
import { User } from "./user";

export const Tenant: any = sequelize.define('tenants', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING(300),
    allowNull: true,
},
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  phone_number: {
    type: DataTypes.STRING(15),
    allowNull: false,
  },
  address: {
    type: DataTypes.STRING(1000),
    allowNull: false,
  },
  occupation: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  aadhar: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  monthly_rent: {
    type: DataTypes.DECIMAL,
    allowNull: true,

  },
  move_in_date: {
    type: DataTypes.DATEONLY,
    allowNull: true, 
  },
  move_out_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,

  },
  lease_term: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
   profile_image: {
    type: DataTypes.STRING(),
    allowNull: true,
  },
  emergency_contact_name: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  emergency_contact_phone: {
    type: DataTypes.STRING(150),
    allowNull: true,
  },
    owner_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Owner, // Reference the Owner model
      key: 'id'
    }
},
    user_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: User, // Reference the Owner model
      key: 'id'
    }
},
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Property, // Reference the Property model
      key: 'id'
    }
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1, //1 means active, 2 inactive, 3 soft deleted
  },
}, 
{
    tableName: "tenants",
}
);
Tenant.belongsTo(User, { foreignKey: 'user_id' }); // Define the association
Tenant.belongsTo(Owner, { foreignKey: 'owner_id' }); // Define the association
Tenant.belongsTo(Property, { foreignKey: 'property_id' }); // Define the association



Tenant.sync({ alter: true }).then(async () => {
});
