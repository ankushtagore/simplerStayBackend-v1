import express from "express"
// const express = require('express');
const router = express.Router();
const ownerTenantMappingController = require('../controllers/ownerTenantMappingController');

// Create OwnerTenantMapping
router.post('/create', ownerTenantMappingController.create);

// Read OwnerTenantMapping
router.get('/read/:id', ownerTenantMappingController.read);

// Update OwnerTenantMapping
router.put('/update/:id', ownerTenantMappingController.update);

// Soft Delete OwnerTenantMapping
router.delete('/soft-delete/:id', ownerTenantMappingController.softDelete);

// Restore Soft Deleted OwnerTenantMapping
router.put('/restore/:id', ownerTenantMappingController.restore);

module.exports = router;
