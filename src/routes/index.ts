import accountDetailsRoute from "./accountDetailsRoute";
import caseUpdateRoute from "./caseUpdateRoute";
import deviceNotificationRoute from "./deviceNotificationRoute";
import financialSummaryRoute from "./financialSummaryRoute";
import invitesRoute from "./invitesRoute";
import legalServicesRoute from "./legalServicesRoute";
import maintenanceRoute from "./maintenanceRoute";
import ownerRoute from "./ownerRoutes";
import paymentRoute from "./paymentRoute";
import propertyRoute from "./propertyRoute";
import tenantRoute from "./tenantsRoute";
import termsRoute from "./termAndConditionRoute";
import userRoute from "./userRoute";
import newsletterRoute from "./newsletterRoutes";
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
  app.use(`/legal-services`, legalServicesRoute);
  app.use(`/case-update`, caseUpdateRoute);
  app.use(`/terms`, termsRoute);
  app.use(`/financial-summary`, financialSummaryRoute);
  app.use(`/device-notifications`, deviceNotificationRoute);
  app.use(`/newsletters`, newsletterRoute);

  // app.use(`/views`, tenantOwnerPropertyRoute);
};
