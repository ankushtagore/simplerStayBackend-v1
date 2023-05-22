// import express from "express";
// const reviewRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { BankController } from "../controllers/bankController";
// import { addBank } from "../apiSchema/bankSchema";


router.get('/', tenantController.getAllTenants);
router.get('/:id', tenantController.getTenantById);
router.post('/', tenantController.createTenant);
router.put('/:id', tenantController.updateTenant);
router.delete('/:id', tenantController.deleteTenant);