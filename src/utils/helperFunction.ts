// utils/helperFunction.ts

import sgMail from "@sendgrid/mail";
import axios from "axios";
import { notificationJson } from "../config/notificationsConfig";
import { AppLogger } from "./app-logger";
import { DeviceToken } from "../models/deviceTokenModel"; // Adjust the path as necessary
import admin from "../config/firebase";
// import admin from "firebase-admin";

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY || "");

// Send Notification using Firebase Admin SDK
export const sendNotification = async (deviceTokens, notificationData) => {
  try {
    // Ensure deviceTokens is an array
    const tokensArray = Array.isArray(deviceTokens)
      ? deviceTokens
      : [deviceTokens];

    const message = {
      tokens: tokensArray,
      notification: {
        title: notificationData.title,
        body: notificationData.body,
        // image: process.env.NotificationIcon, // Optional: Add an image URL if needed
      },
      data: notificationData.data || {},
      // android: {
      //   priority: "high",
      // },
      apns: {
        payload: {
          aps: {
            sound: "default",
          },
        },
      },
    };

    const response = await admin
      .messaging()
      .sendEachForMulticast(message, true);
    console.log("response---------", response?.error);
    // AppLogger.info("Notification(s) sent successfully:", response);

    // Handle failed tokens
    if (response.failureCount > 0) {
      const failedTokens: string[] = [];
      response.responses.forEach((resp, idx) => {
        if (!resp.success) {
          failedTokens.push(tokensArray[idx]);
        }
      });

      if (failedTokens.length > 0) {
        // Remove failed tokens from the database
        await DeviceToken.destroy({
          where: { token: failedTokens },
        });
        AppLogger.info(
          `Removed ${failedTokens.length} invalid device token(s) from the database.`,
          {}
        );
      }
    }

    return response;
  } catch (error) {
    AppLogger.error("Error sending notification(s):", error);
    throw error;
  }
};

// Send Email using SendGrid
export const sendEmail = async (params) => {
  try {
    const msg: sgMail.MailDataRequired = {
      to: params.to,
      from: params.from || {
        email: process.env.SENDGRID_FROM_EMAIL || "",
        name: "Ankush Tagore from RentAra",
      },
      subject: params.subject,
      html: params.html,
      ...(params.attachments && { attachments: params.attachments }), // Add attachments if present
    };

    const emailRes = await sgMail.send(msg);
    AppLogger.info("Email sent successfully:", emailRes);
    return emailRes;
  } catch (error: any) {
    if (error.response) {
      AppLogger.error("SendGrid Error:", error.response.body.errors);
      throw new Error(error.response.body.errors[0].message);
    }
    AppLogger.error("Error sending email:", error);
    throw new Error(
      error.message || "An error occurred while sending the email."
    );
  }
};

// Generate Authentication Token
export const generateAuthToken = (user: { id: number }, time?: string) => {
  let options;
  if (time) {
    options = {
      expiresIn: time,
    };
  }

  return new Promise<string>((resolve, reject) => {
    const token = admin
      .auth()
      .createCustomToken(user.id.toString()) // Using Firebase custom tokens instead of JWT
      .then((customToken) => {
        resolve(customToken);
      })
      .catch((err) => {
        AppLogger.error("Error in generating auth token:", err);
        reject(err);
      });
  });
};

// Generate Forgot Password Token (Consider using Firebase's built-in password reset)
export const generateForgotPasswordToken = async (
  user: { id: number },
  time?: string
) => {
  // Firebase Admin SDK does not support generating password reset tokens directly.
  // Consider using Firebase Authentication's password reset email feature instead.
  // Alternatively, you can generate a custom token or use another method.
  // Here's a placeholder implementation:
  try {
    const customToken = await admin
      .auth()
      .createCustomToken(user.id.toString());
    return customToken;
  } catch (error) {
    AppLogger.error("Error in generating forgot password token:", error);
    throw error;
  }
};

// HTTP Request Handler using Axios
export const httpRequestHandler = async (
  url: string,
  method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
  data: any = null
) => {
  try {
    const response = await axios({
      method,
      url,
      data: method !== "GET" ? data : undefined,
    });
    return response.data;
  } catch (err: any) {
    AppLogger.error("HTTP Request Error:", err);
    throw new Error(
      err.response?.data?.message ||
        "An error occurred during the HTTP request."
    );
  }
};

// Send Mail Notification
export const sendMailNotification = async (params: any, attribute: any) => {
  try {
    let user: EmailParams = {
      to: params.map((data: any) => data.email),
      html: attribute.html,
      subject: attribute.subject,
      // Add other fields as necessary
    };
    await sendEmail(user);
  } catch (error) {
    AppLogger.error("Error in sendMailNotification:", error);
    throw error;
  }
};

// Send Push Notification
export const sendPushNotification = async (response: any) => {
  try {
    const message: NotificationData = {
      title: response.title,
      body: response.body,
      data: {
        ...response.data,
        title: response.title,
        body: response.body,
      },
    };
    await sendNotification(response.to, message);
  } catch (err) {
    AppLogger.error("Error sending push notification:", err);
    throw err;
  }
};

// Utility Function to Get Role
export function getRole(value: number): string {
  if (value === 2) {
    return "owner";
  } else if (value === 3) {
    return "tenant";
  } else {
    return "Invalid value"; // Optional: handle other cases
  }
}
