import { Property } from "../models/propertyModel";
import { Tenant } from "../models/tenantModel";

export class PropertyService {
  public async createProperty(userId: number, propertyData: any) {
    try {
      propertyData.user_id = userId;
      const property = await Property.create(propertyData);
      return property;
    } catch (error) {
      throw new Error(error);
    }
  }

  public async getProperty(propertyId: any, userId: number) {
    try {
      const property = await Property.findByPk(propertyId);
      if (!property) {
        throw new Error("Property not found");
      }
      // if (property.user_id !== userId) {
      //     throw new Error("You don't have the access");
      // }
      return property;
    } catch (error) {
      throw new Error("Failed to fetch property");
    }
  }

  public async getAllProperties() {
    try {
      const property = await Property.findAll();
      return property;
    } catch (error) {
      throw new Error("Failed to fetch properties");
    }
  }

  public async updateProperty(propertyId: any, propertyData: any) {
    try {
      const property = await Property.findByPk(propertyId);
      if (!property) {
        throw new Error("Property not found");
      }
      await property.update(propertyData);
      return property;
    } catch (error) {
      throw new Error("Failed to update property");
    }
  }

  // public async deleteProperty(propertyId) {
  //   try {
  //     const property = await Property.findByPk(propertyId);
  //     if (!property) {
  //       throw new Error("Property not found");
  //     }
  //     await property.destroy();
  //     return { message: "Property deleted successfully" };
  //   } catch (error) {
  //     throw new Error("Failed to delete property");
  //   }
  // }

  public async getOwnerBySenderId(
    propertyId: number,
    ownerId: number,
    tenantId: number
  ) {
    try {
      const whereCondition = {};
      const parameters = [
        { key: "property_id", value: propertyId },
        { key: "user_id", value: ownerId }, // this is userid of owner
        { key: "tenant_id", value: tenantId },
      ];

      parameters.forEach((param) => {
        if (param.value) {
          whereCondition[param.key] = param.value;
        }
      });

      const property = await Property.findAll({
        where: whereCondition,
      });

      if (!property || property.length === 0) {
        return [];
      }

      return property;
    } catch (error) {
      throw new Error("Failed to fetch properties");
    }
  }

  public async getPropertiesByOwner(userId: number) {
    try {
      const whereCondition = { user_id: userId };

      const property = await Property.findAll({
        where: whereCondition,
      });

      if (!property || property.length === 0) {
        throw new Error("property not found");
      }

      return property;
    } catch (error) {
      throw new Error("Failed to fetch properties");
    }
  }

  public async deactivateProperty(propertyId: any) {
    try {
      // Fetch tenants associated with the property
      const tenantOnProperty = await Tenant.findAll({
        where: {
          property_id: propertyId,
        },
      });

      // Check if there are any tenants associated with the property
      if (tenantOnProperty.length > 0) {
        throw new Error("Property has tenants and cannot be deactivated");
      }

      // Find the property by ID
      const property = await Property.findByPk(propertyId);

      if (!property) {
        throw new Error("Property not found");
      }

      // Deactivate the property
      await property.update({ status: "inactive" });

      return property;
    } catch (error) {
      throw new Error(`Failed to deactivate property: ${error.message}`);
    }
  }
  public async deleteProperty(propertyId: any) {
    try {
      const property = await Property.findByPk(propertyId, {
        include: [
          {
            model: Tenant,
            as: "tenants", // Assuming there's a relationship with the tenant model
          },
        ],
      });
      if (!property) {
        throw new Error("Property not found");
      }
      if (property.tenants && property.tenants.length > 0) {
        throw new Error("Property has tenants and cannot be deleted");
      }
      await property.destroy();
      return { message: "Property deleted successfully" };
    } catch (error) {
      throw new Error("Failed to delete property");
    }
  }
}
