import { OwnerTenantMapping } from "../models/ownerTenantMapModel";

export class OwnerTenantMappingService {
  public async createMapping(mappingData: any) {
    try {
      const mapping = await OwnerTenantMapping.create(mappingData);
      return mapping;
    } catch (error) {
      throw new Error('Failed to create owner-tenant mapping');
    }
  }

  public async getMapping(mappingId: number) {
    try {
      const mapping = await OwnerTenantMapping.findByPk(mappingId);
      if (!mapping) {
        throw new Error('Owner-tenant mapping not found');
      }
      return mapping;
    } catch (error) {
      throw new Error('Failed to fetch owner-tenant mapping');
    }
  }

  public async getAllMappings() {
    try {
      const mappings = await OwnerTenantMapping.findAll();
      return mappings;
    } catch (error) {
      throw new Error('Failed to fetch owner-tenant mappings');
    }
  }

  public async updateMapping(mappingId: number, mappingData: any) {
    try {
      const mapping = await OwnerTenantMapping.findByPk(mappingId);
      if (!mapping) {
        throw new Error('Owner-tenant mapping not found');
      }
      await mapping.update(mappingData);
      return mapping;
    } catch (error) {
      throw new Error('Failed to update owner-tenant mapping');
    }
  }

  public async deleteMapping(mappingId: number) {
    try {
      const mapping = await OwnerTenantMapping.findByPk(mappingId);
      if (!mapping) {
        throw new Error('Owner-tenant mapping not found');
      }
      await mapping.destroy();
      return { message: 'Owner-tenant mapping deleted successfully' };
    } catch (error) {
      throw new Error('Failed to delete owner-tenant mapping');
    }
  }
}
