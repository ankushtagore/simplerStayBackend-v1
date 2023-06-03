import { Tenant } from "../models/tenantModel"; // Import the Tenant model
import * as appUtils from "../utils/appUtils"

// Create a service for handling CRUD operations on the Tenant model
export class TenantService {
  // Create a new tenant
  public async createTenant(data: any) {
    try {
      const tenant = await Tenant.create(data);
      return tenant;
    } catch (error) {
      throw new Error(error);
    }
  }

  // Get all tenants
  public async getAllTenants() {
    try {
      const tenants = await Tenant.findAll();
      return tenants;
    } catch (error) {
      throw new Error("Failed to fetch tenants");
    }
  }

  // Get a specific tenant by ID
  public async getTenantById(id: number) {
    try {
      const tenant = await Tenant.findByPk(id);
      if (!tenant) {
        throw new Error("Tenant not found");
      }
      return tenant;
    } catch (error) {
      throw new Error("Failed to fetch tenant");
    }
  }

  // Update a tenant
  public async updateTenant(id: number, data: any) {
    try {
      const tenant = await Tenant.findByPk(id);
      if (!tenant) {
        throw new Error("Tenant not found");
      }
      await tenant.update(data);
      return tenant;
    } catch (error) {
      throw new Error("Failed to update tenant");
    }
  }

  // Delete a tenant
  public async deleteTenant(id: number) {
    try {
      const tenant = await Tenant.findByPk(id);
      if (!tenant) {
        throw new Error("Tenant not found");
      }
      await tenant.destroy();
    } catch (error) {
      throw new Error("Failed to delete tenant");
    }
  }
}