import Joi from 'joi';

export const subAdminList = Joi.object({
    status: Joi.number().valid(0, 1, 2).optional(),
    searchKey: Joi.string().optional(),
    page: Joi.number().optional(),
    page_size: Joi.number().optional(),
})