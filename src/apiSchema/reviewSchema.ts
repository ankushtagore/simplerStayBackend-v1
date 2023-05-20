import Joi from 'joi';
export const addReview = Joi.object({
    comment: Joi.string().required(),
    consellorId: Joi.number().required(),
    role: Joi.number().valid(1,3).required(),
})
export const reviewToggle = Joi.object({
    role: Joi.string().valid('2').required(),
    reviewToggle: Joi.boolean().required()
})
export const deleteReview = Joi.object({
    role: Joi.string().valid('2').required(),
    id: Joi.number().required()
})
export const myReview = Joi.object({
    role: Joi.string().valid('1','2','3').required(),
    id: Joi.number().optional().allow(null).allow(""),
    page: Joi.number().optional(),
    page_size: Joi.number().optional(),
})