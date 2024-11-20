// utils/firebase.ts

import admin from "firebase-admin";
import { AppLogger } from "../utils/app-logger";
import { notificationJson } from "./notificationsConfig";

// Initialize Firebase Admin SDK
try {
  console.log("notificationJson", process.env.FIREBASE_SERVICE_ACCOUNT);
  admin.initializeApp({
    credential: admin.credential.cert(notificationJson),
    // Optionally, you can specify the databaseURL if you're using Firebase Realtime Database
    // databaseURL: "https://your-database-name.firebaseio.com",
  });
  //   AppLogger.info("Firebase Admin initialized successfully.", {});
} catch (error) {
  //   AppLogger.error("Error initializing Firebase Admin:", error);
  throw error;
}

export default admin;
