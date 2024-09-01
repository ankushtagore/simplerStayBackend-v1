import { UserManagementService } from "../services/userManagementService";

const userManagementService = new UserManagementService();

export class UserManagementController {

    public async signIn(req, res) {
        try {
            const result = await userManagementService.signIn(req);
            return res.status(200).json(result);
        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    };


    public async signUp(req, res) {
        try {
            const resp = await userManagementService.signUp(req.body);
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


}

