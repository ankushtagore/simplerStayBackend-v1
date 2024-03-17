import accountDetailsRoute from "./accountDetailsRoute";
import adminRoute from "./adminRoute";
import maintenanceRoute from "./maintenanceRoute";
import ownerRoute from "./ownerRoutes";
import paymentRoute from "./paymentRoute";
import propertyRoute from "./propertyRoute";
import tenantRoute from "./tenantsRoute";


// const ROUTE_PREFIX = process.env.ROUTE_PREFIX;
module.exports = function (app) {
  app.use(`/admin`, adminRoute);
  app.use(`/tenant`, tenantRoute);
  app.use(`/owner`, ownerRoute);
  app.use(`/property`, propertyRoute);
  app.use(`/payment`, paymentRoute);
  app.use(`/maintenance`, maintenanceRoute);
  app.use(`/accountDetails`, accountDetailsRoute);

};