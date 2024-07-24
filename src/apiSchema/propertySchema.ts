import Joi from 'joi';

export const addProperty = Joi.object({
    // name: Joi.string().required(),
})

// export const sosPost = Joi.object({
//     title: Joi.string().required(),
//     message: Joi.string().max(100).required(),
//     image: Joi.string().optional()
// })