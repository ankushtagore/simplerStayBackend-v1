"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert(
      "roles",
      [
        { id: 1, role_name: "admin" },
        { id: 2, role_name: "owner" },
        { id: 3, role_name: "tenant" },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete("roles", null, {});
  },
};
