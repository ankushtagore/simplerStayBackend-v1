// src/utils/emailTemplates.js

import moment from "moment";

/**
 * Generates the HTML template for inviting an existing user.
 * @param {Object} inviteData - The primary invitation data.
 * @param {Object} inviteRecord - The invitation record containing additional details.
 * @returns {string} - The HTML content.
 */
const existingUserInviteTemplate = (
  inviteData,
  inviteRecord,
  propertyDetails
) => {
  // Helper function to format the check-in date
  const formatDate = (date) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return moment(date).format("DD/MM/YYYY");
  };

  // Assuming you have functions to fetch additional data based on IDs
  // For example, fetchUserById and fetchPropertyById
  // These functions should return promises, so you might need to handle async operations elsewhere
  // For the purpose of this template, we'll use placeholder values

  const propertyAddress = "1234 Elm Street, Springfield, IL"; // Replace with fetched data: await fetchPropertyById(inviteData.property_id).address
  const senderName = "John Doe"; // Replace with fetched data: await fetchUserById(inviteRecord.sender_id).name

  // Generate the confirmation link using the token
  const confirmationLink = `https://rentara.in/confirm?token=${inviteRecord.token}`;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>You're Invited to Join RentAra!</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        /* CSS Styles */
        body {
          font-family: Arial, sans-serif;
          background-color: #f4f4f4;
          margin: 0;
          padding: 0;
          color: #333333;
        }
        .container {
          width: 100%;
          max-width: 600px;
          margin: 40px auto;
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          background-color: #004b8d;
          padding: 20px 0;
          border-radius: 8px 8px 0 0;
        }
        .header img {
          max-width: 150px;
          height: auto;
        }
        .content {
          padding: 20px;
        }
        .content h1 {
          color: #004b8d;
          margin-bottom: 10px;
        }
        .content p {
          line-height: 1.6;
        }
        .property-details, .benefits, .next-steps {
          margin-top: 20px;
        }
        .property-details h2,
        .benefits h2,
        .next-steps h2 {
          color: #004b8d;
          margin-bottom: 10px;
        }
        .benefits ul {
          list-style-type: disc;
          padding-left: 20px;
        }
        .next-steps ol {
          list-style-type: decimal;
          padding-left: 20px;
        }
        .cta-button {
          display: block;
          width: fit-content;
          margin: 30px auto 20px auto;
          padding: 12px 24px;
          font-size: 16px;
          color: #ffffff;
          background-color: #87CEEB;
          text-decoration: none;
          border-radius: 5px;
          text-align: center;
        }
        .footer {
          text-align: center;
          font-size: 12px;
          color: #888888;
          margin-top: 20px;
          padding-top: 10px;
          border-top: 1px solid #e0e0e0;
        }
        .footer a {
          color: #888888;
          text-decoration: none;
          margin: 0 5px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <!-- Header -->
        <div class="header">
          <img src="https://rentaraphotos.s3.ap-south-1.amazonaws.com/rentaralogo_circular_512x512-modified+(2).png" alt="RentAra Logo">
        </div>
        <!-- Main Content -->
        <div class="content">
          <h1>Hello,</h1>
          <p>
            We're excited to have you join RentAra for the property located at <strong>${propertyAddress}</strong>. This platform is designed to make your rental experience seamless and enjoyable.
          </p>
          <!-- Property Details -->
          <div class="property-details">
            <h2>Property Details:</h2>
            <p><strong>Address:</strong> ${propertyDetails?.address_line_1}</p>
                        <p><strong>City :</strong> ${propertyDetails?.city}</p>

            <p><strong>Check-In Date:</strong> ${formatDate(
              inviteData?.check_in_date
            )}</p>
            <p><strong>Role:</strong> ${
              inviteData.role.charAt(0).toUpperCase() + inviteData.role.slice(1)
            }</p>
          </div>
          <!-- Benefits Section -->
          <div class="benefits">
            <h2>Why Choose RentAra?</h2>
            <ul>
              <li>Easy Communication: Stay in touch with your landlord effortlessly.</li>
              <li>Secure Payments: Pay your rent online with confidence.</li>
              <li>Maintenance Requests: Report and track maintenance issues with ease.</li>
              <li>24/7 Support: Our support team is always here to help you.</li>
            </ul>
          </div>
          <!-- Next Steps -->
          <div class="next-steps">
            <h2>What to Do Next:</h2>
            <ol>
              <li>Click the "Accept Invitation" button below to confirm your tenancy.</li>
              <li>Set up your RentAra profile to manage your rental details.</li>
              <li>Explore the dashboard to access all your rental information.</li>
            </ol>
          </div>
          <!-- Call to Action -->
          <a href="${confirmationLink}" class="cta-button">Accept Invitation</a>
          <!-- Additional Information -->
          <p>
            If you have any questions or need assistance, feel free to reach out to us at <a href="mailto:support@rentara.in">support@rentara.in</a> or call us at +918171556685.
          </p>
          <p>
            Welcome to your new home!
          </p>
          <p>
            Best Regards,<br>
            ${senderName || "RentAra Team"}
          </p>
        </div>
        <!-- Footer -->
        <div class="footer">
          <p>
            <a href="https://rentara.in/unsubscribe" target="_blank">Unsubscribe</a> |
            <a href="https://rentara.in/unsubscribe/preferences" target="_blank">Unsubscribe Preferences</a>
          </p>
          <p>
            RentAra Inc., Shri ram building, Marine lines, Mumbai-400002
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};

