import Joi from 'joi';

export const addRecentSearch = Joi.object({
    tableId: Joi.number().required(),
    tableName: Joi.string().required(),
    createdByRole: Joi.number().required(),
})
export const recentListSearch = Joi.object({
    tableName: Joi.optional().allow(null).allow(""),
    limit: Joi.string().required(),
    createdByRole: Joi.number().required(),
})
export const clearRecentListSearch = Joi.object({
    createdByRole: Joi.number().required(),
})
export const searchByModel = Joi.object({
    tableName: Joi.string().required(),
    searchKey: Joi.string().optional().allow(null).allow(""),
    limit: Joi.string().required(),
})
export const profileContents = Joi.object({
    id: Joi.string().required(),
    page: Joi.number().optional(),
    page_size: Joi.number().optional(),
})