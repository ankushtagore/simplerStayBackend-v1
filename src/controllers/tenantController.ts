import { TenantService } from "../services/tenantService";

const tenantService = new TenantService();

export class TenantController {

  public async signIn (req, res) {
    try {  
      const result = await tenantService.signIn (req.body);
      return res.status(200).json(result);
      console.log('signin', res)

    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  };

  public addTenantDetails = async (req: any, res: any) => {
    try {
      console.log('params-----------s--', req)

      req.body.user_id = req.user.user_id
      console.log('params-------------', req.body)

      const tenant = await tenantService.addTenantDetails(req.body);
      res.status(201).json(tenant);
    } catch (error) {
      console.log('params-------------', req.body)

      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

   public createTenantByOwner = async (req: any, res: any) => {
    try {
      const tenant = await tenantService.OwnerSignUpTenant(req.body);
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
      console.log('tenant------', req)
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

      public async getTenantBySenderId(req, res) {
    try {
      const { propertyId, ownerId } = req.query
      const owners = await tenantService.getTenantBySenderId(propertyId, ownerId);
      res.json(owners);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}