/**
 * Generates the HTML template for inviting a new user (to create an account).
 * @param {Object} inviteData - The primary invitation data.
 * @param {Object} inviteRecord - The invitation record containing additional details.
 * @returns {string} - The HTML content.
 */
const newUserInviteTemplate = (inviteData, inviteRecord, propertyDetails) => {
  // Similar structure as existingUserInviteTemplate
  const inviteeName = ""; // Replace with fetched data
  const propertyAddress = "1234 Elm Street, Springfield, IL"; // Replace with fetched data
  const senderName = "John Doe"; // Replace with fetched data
  const confirmationLink = `https://rentara.in/confirm?token=${inviteRecord.token}`;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Join RentAra Today!</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        /* CSS Styles */
        body {
          font-family: Arial, sans-serif;
          background-color: #f4f4f4;
          margin: 0;
          padding: 0;
          color: #333333;
        }
        .container {
          width: 100%;
          max-width: 600px;
          margin: 40px auto;
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          background-color: #004b8d;
          padding: 20px 0;
          border-radius: 8px 8px 0 0;
        }
        .header img {
          max-width: 150px;
          height: auto;
        }
        .content {
          padding: 20px;
        }
        .content h1 {
          color: #004b8d;
          margin-bottom: 10px;
        }
        .content p {
          line-height: 1.6;
        }
        .benefits, .next-steps {
          margin-top: 20px;
        }
        .benefits h2,
        .next-steps h2 {
          color: #004b8d;
          margin-bottom: 10px;
        }
        .benefits ul {
          list-style-type: disc;
          padding-left: 20px;
        }
        .next-steps ol {
          list-style-type: decimal;
          padding-left: 20px;
        }
        .cta-button {
          display: block;
          width: fit-content;
          margin: 30px auto 20px auto;
          padding: 12px 24px;
          font-size: 16px;
          color: #ffffff;
          background-color: #87CEEB;
          text-decoration: none;
          border-radius: 5px;
          text-align: center;
        }
        .footer {
          text-align: center;
          font-size: 12px;
          color: #888888;
          margin-top: 20px;
          padding-top: 10px;
          border-top: 1px solid #e0e0e0;
        }
        .footer a {
          color: #888888;
          text-decoration: none;
          margin: 0 5px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <!-- Header -->
        <div class="header">
          <img src="https://rentaraphotos.s3.ap-south-1.amazonaws.com/rentaralogo_circular_512x512-modified+(2).png" alt="RentAra Logo">
        </div>
        <!-- Main Content -->
        <div class="content">
          <h1>Hello ${inviteeName},</h1>
          <p>
            ${
              inviteData?.sender_name
            } invited you to join RentAra as a Tenant! RentAra is a platform designed to make your life effortless and efficient when living on rent.
          </p>
              <p>
            We're excited to have you join RentAra App for the property located at <strong>${
              propertyDetails?.address_line_1
            }</strong>. This platform is designed to make your rental experience seamless and enjoyable.
          </p>
          <!-- Property Details -->
          <div class="property-details">
            <h2>Property Details:</h2>
            <p><strong>Address:</strong> ${propertyDetails?.address_line_1}</p>
                        <p><strong>City :</strong> ${propertyDetails?.city}</p>

            <p><strong>Check-In Date:</strong> ${moment(
              inviteData?.check_in_date
            ).format("DD/MM/YYYY")}</p>
            <p><strong>Role:</strong> ${
              inviteData.role.charAt(0).toUpperCase() + inviteData.role.slice(1)
            }</p>
          </div>
          <!-- Benefits Section -->
          <div class="benefits">
            <h2>Why Choose RentAra?</h2>
            <ul>
              <li>Streamlined Communication: Easily communicate with your Landlord.</li>
              <li>Secure Payments: Manage and track rent payments with ease.</li>
              <li>Maintenance Management: send maintenance requests to owner efficiently.</li>
            </ul>
          </div>
          <!-- Next Steps -->
          <div class="next-steps">
            <h2>What to Do Next:</h2>
            <ol>
              <li>Click the "Create Account" button below to set up your RentAra account.</li>
              <li>Provide your property details to get started.</li>
              <li>Begin managing your rental properties effortlessly.</li>
            </ol>
          </div>
          <!-- Call to Action -->
          <a href="${confirmationLink}" class="cta-button">Create Account</a>
          <!-- Additional Information -->
          <p>
            If you have any questions or need assistance, feel free to reach out to us at <a href="mailto:support@rentara.in">support@rentara.in</a> or call us at +918171556685.
          </p>
          <p>
            We're excited to have you on board!
          </p>
          <p>
            Best Regards,<br>
            ${inviteData?.sender_name || "RentAra Team"}
          </p>
        </div>
        <!-- Footer -->
        <div class="footer">
          <p>
            <a href="https://rentara.in/unsubscribe" target="_blank">Unsubscribe</a> |
            <a href="https://rentara.in/unsubscribe/preferences" target="_blank">Unsubscribe Preferences</a>
          </p>
          <p>
            RentAra Inc., Shri ram building, Marine lines, Mumbai-400002
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};

