import Joi from 'joi';

export const activateOrDeActivate = Joi.object({
    status: Joi.number().valid(0, 1).required(),
    id: Joi.number().required()
})


export const deleteUser = Joi.object({
    id: Joi.number().required()
})

export const viewProfile = Joi.object({
    userId: Joi.number().required()
})
export const signUp = Joi.object({
    // name: Joi.string().optional().allow(null).allow(""),
    // email: Joi.string().trim().max(45).email().required(),
    // // userName: Joi.string().required(),
    // // phoneNumber: Joi.string().optional().allow(null).allow(""),
    // password: Joi.string().required(),
    // anonymusUser: Joi.boolean().optional().allow(null),
    // userType: Joi.number().optional().allow(null).allow("")
})
export const resendOtp = Joi.object({
    email: Joi.string().trim().max(45).email().required(),
    userType: Joi.number().optional().allow(null).allow("")
})
export const verifyEmail = Joi.object({
    otp: Joi.number().required(),
    email: Joi.string().trim().max(45).email().required(),
    userType: Joi.number().optional().allow(null).allow("")
})
export const verifyOtp = Joi.object({
    otp: Joi.number().required(),
    email: Joi.string().trim().max(45).email().required(),
    userType: Joi.number().optional().allow(null).allow("")
})
export const signIn = Joi.object({
    // email: Joi.string().trim().max(45).required(),
    // password: Joi.string().required(),
    // userType: Joi.number().optional().allow(null).allow("")
})
export const SendforgotPasswordOTP = Joi.object({
    email: Joi.string().trim().max(45).email().required(),
    userType: Joi.number().optional().allow(null).allow("")
})
export const SetNewPassword = Joi.object({
    otp: Joi.number().required(),
    password: Joi.string().required(),
    confirm_Password: Joi.string().required(),
    email: Joi.string().trim().max(45).email().required(),
    userType: Joi.number().optional().allow(null).allow("")
})
export const setupProfile = Joi.object({
    dateOfBirth: Joi.date().required(),
    soberDate: Joi.date().required(),
    gender: Joi.number().required(),
    addictionIds: Joi.required(),
    amountSpentOnAddictions: Joi.number().required(),
    addictionStory: Joi.string().optional(),
    profilePic: Joi.string().optional()
})

export const SetAndUpdateAddress = Joi.object({
    latitude: Joi.number().precision(11).required(),
    longitude: Joi.number().precision(11).required(),
    address: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().optional().allow(null).allow(""),
    zipCode: Joi.string().optional().allow(null).allow("")
})
export const getAddress = Joi.object({
})
export const clearAddress = Joi.object({
})
export const birthdays = Joi.object({
    type: Joi.string().valid('1', '2').required(),
    page: Joi.number().optional(),
    page_size: Joi.number().optional(),
})

export const notificationText = Joi.object({
    role: Joi.number().valid(1, 2, 3).optional(),
    notificationTitle: Joi.string().required().messages({
        "string.empty": "notification Title is not allowed to be empty"
    }),
    notificationBody: Joi.string().required().messages({
        "string.empty": "notification Body is not allowed to be empty"
    }),
    notificationType: Joi.number().valid(1, 2).required(),
})

export const changePassword = Joi.object({
    confirmPassword: Joi.string()
        .min(8)
        .max(15)
        .regex(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})"))
        .required()
        .messages({
            "string.pattern.base": "Password should consist of alphabetic characters and special characters"
        }),
    currentPassword: Joi.string()
        .min(8)
        .max(15)
        .regex(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})"))
        .required()
        .messages({
            "string.pattern.base": "Password should consist of alphabetic characters and special characters"
        }),
    newPassword: Joi.string()
        .min(8)
        .max(15)
        .regex(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})"))
        .required()
        .messages({
            "string.pattern.base": "Password should consist of alphabetic charcaters and special characters"
        }),

});