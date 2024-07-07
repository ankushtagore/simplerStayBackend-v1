import { OwnerService } from "../services/ownerServices";

const ownerService = new OwnerService();

export class OwnerController {

public async signIn (req, res) {
  try {
    const { email, password } = req.body;

    const result = await ownerService.signIn (req.body);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};


  public async addOwnerDetails(req, res) {
    try {
      const ownerData = req.body;
      console.log('request----------', req.user.user_id)
      ownerData.user_id = req.user.user_id
      const owner = await ownerService.addOrUpdateOwnerDetails(ownerData);
      res.status(201).json(owner);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getOwner(req, res) {
    try {
      const ownerId = req.user.user_id;
      const owner = await ownerService.getOwner(ownerId);
      res.json(owner);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getAllOwners(req, res) {
    try {
      const owners = await ownerService.getAllOwners();
      res.json(owners);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

    public async getOwnerBySenderId(req, res) {
    try {
      const { propertyId, ownerId } = req.query
      const owners = await ownerService.getOwnerBySenderId(propertyId, ownerId);
      res.json(owners);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async updateOwner(req, res) {
    try {
      const ownerId = req.params.id;
      const ownerData = req.body;
      const owner = await ownerService.updateOwner(ownerId, ownerData);
      res.json(owner);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async deleteOwner(req, res) {
    try {
      const ownerId = req.params.id;
      await ownerService.deleteOwner(ownerId);
      res.json({ message: 'Owner deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
