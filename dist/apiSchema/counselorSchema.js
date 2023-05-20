"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.consellorBookings = exports.reviewToggle = exports.listOfLanguages = exports.timeSlot = exports.setupProfile = void 0;
const joi_1 = __importDefault(require("joi"));
exports.setupProfile = joi_1.default.object({
    legalName: joi_1.default.string().required(),
    preferredName: joi_1.default.string().required(),
    preferredPronoun: joi_1.default.string().required(),
    education: joi_1.default.array().items({
        degree: joi_1.default.string().optional(),
        specialization: joi_1.default.string().optional(),
        startYear: joi_1.default.number().optional(),
        endYear: joi_1.default.number().optional(),
    }).optional(),
    license: joi_1.default.array().items({
        licenseNumber: joi_1.default.string().optional(),
        issuingState: joi_1.default.string().optional(),
        issueDate: joi_1.default.string().optional(),
        expirationDate: joi_1.default.string().optional(),
        frontSidePhoto: joi_1.default.string().optional(),
        backSidePhoto: joi_1.default.string().optional(),
    }).optional(),
    certificate: joi_1.default.array().items({
        trainingName: joi_1.default.string().optional(),
        providedBy: joi_1.default.string().optional(),
        issueDate: joi_1.default.string().optional().allow(null).allow(""),
        expirationDate: joi_1.default.string().optional().allow(null).allow(""),
    }).optional(),
    dateOfBirth: joi_1.default.string().required(),
    soberDate: joi_1.default.string().required(),
    gender: joi_1.default.number().required(),
    treatmentSpecialities: joi_1.default.array().required(),
    speaks: joi_1.default.array().required(),
    experience: joi_1.default.number().required(),
    availability: joi_1.default.array().required(),
    calender: joi_1.default.array().items({
        time: joi_1.default.string().optional(),
    }).optional(),
    calenderDate: joi_1.default.string().required(),
    repitition: joi_1.default.array().required(),
    slot: joi_1.default.array().items({
        fromTime: joi_1.default.string().optional(),
        toTime: joi_1.default.string().optional(),
        fromTimeAbbr: joi_1.default.string().optional(),
        toTimeAbbr: joi_1.default.string().optional(),
        id: joi_1.default.number().optional(),
    }).optional(),
    profilePic: joi_1.default.string().optional().allow(null).allow(""),
    speciality: joi_1.default.array().required(),
});
exports.timeSlot = joi_1.default.object({
    startTime: joi_1.default.string().required(),
    endTime: joi_1.default.string().required(),
    slotTime: joi_1.default.number().required(),
});
exports.listOfLanguages = joi_1.default.object({
    role: joi_1.default.string().valid('1', '2', '3', '4').required(),
});
exports.reviewToggle = joi_1.default.object({
    role: joi_1.default.string().valid('2').required(),
    reviewToggle: joi_1.default.boolean().required()
});
exports.consellorBookings = joi_1.default.object({
    id: joi_1.default.string().required(),
    page: joi_1.default.number().optional(),
    page_size: joi_1.default.number().optional(),
});
//# sourceMappingURL=counselorSchema.js.map