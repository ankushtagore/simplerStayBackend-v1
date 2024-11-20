// src/services/deviceTokenService.ts

import { DeviceToken } from "../models/deviceTokenModel";
import { AppLogger } from "../utils/app-logger";
import { sendNotification } from "../utils/helperFunction";

interface AddDeviceTokenParams {
  userId: number;
  token: string;
  platform: string;
}

export async function addDeviceToken(params: AddDeviceTokenParams) {
  const transaction = await DeviceToken.sequelize?.transaction(); // Start a transaction
  try {
    const { userId, token, platform } = params;

    // Input Validation
    if (!token || !userId || !platform) {
      throw new Error("Missing required fields: userId, token, or platform.");
    }

    // Check if the token already exists and is associated with a different user
    const existingToken = await DeviceToken.findOne({
      where: { token },
      transaction,
    });

    if (existingToken) {
      if (existingToken.user_id !== userId) {
        // Token is associated with another user; handle accordingly
        throw new Error(
          "Device token is already associated with another user."
        );
      }

      // Update the platform if it has changed
      if (existingToken.platform !== platform) {
        existingToken.platform = platform;
        await existingToken.save({ transaction });
        AppLogger.info(
          `Device token updated for user ID ${userId}: ${token}, platform updated to ${platform}.`,
          platform
        );
      } else {
        AppLogger.info(
          `Device token already exists for user ID ${userId}: ${token}.`,
          userId
        );
      }

      await transaction?.commit();
      return existingToken;
    }

    // Optional: Limit the number of device tokens per user (e.g., max 5 devices)
    const MAX_TOKENS_PER_USER = 5;
    const userDeviceTokensCount = await DeviceToken.count({
      where: { user_id: userId },
      transaction,
    });

    if (userDeviceTokensCount >= MAX_TOKENS_PER_USER) {
      // Optionally, remove the oldest token or reject the new one
      // Example: Remove the oldest token
      const oldestToken = await DeviceToken.findOne({
        where: { user_id: userId },
        order: [["createdAt", "ASC"]],
        transaction,
      });

      if (oldestToken) {
        await oldestToken.destroy({ transaction });
        AppLogger.info(
          `Oldest device token removed for user ID ${userId}:.`,
          oldestToken.token
        );
      }
    }

    // Create a new device token entry
    const newDeviceToken = await DeviceToken.create(
      {
        user_id: userId,
        token,
        platform,
      },
      { transaction }
    );

    AppLogger.info(
      `Device token added for user ID ${userId}: ${token}, platform: ${platform}.`,
      {}
    );
    await transaction?.commit();
    return newDeviceToken;
  } catch (error) {
    await transaction?.rollback();
    AppLogger.error("Error adding device token:", error);
    throw error;
  }
}

export class DeviceService {
  public async sendNotificationToUser(userId, notificationData) {
    try {
      // Validate input
      if (
        !userId ||
        !notificationData ||
        !notificationData.title ||
        !notificationData.body
      ) {
        throw new Error("Missing required fields for sending notification.");
      }

      // Retrieve all device tokens associated with the user
      const deviceTokens = await DeviceToken.findAll({
        where: { user_id: userId },
        attributes: ["token"],
      });

      const tokens = deviceTokens.map((dt) => dt.token);

      if (tokens.length === 0) {
        AppLogger.info(`No device tokens found for user ID ${userId}`, userId);
        return { message: `No device tokens found for user ID ${userId}` };
      }

      // Send batch notifications using the enhanced sendNotification function
      await sendNotification(tokens, notificationData);
      AppLogger.info(`Notifications sent to user ID ${userId}`, "hello");
      return { message: `Notifications sent to user ID ${userId}` };
    } catch (error) {
      AppLogger.error("Error sending notification to user:", {
        userId,
        notificationData,
        error,
      });
      throw new Error("Failed to send notification to user.");
    }
  }

  /**
   * Sends notifications to multiple users.
   *
   * @param {number[]} userIds - An array of user IDs to send notifications to.
   * @param {object} notificationData - The notification payload.
   * @param {string} notificationData.title - The title of the notification.
   * @param {string} notificationData.body - The body content of the notification.
   * @param {object} [notificationData.data] - Additional data to send with the notification.
   * @returns {Promise<object>} - An object containing the status message.
   * @throws {Error} - Throws an error if the notification fails to send.
   */
  public async sendNotificationToUsers(userIds, notificationData) {
    try {
      // Validate input
      if (
        !Array.isArray(userIds) ||
        userIds.length === 0 ||
        !notificationData ||
        !notificationData.title ||
        !notificationData.body
      ) {
        throw new Error(
          "Missing required fields for sending notifications to users."
        );
      }

      // Retrieve all device tokens for the specified users
      const deviceTokens = await DeviceToken.findAll({
        where: { user_id: userIds },
        attributes: ["token"],
      });

      const tokens = deviceTokens.map((dt) => dt.token);

      if (tokens.length === 0) {
        AppLogger.info(`No device tokens found for the provided user IDs.`, []);
        return { message: `No device tokens found for the provided user IDs.` };
      }

      // Send batch notifications using the enhanced sendNotification function
      await sendNotification(tokens, notificationData);
      AppLogger.info(`Notifications sent to ${userIds.length} users.`, []);
      return { message: `Notifications sent to ${userIds.length} users.` };
    } catch (error) {
      AppLogger.error("Error sending notifications to users:", {
        userIds,
        notificationData,
        error,
      });
      throw new Error("Failed to send notifications to users.");
    }
  }

  /**
   * Sends a notification to all users.
   *
   * @param {object} notificationData - The notification payload.
   * @param {string} notificationData.title - The title of the notification.
   * @param {string} notificationData.body - The body content of the notification.
   * @param {object} [notificationData.data] - Additional data to send with the notification.
   * @returns {Promise<object>} - An object containing the status message.
   * @throws {Error} - Throws an error if the notification fails to send.
   */
  public async sendNotificationToAll(notificationData) {
    try {
      // Validate input
      if (
        !notificationData ||
        !notificationData.title ||
        !notificationData.body
      ) {
        throw new Error(
          "Missing required fields for sending notification to all users."
        );
      }

      // Retrieve all device tokens in the database
      const deviceTokens = await DeviceToken.findAll({
        attributes: ["token"],
      });

      const tokens = deviceTokens.map((dt) => dt.token);

      if (tokens.length === 0) {
        AppLogger.info(`No device tokens found in the database.`, []);
        return { message: `No device tokens found in the database.` };
      }

      // Send batch notifications using the enhanced sendNotification function
      await sendNotification(tokens, notificationData);
      AppLogger.info(`Notifications sent to all users.`, []);
      return { message: `Notifications sent to all users.` };
    } catch (error) {
      AppLogger.error("Error sending notifications to all users:", {
        notificationData,
        error,
      });
      throw new Error("Failed to send notifications to all users.");
    }
  }
}

const deviceService = new DeviceService();
export default deviceService;
