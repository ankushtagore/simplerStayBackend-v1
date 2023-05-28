import Joi from 'joi';

export const ownerSchema = Joi.object({
    name: Joi.string().max(50).required(),
    email: Joi.string().email().max(60).optional(),
    phone_number: Joi.string().max(20).required(),
    address: Joi.string().max(200).optional(),
    city: Joi.string().max(20).optional(),
    state: Joi.string().max(20).optional(),
    zip_code: Joi.string().max(10).optional(),
    status: Joi.number().integer().optional().default(1),
  });
  