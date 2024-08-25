import accountDetailsRoute from "./accountDetailsRoute";
import invitesRoute from "./invitesRoute";
import maintenanceRoute from "./maintenanceRoute";
import ownerRoute from "./ownerRoutes";
import paymentRoute from "./paymentRoute";
import propertyRoute from "./propertyRoute";
import tenantRoute from "./tenantsRoute";
import userRoute from "./userRoute";
// import tenantOwnerPropertyRoute from "./viewsRoute";


// const ROUTE_PREFIX = process.env.ROUTE_PREFIX;
module.exports = function (app) {
  app.use(`/tenant`, tenantRoute);
  app.use(`/owner`, ownerRoute);
  app.use(`/property`, propertyRoute);
  app.use(`/payment`, paymentRoute);
  app.use(`/maintenance`, maintenanceRoute);
  app.use(`/accountDetails`, accountDetailsRoute);
  app.use(`/users`, userRoute);
  app.use(`/invites`, invitesRoute);
  // app.use(`/views`, tenantOwnerPropertyRoute);


  

};