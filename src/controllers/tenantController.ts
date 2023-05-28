const express = require('express');
import {Tenant} from '../models/tenantModel'


export class TenantController {
  // Get all tenants
  public async getAllTenants(req:any, res:any) {
    try {
      const tenants = await Tenant.findAll();
      res.json(tenants);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch tenants' });
    }
  }

  // Get a specific tenant by ID
  public async getTenantById(req:any, res:any) {
    const { id } = req.params;
    try {
      const tenant = await Tenant.findByPk(id);
      if (tenant) {
        res.json(tenant);
      } else {
        res.status(404).json({ error: 'Tenant not found' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch tenant' });
    }
  }

  // Create a new tenant
  public async createTenant(req:any, res:any) {
    const {
      name,
      email,
      phone_number,
      address,
      occupation,
      monthly_rent,
      move_in_date,
      move_out_date,
      lease_term,
      emergency_contact_name,
      emergency_contact_phone,
      status,
    } = req.body;

    try {
      const tenant = await Tenant.create({
        name,
        email,
        phone_number,
        address,
        occupation,
        monthly_rent,
        move_in_date,
        move_out_date,
        lease_term,
        emergency_contact_name,
        emergency_contact_phone,
        status,
      });

      res.status(201).json(tenant);
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: 'Failed to create tenant',});
    }
  }

  // Update an existing tenant
 public async updateTenant(req:any, res:any) {
    const { id } = req.params;
    const {
      name,
      email,
      phone_number,
      address,
      occupation,
      monthly_rent,
      move_in_date,
      move_out_date,
      lease_term,
      emergency_contact_name,
      emergency_contact_phone,
      status,
    } = req.body;

    try {
      const tenant = await Tenant.findByPk(id);
      if (tenant) {
        tenant.name = name;
        tenant.email = email;
        tenant.phone_number = phone_number;
        tenant.address = address;
        tenant.occupation = occupation;
        tenant.monthly_rent = monthly_rent;
        tenant.move_in_date = move_in_date;
        tenant.move_out_date = move_out_date;
        tenant.lease_term = lease_term;
        tenant.emergency_contact_name = emergency_contact_name;
        tenant.emergency_contact_phone = emergency_contact_phone;
        tenant.status = status;

        await tenant.save();
        res.json(tenant);
      } else {
        res.status(404).json({ error: 'Tenant not found' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to update tenant' });
    }
  }

  // Delete a tenant
  public async deleteTenant(req:any, res:any) {
    const { id } = req.params;
    try {
      const tenant = await Tenant.findByPk(id);
      if (tenant) {
        await tenant.destroy();
        res.json({ message: 'Tenant deleted successfully' });
      } else {
        res.status(404).json({ error: 'Tenant not found' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete tenant' });
    }
  }
}

// const router = express.Router();
// const tenantController = new TenantController();

// router.get('/', tenantController.getAllTenants);
// router.get('/:id', tenantController.getTenantById);
// router.post('/', tenantController.createTenant);
// router.put('/:id', tenantController.updateTenant);
// router.delete('/:id', tenantController.deleteTenant);
