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
      req.body.user_id = req.user.user_id  
      const tenant = await tenantService.addTenantDetails(req.body);
      res.status(201).json(tenant);
    } catch (error) {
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
      const userId = req.params.id
      const tenant = await tenantService.getTenantById(userId);

      res.status(200).json(tenant);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

   public getTenantByUserId = async (req: any, res: any) => {
    try {
      const userId = req.user.user_id
      const tenant = await tenantService.getTenantById(userId);
      res.status(200).json(tenant);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  public updateTenant = async (req: any, res: any) => {
    try {
      const userId = req.user.user_id
                  console.log("tenant", userId)

      const tenant = await tenantService.upsertTenant(userId, req.body);
            console.log("tenant", tenant)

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

  public async inviteTenantToProperty(req, res) {
    try {
      const { tenant_id, property_id, status} = req.body
    const result = await tenantService.inviteTenant({ tenant_id, property_id, status });
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async updateTenantProperty(req, res) {
    const tenantId = parseInt(req.user.user_id, 10);
    const propertyId = parseInt(req.params.propertyId, 10);
    const ownerId = parseInt(req.body.owner_id, 10);
    const status = req.body.status
    try {
      const response = await tenantService.updateTenantProperty(tenantId, propertyId, ownerId, status);
      return res.status(200).json(response);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
}
