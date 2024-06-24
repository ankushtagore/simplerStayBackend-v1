import express from "express";
import * as auth from "../middleware/auth";
import {TenantController} from "./../controllers/tenantController"
const tenantRoute = express.Router();

const tenantController = new TenantController();

    tenantRoute.post("/signin",  tenantController.signIn);
    tenantRoute.post("/tenants",  tenantController.createTenant);
    tenantRoute.post("/tenant-owner",  tenantController.createTenantByOwner);
    tenantRoute.get("/tenants", tenantController.getAllTenants);
    tenantRoute.get("/owners-all-tenant", tenantController.getTenantBySenderId);
    tenantRoute.get("/tenants/:id",  tenantController.getTenantById);
    tenantRoute.put("/tenants/:id", tenantController.updateTenant);
    tenantRoute.delete("/tenants/:id", auth.validateAdminToken,  tenantController.deleteTenant);


export default tenantRoute;
