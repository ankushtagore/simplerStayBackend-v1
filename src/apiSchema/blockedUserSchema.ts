import Joi from 'joi';
export const blockUser = Joi.object({
    role: Joi.number().valid(1,2,3).required(),
    blockedTo : Joi.number().required()
});
export const myBoundary = Joi.object({
    page: Joi.number().optional(),
    page_size: Joi.number().optional()
});
export const unBlockUser = Joi.object({
    blockedTo : Joi.number().required()
});