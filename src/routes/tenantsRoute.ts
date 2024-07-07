import express from "express";
import * as auth from "../middleware/auth";
import {TenantController} from "./../controllers/tenantController"
const tenantRoute = express.Router();

const tenantController = new TenantController();

    tenantRoute.post("/signin", auth.validateUserToken, tenantController.signIn);
    tenantRoute.post("/tenants",  auth.validateUserToken,tenantController.addTenantDetails);
    tenantRoute.post("/tenant-owner", auth.validateUserToken, tenantController.createTenantByOwner);
    tenantRoute.get("/tenants",auth.validateUserToken, tenantController.getAllTenants);
    tenantRoute.get("/owners-all-tenant",auth.validateUserToken, tenantController.getTenantBySenderId);
    tenantRoute.get("/tenants/:id",auth.validateUserToken,  tenantController.getTenantById);
    tenantRoute.put("/tenants/:id",auth.validateUserToken, tenantController.updateTenant);
    tenantRoute.delete("/tenants/:id",auth.validateUserToken, auth.validateAdminToken,  tenantController.deleteTenant);


export default tenantRoute;
