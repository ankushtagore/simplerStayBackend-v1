import Joi from 'joi';

export const legalServicesSchema = Joi.object({
  property_id: Joi.number().integer().positive().required(),
  owner_id: Joi.number().integer().positive().required(),
  tenant_id: Joi.number().integer().positive().required(),
  description: Joi.string().allow('').optional(),
  service_cost: Joi.number().positive().optional(),
  invoice_date: Joi.date().required(),
  payment_status: Joi.string().valid('unpaid', 'paid').required(),
  paid_date: Joi.date().allow(null).optional(),
  created_at: Joi.date().optional(),
  updated_at: Joi.date().optional(),
});

