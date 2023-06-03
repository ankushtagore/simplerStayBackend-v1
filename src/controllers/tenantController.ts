import { TenantService } from "../services/tenantService";

const tenantService = new TenantService();

export class TenantController {

  public createTenant = async (req: any, res: any) => {
    try {
      const tenant = await tenantService.createTenant(req.body);
      res.status(201).json(tenant);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  public getAllTenants = async (req: any, res: any) => {
    try {
      const tenants = await tenantService.getAllTenants();
      res.status(200).json(tenants);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  public getTenantById = async (req: any, res: any) => {
    try {
      const tenant = await tenantService.getTenantById(req.params.id);
      res.status(200).json(tenant);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  public updateTenant = async (req: any, res: any) => {
    try {
      const tenant = await tenantService.updateTenant(req.params.id, req.body);
      res.status(200).json(tenant);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  public deleteTenant = async (req: any, res: any) => {
    try {
      await tenantService.deleteTenant(req.params.id);
      res.status(204).end();
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };
}