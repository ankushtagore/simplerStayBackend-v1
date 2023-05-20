import Joi from 'joi';

export const dailyCheckin = Joi.object({
    tags:Joi.array().optional(),
    soberDayRating:Joi.number().min(1).max(10),
    role:Joi.number().valid(1,3).required(),
    tagsId:Joi.array().optional(),
    myAnswers:Joi.array().optional()
})
export const home = Joi.object({
    role:Joi.string().valid('1','2','3').required(),
})

