// config/config.js
const path = require("path");
require("dotenv").config();

export const notificationJson = {
  type: "service_account",
  project_id: "rentara1",
  private_key_id: "456905ef6c7cfc4267a89ac5cb3c4fcca44da47f",
  private_key:
    "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCribSYlMuGdoeE\n80RYureSdo2c937PuZMA1+1D1AkSbJZlcn1TQT8zpjbX+/s8USUTJKSaHmyO0tQG\nxDGOlGA2pnMTIblCVUUEXBvbVJyvhQ5fz+Eb24RwtquZDLS6sSnRIyOOb1dqro3W\nlcsQjxx5mODFcw4cPfECSzqwORVvr2GWVaVe5yTTZ6JrOHUKnxqTMd/y2uwsfDDz\nPTFWnhkXcOuU35tbvEhAmJQ2hYPLEFiYHlpyVAip39HSkSEHxc5zs+hStAJNr8KQ\nJ+A2DmRyydNiMgM0GDw7OQKqv/SEXwI+4qc0RUI83hlSWbAFHHUdiUSfJylZkQoR\nuGpJElvjAgMBAAECggEACPV4jjc1f2eFgbFJa70zAH4tBagp/bHF1nwVFWzeeLYU\nIZ2Ho6v/6PPeTYx2b4zyO9MSdWndOJU5Pp/LiMtKma3NFFlcC4fqsDc/BFlGJoKX\n/BgL8u4n29G40LptFR0Jv7VBdxIkBZJp1QADDzqyNGECbM/Pbut0ZWWhb/n+rRz+\n8OrVsDdKTJXbK2bsiOxmCY7IvcHHZMW/SbCue1AC8tqZSQCQUarqoYDQqlvegEsW\nUe5ymJXpjIvmGSq93XT5zTMfaRUk+F6bHiKD0u2XJFWrV2t6sLqJw2kf5bjFNyET\nzQpk2C4j0rP/OHHyorgBsLWUdrG1FMII1v/CQlM8lQKBgQDsr2uyLxKOZdeP8hkg\ntdzwe10FWGswho0jRfhvIbn3w9uKlD5ZaKF0WXiz5SEuLI28eZUVCOfSY5Xjly0L\n8HnJni+BFxXVDjQEmyuXYgyGgsp49XzT3gO8rlWaQ/2YawczEzyD+TRik9nezjnp\nS2GhD2EVNC4r6F82w1ZLAisPLQKBgQC5iUuYRxOa1YNlpnS10EtoLga36Y4dRpgq\nkqvbwm6MAzhpYeSxAU2cdIu93j7mgJCoNoT1MwVcmolDlO9yIm/c3DNnrqwDy7AH\nTjFaZecNxeywneRjEnCFUuvpQnjdS5De6pCJUqM0qHVWT7P+YrrNl0e6w2GLv7fw\nER7b1Y+BTwKBgBHHf6SL6q3tsoqqmf6eCrG54pvzL2IeyV1b9TSL6QdWnBhF2IUo\n2e/+hJWm4Z4xVJhS3cMNvzRLrMfC5GxgLRXbHyBoVoiBn6C080pU4DH+gy0g67aS\nl99FjUKgVt1rNMg+aq5TOv8oshYNkcYXlobdu+I24D0GIJjhhYru58MlAoGBALCP\n3neglCCRtcRjXsey3D/dJRmZ0ls71g0VnSS55/eoDOQEe9yST+hm5KEgQZ2blY3u\nrCKnlh+lFKFSt3dXHDsC9oxhpmLKUM7y83aCaRorU25UI4bAgoHuAoDteBWoFsp8\nUGXOVXAEK/2iRbj8/aYuo90wl8ClBwcXU9WCa1lzAoGARHwNZiInGabcOAOcsJ/l\nbbSlbZqnSfqSawvDCAjwhqp5MG4sU6QAQOdl6cqXvU60aUeOvVHrN0YDC0b6tlCe\nn8abcuKgg+r9Kkgv08fSScYn6q9xUVABuF9k6uZTw0Tid1eF66XP4DcaDFyJfZOs\niD5Wb9uL9SvAU84ff1bGQpY=\n-----END PRIVATE KEY-----\n",
  client_email: "firebase-adminsdk-2yobb@rentara1.iam.gserviceaccount.com",
  client_id: "103719685868967101936",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url:
    "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-2yobb%40rentara1.iam.gserviceaccount.com",
  universe_domain: "googleapis.com",
};

// {
//   sendGridApiKey: process.env.SENDGRID_API_KEY,
//   sendGridFromEmail: process.env.SENDGRID_FROM_EMAIL,
//   jwtSecretKey: process.env.SECRET_KEY,
//   forgotPasswordSecretKey: process.env.FORGOT_PASSWORD_SECRET_KEY,
//   firebaseServiceAccountPath: path.resolve(
//     __dirname,
//     "..",
//     process.env.FIREBASE_SERVICE_ACCOUNT
//   ),
//   notificationIcon: process.env.NotificationIcon,
// };
