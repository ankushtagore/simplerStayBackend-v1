import Joi from 'joi';
export const addBank = Joi.object({
    recipentName: Joi.string().required(),
    bankName: Joi.string().required(),
    accountNo: Joi.string().required(),
    routingNo : Joi.string().required(),
    role: Joi.number().valid(2).required(),
});