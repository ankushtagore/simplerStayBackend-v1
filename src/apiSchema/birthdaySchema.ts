import Joi from 'joi';

export const wishBirthday = Joi.object({
    idPostedTo: Joi.number().required(),
    message: Joi.string().required()
})
export const deleteBirthday = Joi.object({
    id: Joi.number().required(),
})
export const timelineBirthday = Joi.object({
    id: Joi.number().optional(),
    page: Joi.number().optional(),
    page_size: Joi.number().optional()
})