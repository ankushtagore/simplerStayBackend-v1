// services/inviteService.js
import { Tenant } from "../models/tenantModel";
import { Owner } from "../models/ownerModel";
import { sendEmail } from "../utils/helperFunction";
import { v4 as uuidv4 } from "uuid";
import { Invites } from "../models/invitesModel";
import { User } from "../models/user";
import { Property } from "../models/propertyModel";
import { TermsAndConditions } from "../models/termAndConditions";

export class InviteService {
  public async sendInvite(userId: number, inviteData: any) {
    try {
      const token = uuidv4();
      const invite = await Invites.create({
        receiver_id: inviteData.receiver_id || null,
        receiver_email: inviteData.receiver_email || null,
        phone_number: inviteData.phone_number || null,
        property_id: inviteData.property_id,
        check_in_date: inviteData.check_in_date,
        role: inviteData.role,
        sender_name: inviteData.sender_name,
        sender_phone_number: inviteData.sender_phone_number,
        sender_id: userId,
        status: "pending",
        token: token,
      });

      if (inviteData.receiver_email) {
        const emailParams = {
          to: inviteData.receiver_email,
          subject: "You have been invited to RentAra",
          html: `
            <p>Hello ${inviteData.invitee_name || ""},</p>
            <p>You have been invited to RentAra for the property with ID: ${
              inviteData.property_id
            }.</p>
            <p>Please click on the following link to accept the invite: <a href="http://example.com/confirm-invite/${token}">Accept Invite</a></p>
            <p>Thank you,</p>
          `,
        };

        await sendEmail(emailParams);
      }

      return { message: "Invite sent successfully!" };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async acceptInvite(token: string, userId: number) {
    try {
      const invite = await Invites.findOne({
        where: { token, status: "pending" },
      });
      if (!invite) {
        throw new Error("Invalid or expired invite");
      }

      let entity;

      if (invite.role === "tenant") {
        entity = await Tenant.create({
          user_id: userId,
          tenant_name: invite.invitee_name, // Assuming `invitee_name` needs to be a part of the Tenant entity
          phone_number: invite.phone_number,
          property_id: invite.property_id,
          move_in_date: invite.check_in_date,
          status: "active",
        });
      } else if (invite.role === "owner") {
        entity = await Owner.create({
          user_id: userId,
          property_id: invite.property_id,
          status: "active",
        });
      }

      invite.status = "accepted";
      await invite.save();

      return { message: "Invite accepted successfully!", entity };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async getInvites(userId: number) {
    try {
      // Fetch the invites along with property data using a JOIN
      const invites = await Invites.findAll({
        where: { receiver_id: userId, status: "pending" },
        include: [
          {
            model: Property, // Ensure you've defined the relationship between Invites and Property
            as: "property",
            attributes: [
              "id",
              "property_type",
              "address_line_1",
              "city",
              "state",
              "pincode",
              "monthly_rent",
              "bedrooms",
              "furnished",
              "images",
              "user_id",
            ],
          },
        ],
      });

      const terms = await TermsAndConditions.findOne({
        where: { owner_user_id: invites?.[0]?.sender_id },
      });
      if (invites.length === 0) {
        // return { message: "No pending invites", invites: [] };
        throw new Error("No pending invites");
      }

      // Return the invites along with the associated property data
      return { message: "Invites found", invites, terms: terms };
    } catch (error) {
      // Handle any unexpected errors
      return { message: "An error occurred", error: error.message };
    }
  }
}

const inviteService = new InviteService();
export default inviteService;
