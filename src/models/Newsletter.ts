const { DataTypes } = require("sequelize");
import { sequelize } from "../connection";

export const NewsletterSocyLu: any = sequelize.define("newsletterSocyLu", {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  // Add other fields as necessary
});

NewsletterSocyLu.sync({ alter: true })
  .then(() => {
    console.log("NewsletterSocyLu table synced");
  })
  .catch((error) => {
    console.error("Error syncing NewsletterSocyLu table:", error);
  });
