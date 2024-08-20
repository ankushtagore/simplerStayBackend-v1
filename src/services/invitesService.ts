// services/inviteService.js
import { Tenant } from "../models/tenantModel";
import { Owner } from "../models/ownerModel";
import { sendEmail } from "../utils/helperFunction";
import { v4 as uuidv4 } from "uuid";
import { Invites } from "../models/invitesModel";
import { User } from "../models/user";

export class InviteService {
  public async sendInvite(userId: number, inviteData: any) {
    try {
      const token = uuidv4();
      const invite = await Invites.create({
        receiver_id: inviteData.receiver_id || null,
        receiver_email: inviteData.receiver_email || null,
        phone_number: inviteData.phone_number || null,
        property_id: inviteData.property_id,
        check_in_date:inviteData.check_in_date,
        role: inviteData.role,
        sender_name: inviteData.sender_name,
        sender_phone_number: inviteData.sender_phone_number,
        sender_id: userId,
        status: 'pending',
        token: token,
      });

      if (inviteData.receiver_email) {
        const emailParams = {
          to: inviteData.receiver_email,
          subject: 'You have been invited to RentAra',
          html: `
            <p>Hello ${inviteData.invitee_name || ''},</p>
            <p>You have been invited to RentAra for the property with ID: ${inviteData.property_id}.</p>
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
      const invite = await Invites.findOne({ where: { token, status: 'pending' } });
      if (!invite) {
        throw new Error('Invalid or expired invite');
      }

      let entity;

      if (invite.role === 'tenant') {
        entity = await Tenant.create({
          user_id: userId,
          tenant_name: invite.invitee_name,  // Assuming `invitee_name` needs to be a part of the Tenant entity
          phone_number: invite.phone_number,
          property_id: invite.property_id,
          status: 'active',
        });
      } else if (invite.role === 'owner') {
        entity = await Owner.create({
          user_id: userId,
          property_id: invite.property_id,
          status: 'active',
        });
      }

      invite.status = 'accepted';
      await invite.save();

      return { message: "Invite accepted successfully!", entity };
    } catch (error) {
      throw new Error(error.message);
    }
  }

 public async getInvites(userId: number) {
    try {
      // Check if the user exists
    //   const user = await User.findByPk(userId);
    //   if (!user) {
    //     return { message: 'User does not exist', invites: [] };
    //   }

      // Fetch the invites
      const invites = await Invites.findAll({
        where: { receiver_id: userId, status: 'pending' },
      });

      if (invites.length === 0) {
        return { message: 'No pending invites', invites: [] };
      }

      // Return the invites if found
      return { message: 'Invites found', invites };
    } catch (error) {
      // Handle any unexpected errors
      return { message: 'An error occurred', error: error.message };
    }
  }
}

const inviteService = new InviteService();
export default inviteService;
