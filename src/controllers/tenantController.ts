import { TenantService } from "../services/tenantService";

const tenantService = new TenantService();

export class TenantController {
  public async signIn(req, res) {
    try {
      const result = await tenantService.signIn(req.body);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  public addTenantDetails = async (req: any, res: any) => {
    try {
      req.body.user_id = req.user.user_id;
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
      const userId = req.params.id;
      const tenant = await tenantService.getTenantById(userId);

      res.status(200).json(tenant);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  public getTenantByUserId = async (req: any, res: any) => {
    try {
      const userId = req.user.user_id;
      const tenant = await tenantService.getTenantByUserId(userId);
      res.status(200).json(tenant);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  public updateTenant = async (req: any, res: any) => {
    try {
      const userId = req.user.user_id;
      const tenant = await tenantService.upsertTenant(userId, req.body);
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
      const userId = req.user.user_id;
      const owners = await tenantService.getTenantBySenderId(userId);
      res.json(owners);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  public async inviteTenantToProperty(req, res) {
    try {
      const { tenant_id, property_id, status } = req.body;
      const result = await tenantService.inviteTenant({
        tenant_id,
        property_id,
        status,
      });
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  public async updateTenantProperty(req, res) {
    const tenantId = parseInt(req.user.user_id, 10);
    const propertyId = parseInt(req.params.propertyId, 10);
    const ownerId = parseInt(req.body.owner_user_id, 10);
    const status = req.body.status;
    const checkInDate = req.body.check_in_date;
    try {
      const response = await tenantService.updateTenantProperty(
        tenantId,
        propertyId,
        ownerId,
        status,
        checkInDate
      );
      return res.status(200).json(response);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  public async getTenantDetails(req, res) {
    try {
      // here we will need tenant id
      const userId = req.user.user_id;
      const owners = await tenantService.getTenantDetails(userId);
      res.json(owners);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Tenant responds to termination request
  public async tenantRespondsToTermination(req, res) {
    try {
      const tenantUserId = req.user.user_id;
      const { terminationRequestId, action } = req.body;
      const result = await tenantService.tenantRespondsToTermination(
        tenantUserId,
        terminationRequestId,
        action
      );
      res.status(200).json(result);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  // controllers/tenantController.js

  public async initiateTermination(req, res) {
    try {
      const userId = req.user.user_id; // Owner's user ID from the token
      const role = req.user.role_id === 2 ? "owner" : "tenant"; // Owner's user ID from the token

      const { tenantUserId, propertyId } = req.body; // Extract tenantUserId and propertyId from the request body

      if (!propertyId) {
        return res
          .status(400)
          .json({ error: "tenantUserId and propertyId are required." });
      }

      const result = await tenantService.initiateTermination({
        userId,
        propertyId,
        role,
        tenantUserId,
      });
      res.status(200).json(result);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  public async ownerRespondsToTermination(req, res) {
    try {
      const ownerUserId = req.user.user_id; // Owner's user ID from the token
      const { terminationRequestId, action } = req.body; // Extract terminationRequestId and action from the request body

      if (!terminationRequestId || !action) {
        return res
          .status(400)
          .json({ error: "terminationRequestId and action are required." });
      }

      if (!["approve", "reject"].includes(action)) {
        return res
          .status(400)
          .json({ error: "Invalid action. Must be 'approve' or 'reject'." });
      }

      const result = await tenantService.ownerRespondsToTermination(
        ownerUserId,
        terminationRequestId,
        action
      );
      res.status(200).json(result);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  public async getTerminationRequestsForProperty(req: any, res: any) {
    try {
      const { propertyId } = req.params;
      const requests = await tenantService.getTerminationRequestsForProperty(
        parseInt(propertyId)
      );
      res.status(200).json(requests);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get all termination requests for a specific tenant
  public async getTerminationRequestsForTenant(req: any, res: any) {
    try {
      const userId = req.user.user_id;
      const requests = await tenantService.getTerminationRequestsForTenant(
        parseInt(userId)
      );
      res.status(200).json(requests);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  public async getTerminationRequestsForOwner(req: any, res: any) {
    try {
      const userId = req.user.user_id;
      const requests = await tenantService.getTerminationRequestsForOwner(
        parseInt(userId)
      );
      res.status(200).json(requests);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}
