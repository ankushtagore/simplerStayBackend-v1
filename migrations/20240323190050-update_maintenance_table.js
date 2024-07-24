'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('maintenance', 'property_id', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Property',
        key: 'id'
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('maintenance', 'property_id');
  }
};
