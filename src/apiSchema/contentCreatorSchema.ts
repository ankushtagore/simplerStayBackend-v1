import Joi from 'joi';

export const setupProfile = Joi.object({
    legalName: Joi.string().required(),
    aboutMe: Joi.string().optional(),
    dateOfBirth: Joi.string().required(),
    soberDate: Joi.string().required(),
    gender: Joi.number().required(),
    addictionIds: Joi.array().required(),
    addictionStory: Joi.string().required(),
    amountSpentOnAddictions: Joi.number().required(),
    profilePic: Joi.string().optional().allow(null).allow(""),
    contentTitle: Joi.string().optional().allow(null).allow(""),
    category: Joi.number().optional().allow(null).allow(""),
    contentType: Joi.number().optional().allow(null).allow(""),
    description: Joi.string().optional().allow(null).allow(""),
    cast: Joi.array().optional(),
    viewContent: Joi.string().optional().allow(null).allow(""),
    thumbnail: Joi.string().optional(),
    tags : Joi.array().optional(),
    isContent :Joi.boolean().required()
})