const jwt = require("jsonwebtoken");
const sgMail = require("@sendgrid/mail");
const axios = require("axios");
import { AppLogger } from "./app-logger";

sgMail.setApiKey(process.env.SENDGRID_API_KEY); // Check if API key matches environment variable

export const sendEmail = async (params) => {
  try {
    console.log("Email params:", params); // Debugging

    // Initialize `msg` with default properties
    const msg = {
      to: params?.to,
      from: {
        email: params?.from || process.env.SENDGRID_FROM_EMAIL,
        name: params?.rentaraAS || "Ankush Tagore from RentAra",
      },
      subject: params.subject,
      html: params.html,
      ...(params.attachments && { attachments: params.attachments }), // Add attachments if present
    };

    const emailRes = await sgMail.send(msg);
    console.log("Email sent successfully:", emailRes); // Optional logging
    return emailRes;
  } catch (error) {
    if (error.response) {
      console.error("SendGrid Error:", error.response.body.errors);
      throw new Error(error.response.body.errors[0].message);
    }
    throw new Error(
      error.message || "An error occurred while sending the email."
    );
  }
};

export const generateAuthToken = (user, time) => {
  let obj;
  if (time)
    obj = {
      expiresIn: time,
    };
  return new Promise((resolve, reject) => {
    let token = jwt
      .sign(
        {
          id: user.id,
          // moduleWisePermissions:user.moduleWisePermissions
        },
        process.env.SECRET_KEY,
        obj
      )
      .toString();
    resolve(token);
  }).catch((err) => {
    AppLogger.error("error in generating token", err);
  });
};

export const generateForgotPasswordToken = (user, time) => {
  let obj;
  if (time)
    obj = {
      expiresIn: time,
    };
  return new Promise((resolve, reject) => {
    let token = jwt
      .sign(
        {
          id: user.id,
        },
        process.env.FORGOT_PASSWORD_SECRET_KEY,
        obj
      )
      .toString();
    resolve(token);
  }).catch((err) => {
    AppLogger.error("error in generating token", err);
  });
};

export const httpRequestHandler = async (
  url: string,
  method: string = "GET",
  data: any = null
) => {
  return new Promise((resolve, reject) => {
    let request: any = {
      method,
      url,
    };
    if (method != "GET") {
      request = {
        ...request,
        data,
      };
    }
    axios(request)
      .then((response) => {
        resolve(response.data);
      })
      .catch((err) => {
        reject(err.response.data.message);
      });
  });
};

export const sendMailNotification = async (params, attribute) => {
  try {
    const user = <any>{};
    user.to = params.map((data) => {
      return data.email;
    });
    user.html = attribute.html;
    user.text = attribute.text;
    user.subject = attribute.subject;
    user.name = attribute.name;
    await sendEmail(user);
  } catch (error) {
    throw new Error(error);
  }
};

/**function for push notification */
export const sendPushNotification = async (response) => {
  try {
    let message = <any>{};
    message.notification = {
      title: response.title,
      body: response.body,
      image: process.env.NotificationIcon,
      data: {
        ...response.data,
        title: response.title,
        body: response.body,
      },
      content_available: true,
      priority: "high",
      sound: "default",
    };
    message.data = {
      ...response.data,
      title: response.title,
      body: response.body,
      // image: process.env.NotificationIcon,
    };
    message.registration_ids = response.to;
  } catch (err) {
    return err;
  }
};

export function getRole(value: number) {
  if (value === 2) {
    return "owner";
  } else if (value === 3) {
    return "tenant";
  } else {
    return "Invalid value"; // Optional: handle other cases
  }
}
