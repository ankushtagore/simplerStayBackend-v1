
import Joi from 'joi';

export const meetingNotify = Joi.object({
    id: Joi.number().required(),
    role: Joi.number().valid(1, 2, 3).required()
})