import express from "express";
const tenantRoute = express.Router();
import * as auth from "../middleware/auth";

import * as TenantController from "./../controllers/tenantController"
// import userRoute from "./userRoute";

const tenantController = new TenantController.TenantController();


tenantRoute.get('/allTenant',auth.validateAdminToken, tenantController.getAllTenants);
tenantRoute.get('/tenant/:id',auth.validateAdminToken, tenantController.getTenantById);
tenantRoute.post('/addTenant', tenantController.createTenant);
tenantRoute.put('/updateTenant/:id',auth.validateAdminToken, tenantController.updateTenant);
tenantRoute.delete('deleteTenant/:id',auth.validateAdminToken, tenantController.deleteTenant);

export default tenantRoute;
