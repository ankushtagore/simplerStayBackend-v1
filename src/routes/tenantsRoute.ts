// routes/tenantRoutes.js

import express from "express";
import * as auth from "../middleware/auth";
import { TenantController } from "./../controllers/tenantController";

const tenantRoute = express.Router();

const tenantController = new TenantController();

// Existing routes

tenantRoute.get(
  "/property/:propertyId/termination-requests",
  auth.validateUserToken,
  tenantController.getTerminationRequestsForProperty
);

// GET: Fetch all termination requests for a specific tenant
tenantRoute.get(
  "/termination-requests",
  auth.validateUserToken,
  tenantController.getTerminationRequestsForTenant
);
tenantRoute.get(
  "/owner/termination-requests",
  auth.validateUserToken,
  tenantController.getTerminationRequestsForOwner
);

tenantRoute.post(
  "/inviteTenantToProperty",
  auth.validateUserToken,
  tenantController.inviteTenantToProperty
);
tenantRoute.post("/signin", auth.validateUserToken, tenantController.signIn);
tenantRoute.post(
  "/tenants",
  auth.validateUserToken,
  tenantController.updateTenant
);
tenantRoute.post(
  "/tenant-owner",
  auth.validateUserToken,
  tenantController.createTenantByOwner
);
tenantRoute.get(
  "/owners-tenants",
  auth.validateUserToken,
  tenantController.getTenantBySenderId
);
tenantRoute.get(
  "/details",
  auth.validateUserToken,
  tenantController.getTenantByUserId
);
tenantRoute.get(
  "/:tenant-id",
  auth.validateUserToken,
  tenantController.getTenantDetails
);
tenantRoute.get("/:id", auth.validateUserToken, tenantController.getTenantById);
tenantRoute.put("/", auth.validateUserToken, tenantController.updateTenant);
tenantRoute.put(
  "/property/:propertyId",
  auth.validateUserToken,
  tenantController.updateTenantProperty
);

// New routes for termination requests
// Tenant initiates termination request
tenantRoute.post(
  "/terminate",
  auth.validateUserToken,
  tenantController.initiateTermination
);

// Owner responds to termination request
tenantRoute.post(
  "/termination-request/owner/respond",
  auth.validateUserToken,
  tenantController.ownerRespondsToTermination
);

// Tenant responds to termination request
tenantRoute.post(
  "/termination-request/respond",
  auth.validateUserToken,
  tenantController.tenantRespondsToTermination
);
export default tenantRoute;
