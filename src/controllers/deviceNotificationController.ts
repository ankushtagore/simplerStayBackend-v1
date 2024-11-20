// controllers/deviceController.ts

import { Request, Response } from "express";
import deviceService from "../services/deviceTokenService";
import { AppLogger } from "../utils/app-logger";

class DeviceController {
  /**
   * Adds a device token for the authenticated user.
//    *
//    * @param {Request} req - The Express request object.
//    * @param {Response} res - The Express response object.
//    */
  //   public async addDeviceToken(req: Request, res: Response): Promise<void> {
  //     try {
  //       const userId: number = req.user.id; // Assuming authentication middleware sets req.user
  //       const { token, platform } = req.body;

  //       const newDeviceToken = await deviceService.addDeviceToken({
  //         userId,
  //         token,
  //         platform,
  //       });

  //       res.status(201).json({
  //         message: "Device token added successfully.",
  //         deviceToken: newDeviceToken,
  //       });
  //     } catch (error: any) {
  //       AppLogger.error("Error in addDeviceToken:", error);
  //       res.status(400).json({ message: error.message });
  //     }
  //   }

  /**
   * Removes a device token for the authenticated user.
   *
//    * @param {Request} req - The Express request object.
//    * @param {Response} res - The Express response object.
//    */
  //   public async removeDeviceToken(req: Request, res: Response): Promise<void> {
  //     try {
  //       const userId: number = req.user.id; // Assuming authentication middleware sets req.user
  //       const { token } = req.body;

  //       if (!token) {
  //         res.status(400).json({ message: "Device token is required." });
  //         return;
  //       }

  //       const result = await deviceService.removeDeviceToken(token);

  //       res.status(200).json(result);
  //     } catch (error: any) {
  //       AppLogger.error("Error in removeDeviceToken:", error);
  //       res.status(400).json({ message: error.message });
  //     }
  //   }

  /**
   * Sends a test notification to the authenticated user.
   *
   * @param {Request} req - The Express request object.
   * @param {Response} res - The Express response object.
   */
  public async sendTestNotification(req: any, res: any) {
    try {
      const userId = req?.user?.user_id || 4; // Assuming authentication middleware sets req.user

      const notificationData = {
        title: "Test Notification",
        body: "This is a test notification.",
        data: {
          type: "test",
        },
      };

      const result = await deviceService.sendNotificationToUser(
        userId,
        notificationData
      );

      res.status(200).json(result);
    } catch (error: any) {
      AppLogger.error("Error in sendTestNotification:", error);
      res.status(400).json({ message: error.message });
    }
  }

  /**
   * Sends a notification to multiple users.
   *
   * @param {Request} req - The Express request object.
   * @param {Response} res - The Express response object.
   */
  public async sendNotificationToUsers(req: any, res: any): Promise<void> {
    try {
      const { userIds, notificationData } = req.body;

      if (!Array.isArray(userIds) || userIds.length === 0) {
        res
          .status(400)
          .json({ message: "User IDs must be a non-empty array." });
        return;
      }

      if (
        !notificationData ||
        !notificationData.title ||
        !notificationData.body
      ) {
        res
          .status(400)
          .json({ message: "Notification title and body are required." });
        return;
      }

      const result = await deviceService.sendNotificationToUsers(
        userIds,
        notificationData
      );

      res.status(200).json(result);
    } catch (error: any) {
      AppLogger.error("Error in sendNotificationToUsers:", error);
      res.status(400).json({ message: error.message });
    }
  }

  /**
   * Sends a notification to all users.
   *
   * @param {Request} req - The Express request object.
   * @param {Response} res - The Express response object.
   */
  public async sendNotificationToAll(req: any, res: any): Promise<void> {
    try {
      const { notificationData } = req.body;

      if (
        !notificationData ||
        !notificationData.title ||
        !notificationData.body
      ) {
        res
          .status(400)
          .json({ message: "Notification title and body are required." });
        return;
      }

      const result = await deviceService.sendNotificationToAll(
        notificationData
      );

      res.status(200).json(result);
    } catch (error: any) {
      AppLogger.error("Error in sendNotificationToAll:", error);
      res.status(400).json({ message: error.message });
    }
  }
}

const deviceController = new DeviceController();
export default deviceController;
