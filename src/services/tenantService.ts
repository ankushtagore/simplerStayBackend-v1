import { Tenant } from "../models/tenantModel";

export class TenantService {
  public async createTenant(tenantData) {
    try {
      const tenant = await Tenant.create(tenantData);
      return tenant;
    } catch (error) {
      throw new Error('Failed to create tenant');
    }
  }

  public async getTenant(tenantId) {
    try {
      const tenant = await Tenant.findByPk(tenantId);
      if (!tenant) {
        throw new Error('Tenant not found');
      }
      return tenant;
    } catch (error) {
      throw new Error('Failed to fetch tenant');
    }
  }

  public async getAllTenants() {
    try {
      const tenants = await Tenant.findAll();
      return tenants;
    } catch (error) {
      throw new Error('Failed to fetch tenants');
    }
  }

  public async updateTenant(tenantId, tenantData) {
    try {
      const tenant = await Tenant.findByPk(tenantId);
      if (!tenant) {
        throw new Error('Tenant not found');
      }
      await tenant.update(tenantData);
      return tenant;
    } catch (error) {
      throw new Error('Failed to update tenant');
    }
  }

  public async deleteTenant(tenantId) {
    try {
      const tenant = await Tenant.findByPk(tenantId);
      if (!tenant) {
        throw new Error('Tenant not found');
      }
      await tenant.destroy();
      return { message: 'Tenant deleted successfully' };
    } catch (error) {
      throw new Error('Failed to delete tenant');
    }
  }
}
