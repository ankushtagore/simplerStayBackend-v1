import Joi from 'joi';


export const celebrationList = Joi.object({
    searchKey1: Joi.string().optional(),
    searchKey2: Joi.string().optional(),
    page: Joi.number().optional(),
    page_size: Joi.number().optional(),
});

export const soberCountList = Joi.object({
    page: Joi.number().optional(),
    page_size: Joi.number().optional(),
});

export const soberCountOrCelebration = Joi.object({
    type: Joi.number().valid(1, 2).required(),
    title: Joi.string().when('type', { is: 2, then: Joi.required() }).optional(),
    gif: Joi.string().required(),
    gifDate: Joi.string().when('type', { is: 2, then: Joi.required() }).optional(),
});

export const deleteCelebrationGif = Joi.object({
    id: Joi.number().required()
});

export const deleteSoberCountGif = Joi.object({
    id: Joi.number().required()
})

export const viewGif = Joi.object({
    id: Joi.number().required()
})

export const updateCelebration = Joi.object({
    id: Joi.number().required(),
    title: Joi.string().required(),
    gif: Joi.string().required(),
    gifDate: Joi.string().required(),
})

export const activeSoberCount = Joi.object({
    id: Joi.number().required()
})
