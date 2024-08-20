import express from "express";
import * as auth from "../middleware/auth";
import {TenantController} from "./../controllers/tenantController"
const tenantRoute = express.Router();

const tenantController = new TenantController();
    tenantRoute.post("/inviteTenantToProperty",  auth.validateUserToken,tenantController.inviteTenantToProperty);
    tenantRoute.post("/signin", auth.validateUserToken, tenantController.signIn);
    tenantRoute.post("/tenants",  auth.validateUserToken,tenantController.updateTenant);
    tenantRoute.post("/tenant-owner", auth.validateUserToken, tenantController.createTenantByOwner);
    // tenantRoute.get("/tenants",auth.validateUserToken, tenantController.getAllTenants);
    tenantRoute.get("/owners-tenants",auth.validateUserToken, tenantController.getTenantBySenderId);
    tenantRoute.get("/details",auth.validateUserToken,  tenantController.getTenantByUserId);
    tenantRoute.get("/:tenant-id",auth.validateUserToken,  tenantController.getTenantDetails);
    tenantRoute.get("/:id",auth.validateUserToken,  tenantController.getTenantById); // new api to fetch entire data of a tenant
    tenantRoute.put("/",auth.validateUserToken, tenantController.updateTenant);
    // tenantRoute.delete("/tenants/:id",auth.validateUserToken, auth.validateAdminToken,  tenantController.deleteTenant);
    tenantRoute.put('/property/:propertyId',auth.validateUserToken, tenantController.updateTenantProperty);


export default tenantRoute;
