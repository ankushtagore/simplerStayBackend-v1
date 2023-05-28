import Joi from 'joi';


export const maintenanceSchema = Joi.object({
  description: Joi.string().required(),
  images: Joi.array().items(Joi.string()).optional(),
  file_path: Joi.string().max(255).optional(),
  property_id: Joi.number().integer().positive().required(),
  sender_id: Joi.number().integer().positive().required(),
  sender_type: Joi.string().valid('tenants', 'owners').required()
});

