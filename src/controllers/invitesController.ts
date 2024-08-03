// controllers/inviteController.js
import invitesService from "../services/invitesService";

export class InviteController {
  public async sendInvite(req, res) {
    try {
      const result = await invitesService.sendInvite(req.body);

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  public async acceptInvite(req, res) {
    try {
      const { token } = req.params;
      const result = await invitesService.acceptInvite(token, req.body.user_id);
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  public async getInvite(req, res) {
    try {
      const userId = req.user.user_id;
                          console.log('req.user.user_id', userId)
      const inviteDetails = await invitesService.getInvites(userId);
    //   if (!inviteDetails || inviteDetails.length === 0) {
    //     return res.status(404).json({ message: "Account details not found" });
    //   }
      res.status(200).json(inviteDetails);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

const inviteController = new InviteController();
export default inviteController;