const otpEmailTemplate = (userName: string, otp: string) => `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <title>Password Reset OTP</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        margin: 0;
        padding: 0;
        color: #333333;
      }
      .container {
        width: 100%;
        max-width: 600px;
        margin: 40px auto;
        background-color: #ffffff;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }
      .header {
        text-align: center;
        background-color: #004b8d;
        padding: 20px 0;
        border-radius: 8px 8px 0 0;
      }
      .header img {
        max-width: 150px;
        height: auto;
      }
      .content {
        padding: 20px;
      }
      .content h1 {
        color: #004b8d;
        margin-bottom: 10px;
      }
      .content p {
        line-height: 1.6;
      }
      .footer {
        text-align: center;
        font-size: 12px;
        color: #888888;
        margin-top: 20px;
        padding-top: 10px;
        border-top: 1px solid #e0e0e0;
      }
      .footer a {
        color: #888888;
        text-decoration: none;
        margin: 0 5px;
      }
       .cta-button {
        display: inline-block;
        padding: 12px 24px;
        font-size: 16px;
        color: #ffffff;
        background-color: #87CEEB;
        text-decoration: none;
        border-radius: 5px;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <img src="https://rentaraphotos.s3.ap-south-1.amazonaws.com/rentaralogo_circular_512x512-modified+(2).png" alt="RentAra Logo">
      </div>
      <div class="content">
        <h1>Password Reset OTP</h1>
        <p>Hello ${userName},</p>
        <p>You requested to reset your password for RentAra.</p>
        <p>Your One-Time Password (OTP) is:</p>
        <h2>${otp}</h2>
        <p>This OTP will expire in 1 day.</p>
        <p>If you did not request a password reset, please ignore this email.</p>
        <p>Best Regards,<br>RentAra Team</p>
      </div>
      <div class="footer">
        <p>
          <a href="https://rentara.in/unsubscribe" target="_blank">Unsubscribe</a> |
          <a href="https://rentara.in/unsubscribe/preferences" target="_blank">Unsubscribe Preferences</a>
        </p>
        <p>
          RentAra Inc., Shri ram building, Marine lines, Mumbai
        </p>
      </div>
    </div>
  </body>
  </html>
`;

// Export both templates
export { existingUserInviteTemplate, newUserInviteTemplate, otpEmailTemplate };
