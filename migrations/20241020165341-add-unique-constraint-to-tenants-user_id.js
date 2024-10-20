// migrations/YYYYMMDDHHMMSS-add-unique-constraint-to-tenants-user_id.js

"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addConstraint("tenants", {
      fields: ["user_id"],
      type: "unique",
      name: "unique_tenant_user_id",
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeConstraint("tenants", "unique_tenant_user_id");
  },
};
