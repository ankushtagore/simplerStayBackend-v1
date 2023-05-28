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

//   app.use(`${ROUTE_PREFIX}/user`, userRoute);
//   app.use(`${ROUTE_PREFIX}/counselor`, counselorRoute);
//   app.use(`${ROUTE_PREFIX}/meeting`, meetingRoute);
//   app.use(`${ROUTE_PREFIX}/eventContent`, eventContentRoute);
//   app.use(`${ROUTE_PREFIX}/challenge`, challengeRoute);
//   app.use(`${ROUTE_PREFIX}/contentCreator`, contentCreatorRoute);
//   app.use(`${ROUTE_PREFIX}/cast`, castRoute);
//   app.use(`${ROUTE_PREFIX}/sos`, sosRoute);
//   app.use(`${ROUTE_PREFIX}/homeScreen`, homeScreenRoute);
//   app.use(`${ROUTE_PREFIX}/addiction`, addictionRoute);
//   app.use(`${ROUTE_PREFIX}/recentSearch`, userRecentSearchRoute);
//   app.use(`${ROUTE_PREFIX}/review`, reviewRoute);
//   app.use(`${ROUTE_PREFIX}/bank`, bankRoute);
//   app.use(`${ROUTE_PREFIX}/blockUser`, blockedUserRoute);
//   app.use(`${ROUTE_PREFIX}/birthday`, birthdayRoute);
//   app.use(`${ROUTE_PREFIX}/favourite`, favoutieRoute);
//   app.use(`${ROUTE_PREFIX}/playlist`, playlistRoute);

};