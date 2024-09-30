// "use strict";
"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  },
};

// /** @type {import('sequelize-cli').Migration} */
// module.exports = {
//   async up(queryInterface, Sequelize) {
//     return queryInterface.sequelize.query(`
//  CREATE VIEW tenant_property_owner_views AS
// SELECT
//   t.id AS tenant_id,
//   t.name AS tenant_name,
//   t.phone_number AS tenant_phone,
//   t.address AS tenant_address,
//   t.occupation AS tenant_occupation,
//   t.aadhar AS tenant_aadhar,
//   t.monthly_rent AS tenant_monthly_rent,
//   t.move_in_date AS tenant_move_in_date,
//   t.move_out_date AS tenant_move_out_date,
//   t.lease_term AS tenant_lease_term,
//   t.status AS tenant_status,
//   p.id AS property_id,
//   p.name AS property_name,
//   p.address_line_1 AS property_address_line_1,
//   p.address_line_2 AS property_address_line_2,
//   p.city AS property_city,
//   p.state AS property_state,
//   p.pincode AS property_pincode,
//   p.country AS property_country,
//   p.monthly_rent AS property_price,
//   p.bedrooms AS property_bedrooms,
//   p.bathrooms AS property_bathrooms,
//   p.property_type AS property_type,
//   p.area AS property_area,
//   p.furnished AS property_furnished,
//   p.pets_allowed AS property_pets_allowed,
//   p.parking_available AS property_parking_available,
//   o.id AS owner_id,
//   o.name AS owner_name,
//   o.aadhar AS owner_aadhar,
//   o.address AS owner_address,
//   o.city AS owner_city,
//   o.state AS owner_state,
//   o.zip_code AS owner_zip_code,
//   o.status AS owner_status
// FROM
//   tenants t
// LEFT JOIN
//   properties p ON t.property_id = p.id
// LEFT JOIN
//   owners o ON p.owner_id = o.id;
//   `);
//   },
//   async down(queryInterface, Sequelize) {
//     return queryInterface.sequelize.query(`
//     DROP VIEW IF EXISTS tenant_property_owner_views;
//   `);
//   },
// };
