import Joi from 'joi';

export const addChallenge = Joi.object({
    title: Joi.string().required(),
    thumbnail:Joi.string().optional(),
    category: Joi.string().valid('1', '2').required(),
    description: Joi.string().optional().allow(null).allow("").max(200),
    content: Joi.string().optional().allow(null).allow(""),
    contentType: Joi.string().optional().allow(null).allow(""),
})

export const listOfChallenge = Joi.object({
    page: Joi.string().required(),
    pageSize: Joi.string().required(),
    searchKey: Joi.string().optional().allow(null).allow(""),
    category: Joi.string().optional().allow(null).allow("")
})

export const detailOfChallenge = Joi.object({
    id: Joi.string().required()
})

export const updateChallenge = Joi.object({
    id: Joi.number().required(),
    title: Joi.string().required(),
    category: Joi.string().valid('1', '2').required(),
    description: Joi.string().optional().allow(null).allow("").max(200),
    content: Joi.string().optional().allow(null).allow(""),
    contentType: Joi.string().optional().allow(null).allow(""),
})

export const commentAdd = Joi.object({
    comment: Joi.string().required(),
    addedByRole: Joi.number().valid(1, 2, 3).required(),
    challengeId: Joi.number().required(),
})
export const commentList = Joi.object({
    challengeId: Joi.number().required(),
})