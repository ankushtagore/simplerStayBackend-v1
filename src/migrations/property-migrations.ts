'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // First, set a default value for existing rows if any
    await queryInterface.sequelize.query(`
      UPDATE "properties" SET "property_type" = 'others' WHERE "property_type" IS NULL;
      UPDATE "properties" SET "furnished" = 'unfurnished' WHERE "furnished" IS NULL;
    `);

    // Change the column types
    await queryInterface.changeColumn('properties', 'property_type', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: 'others',
    });

    await queryInterface.changeColumn('properties', 'furnished', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: 'unfurnished',
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Revert changes
    await queryInterface.changeColumn('properties', 'property_type', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });

    await queryInterface.changeColumn('properties', 'furnished', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
  }
};
