
import Joi from 'joi';

export const addPlayList = Joi.object({
    title:Joi.string().required(),
    description:Joi.string().required().max(100),
    image:Joi.string().optional(),

})

export const addToPlayList = Joi.object({
    id:Joi.number().required(),
    contentIds:Joi.array().required()

})