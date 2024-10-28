"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("payments", "status", {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: "pending", // Default to 'pending' to ensure backward compatibility
    });

    await queryInterface.addColumn("payment_transactions", "status", {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: "pending", // Default to 'pending' to ensure backward compatibility
    });

    await queryInterface.removeColumn("payment_transactions", "description");
  },

  down: async (queryInterface, Sequelize) => {
    // Revert the changes made in the `up` method.
    await queryInterface.removeColumn("payments", "status");
    await queryInterface.removeColumn("payment_transactions", "status");

    await queryInterface.addColumn("payment_transactions", "description", {
      type: Sequelize.STRING(255),
      allowNull: true,
    });
  },
};
