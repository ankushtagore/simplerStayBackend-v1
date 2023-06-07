import { Property } from "../models/propertyModel";

export class PropertyService {
  public async createProperty(propertyData) {
    try {
      const property = await Property.create(propertyData);
      return property;
    } catch (error) {
      throw new Error(error);
    }
  }

  public async getProperty(propertyId) {
    try {
      const property = await Property.findByPk(propertyId);
      if (!property) {
        throw new Error('Property not found');
      }
        return property;
    } catch (error) {
      throw new Error('Failed to fetch property');
    }
  }

  public async getAllProperties() {
    try {
      const properties = await Property.findAll();
      return properties;
    } catch (error) {
      throw new Error('Failed to fetch properties');
    }
  }

  public async updateProperty(propertyId, propertyData) {
    try {
      const property = await Property.findByPk(propertyId);
      if (!property) {
        throw new Error('Property not found');
      }
      await property.update(propertyData);
      return property;
    } catch (error) {
      throw new Error('Failed to update property');
    }
  }

  public async deleteProperty(propertyId) {
    try {
      const property = await Property.findByPk(propertyId);
      if (!property) {
        throw new Error('Property not found');
      }
      await property.destroy();
      return { message: 'Property deleted successfully' };
    } catch (error) {
      throw new Error('Failed to delete property');
    }
  }

public async  findPropertiesByOwnerId(ownerId) {
  try {
    const properties = await Property.findAll({
      where: {
        owner_id: ownerId,
      },
    });

    return properties;
  } catch (error) {
    console.error('Error finding properties:', error);
    throw error;
  }
}

}
