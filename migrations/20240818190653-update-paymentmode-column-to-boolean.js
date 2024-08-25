"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Change `payment_mode` column from INTEGER to STRING
    await queryInterface.changeColumn("payments", "payment_mode", {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: "cash",
      validate: {
        isIn: [["cash", "upi", "card"]],
      },
    });

    // Optionally, add additional migration logic if needed, e.g., adjusting data types, adding new columns, etc.
  },

  down: async (queryInterface, Sequelize) => {
    // Reverse the changes made in the 'up' method

    // Change `payment_mode` column back to INTEGER
    await queryInterface.changeColumn("payments", "payment_mode", {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
  },
};
