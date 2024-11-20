// routes/deviceRoutes.ts

import express from "express";
import * as auth from "../middleware/auth";
import deviceController from "../controllers/deviceNotificationController";

const deviceNotificationRoute = express.Router();

// deviceNotificationRoute.post(
//   "/add",
//   auth.validateUserToken,
// //   validateAddDeviceToken, // Middleware for validating add device token request
//   deviceController.addDeviceToken
// );

/**
 * @route DELETE /api/devices/remove
 * @desc Remove a device token
 * @access Private
 */
// deviceNotificationRoute.delete(
//   "/remove",
//   auth.validateUserToken,
//   deviceController.removeDeviceToken
// );

/**
 * @route POST /api/devices/send-test
 * @desc Send a test notification to the auth.validateUserTokend user
 * @access Private
 */
deviceNotificationRoute.post(
  "/send-test",
  //   auth.validateUserToken,
  deviceController.sendTestNotification
);

/**
 * @route POST /api/devices/send
 * @desc Send a notification to multiple users
 * @access Private
 */
deviceNotificationRoute.post(
  "/send",
  auth.validateUserToken,
  //   validateSendNotifications, // Middleware for validating send notifications request
  deviceController.sendNotificationToUsers
);

/**
 * @route POST /api/devices/send-all
 * @desc Send a notification to all users
 * @access Private
 */
deviceNotificationRoute.post(
  "/send-all",
  auth.validateUserToken,
  deviceController.sendNotificationToAll
);

export default deviceNotificationRoute;
