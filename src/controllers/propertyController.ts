import { PropertyService } from "../services/propertyService";

const propertyService = new PropertyService();

export class PropertyController {

  public async createProperty(req, res) {
    try {
      console.log("req------------", req)
      const userId = req.user.us
      req.body.owner_id = req.user.user_id
      const propertyData = req.body;

      const property = await propertyService.createProperty(propertyData);
      res.status(201).json(property);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getProperty(req, res) {
    try {
      const propertyId = parseInt(req.params.id);
      const property = await propertyService.getProperty(propertyId);
      res.json(property);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getAllProperties(req, res) {
    try {
      const properties = await propertyService.getAllProperties();
      res.json(properties);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async updateProperty(req, res) {
    try {
      const propertyId = parseInt(req.params.id);
      const propertyData = req.body;
      const property = await propertyService.updateProperty(propertyId, propertyData);
      res.json(property);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async deleteProperty(req, res) {
    try {
      const propertyId = parseInt(req.params.id);
      await propertyService.deleteProperty(propertyId);
      res.json({ message: 'Property deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async getOwnerBySenderId(req, res) {
    try {
      const { propertyId, ownerId, tenantId } = req.query
      const properties = await propertyService.getOwnerBySenderId(propertyId, ownerId, tenantId);
      res.json(properties);
    } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: error.message });
    }
  }
  public async getPropertiesByOwner(req, res) {
    try {
      const userId = req.user.user_id
      const properties = await propertyService.getPropertiesByOwner(userId);
      res.json(properties);
    } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: error.message });
    }
  }
}
