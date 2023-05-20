import Joi from 'joi';

export const setupProfile = Joi.object({
    legalName: Joi.string().required(),
    preferredName: Joi.string().required(),
    preferredPronoun: Joi.string().required(),
    education: Joi.array().items({
        degree: Joi.string().optional(),
        specialization: Joi.string().optional(),
        startYear: Joi.number().optional(),
        endYear: Joi.number().optional(),
    }).optional(),
    license: Joi.array().items({
        licenseNumber: Joi.string().optional(),
        issuingState: Joi.string().optional(),
        issueDate: Joi.string().optional(),
        expirationDate: Joi.string().optional(),
        frontSidePhoto: Joi.string().optional(),
        backSidePhoto: Joi.string().optional(),
    }).optional(),
    certificate: Joi.array().items({
        trainingName: Joi.string().optional(),
        providedBy: Joi.string().optional(),
        issueDate: Joi.string().optional().allow(null).allow(""),
        expirationDate: Joi.string().optional().allow(null).allow(""),
    }).optional(),
    dateOfBirth: Joi.string().required(),
    soberDate: Joi.string().required(),
    gender: Joi.number().required(),
    treatmentSpecialities: Joi.array().required(),
    speaks: Joi.array().required(),
    experience: Joi.number().required(),
    availability: Joi.array().required(),
    calender: Joi.array().items({
        time: Joi.string().optional(),
    }).optional(),
    calenderDate: Joi.string().required(),
    repitition: Joi.array().required(),
    slot: Joi.array().items({
        fromTime: Joi.string().optional(),
        toTime: Joi.string().optional(),
        fromTimeAbbr: Joi.string().optional(),
        toTimeAbbr: Joi.string().optional(),
        id: Joi.number().optional(),
    }).optional(),
    profilePic: Joi.string().optional().allow(null).allow(""),
    speciality: Joi.array().required(),
})
export const timeSlot = Joi.object({
    startTime: Joi.string().required(),
    endTime: Joi.string().required(),
    slotTime: Joi.number().required(),
})
export const listOfLanguages = Joi.object({
    role: Joi.string().valid('1', '2', '3', '4').required(),
})
export const reviewToggle = Joi.object({
    role: Joi.string().valid('2').required(),
    reviewToggle: Joi.boolean().required()
})

export const consellorBookings = Joi.object({
    id: Joi.string().required(),
    page: Joi.number().optional(),
    page_size: Joi.number().optional(),
})