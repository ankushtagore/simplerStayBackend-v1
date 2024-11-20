import { addDeviceToken } from "../services/deviceTokenService";
import { UserManagementService } from "../services/userManagementService";

const userManagementService = new UserManagementService();

export class UserManagementController {
  public async addDevice(req, res) {
    try {
      req.body.userId = req.user.user_id;
      const result = await addDeviceToken(req.body);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  public async signIn(req, res) {
    try {
      const result = await userManagementService.signIn(req);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  public async signUp(req, res) {
    try {
      const resp = await userManagementService.signUp(req.body);
      res.status(201).json(resp);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async deleteMyAccount(req, res) {
    try {
      const payload = req.body;
      if (req?.user?.user_id) {
        req.body.userId = req?.user?.user_id;
      }
      const resp = await userManagementService.deleteMyAccount(payload);
      res.status(201).json(resp);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async addTenantByOwner(req, res) {
    try {
      const resp = await userManagementService.addTenantByOwner(req);
      res.status(201).json(resp);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async findUser(req, res) {
    try {
      const resp = await userManagementService.findUser(req.body);
      res.status(201).json(resp);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async changePassword(req, res) {
    try {
      const userId = req.user.user_id;
      const resp = await userManagementService.changePassword(userId, req.body);
      res.status(200).json(resp);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  public async forgotPassword(req, res) {
    try {
      req.body.email = req.body.email.trim();
      const resp = await userManagementService.forgotPassword(req.body.email);
      res.status(200).json(resp);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  public async resetPassword(req, res) {
    try {
      let { otp, email, newPassword } = req.body;

      email = email.trim();
      const resp = await userManagementService.resetPassword(
        email,
        otp,
        newPassword
      );
      res.status(200).json(resp);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  public async registerUser(req, res) {
    try {
      const { name, email, phone_number, city } = req.body;

      // Input Validation
      if (!name || !email || !phone_number || !city) {
        return res.status(400).json({ message: "All fields are required." });
      }

      // Register User
      const user = await userManagementService.registerUser(
        name,
        email,
        phone_number,
        city
      );

      return res.status(201).json({
        message: "Registration successful.",
      });
    } catch (error) {
      console.error("Registration Error:", error.message);
      if (error.message === "Email is already registered.") {
        return res.status(400).json({ message: error.message });
      }
      return res.status(500).json({ message: "Internal Server Error." });
    }
  }
}
