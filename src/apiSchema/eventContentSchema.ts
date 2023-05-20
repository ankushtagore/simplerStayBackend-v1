import Joi from 'joi';


export const activateOrDeActivate = Joi.object({
    status: Joi.number().valid(0, 1).required(),
    id: Joi.number().required()
})


export const deleteUser = Joi.object({
    id: Joi.number().required()
})

export const viewProfile = Joi.object({
    id: Joi.number().required()
})

export const eventList = Joi.object({
    status: Joi.number().valid(1, 2).optional(),
    searchKey: Joi.string().optional(),
    page: Joi.number().optional(),
    page_size: Joi.number().optional(),
    eventType: Joi.number().valid(1, 2).optional()
})
export const eventHistory = Joi.object({
    userId: Joi.string().required(),
})


export const viewEvent = Joi.object({
    id: Joi.number().required()
})


export const contentList = Joi.object({
    status: Joi.number().valid(1, 2).optional(),
    searchKey: Joi.string().optional(),
    page: Joi.number().optional(),
    page_size: Joi.number().optional()
})


export const deleteContent = Joi.object({
    id: Joi.number().required()
})


export const viewContent = Joi.object({
    contentId: Joi.number().required()
})

export const paidFreeContent = Joi.object({
    contentId: Joi.number().required(),
    paidContent: Joi.number().valid(0, 1).required()
})

export const eventNotify = Joi.object({
    id: Joi.number().required(),
    role: Joi.number().valid(1, 2, 3).required()
})


export const contentNotify = Joi.object({
    id: Joi.number().required(),
    role: Joi.number().valid(1, 2, 3).required()
})