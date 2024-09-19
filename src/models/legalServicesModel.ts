import { sequelize } from "../connection";
import { CaseUpdate } from "./caseUpdateModel";
import { Property } from "./propertyModel";
import { User } from "./user";
const { DataTypes } = require("sequelize");

// Define the LegalServices model
export const LegalServices: any = sequelize.define(
  "legal_services",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    property_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Property,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    owner_user_id: {
      type: DataTypes.INTEGER,
      references: {
        model: User,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    tenant_user_id: {
      type: DataTypes.INTEGER,
      references: {
        model: User,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    report_reason: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    receiver_name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    sender_type: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        customValidator: (value: string) => {
          const enums = ["tenant", "owner"];
          if (!enums.includes(value)) {
            throw new Error("not a valid option");
          }
        },
      },
    },
    additional_issues: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    action_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "pending",
      validate: {
        customValidator: (value: string) => {
          const enums = ["pending", "review", "resolved", "rejected"];
          if (!enums.includes(value)) {
            throw new Error("not a valid option");
          }
        },
      },
    },
    images: {
      type: DataTypes.JSONB,
      allowNull: true,
      validate: {
        isUrlArray(value) {
          if (value && !Array.isArray(value)) {
            throw new Error("Images must be an array of URLs.");
          }
          if (
            value &&
            !value.every(
              (url) => typeof url === "string" && url.startsWith("http")
            )
          ) {
            throw new Error("Each image URL must be a valid HTTP URL.");
          }
        },
      },
    },
  },
  {
    timestamps: true,
    tableName: "legal_services",
  }
);

LegalServices.hasMany(CaseUpdate, {
  foreignKey: "case_id",
  as: "case_updates",
  onDelete: "CASCADE",
});
CaseUpdate.belongsTo(LegalServices, {
  foreignKey: "case_id",
  as: "legal_service",
});

LegalServices.findAll({
  include: [
    {
      model: CaseUpdate,
      as: "case_updates", // use the alias you defined
    },
  ],
})
  .then((legalServices) => {
    // console.log(legalServices);
  })
  .catch((error) => {
    console.error("Error fetching legal services with case updates:", error);
  });

// Sync the model with the database
LegalServices.sync({ alter: true })
  .then(() => {
    console.log("LegalServices table synced.");
  })
  .catch((error: any) => {
    console.error("Error synchronizing LegalServices model:", error);
  });
