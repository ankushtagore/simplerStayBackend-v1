"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const counselorRoute = express_1.default.Router();
const joiSchemaValidation = __importStar(require("../middleware/joiSchemaValidation"));
const auth = __importStar(require("../middleware/auth"));
const counselorController_1 = require("../controllers/counselorController");
const counselorSchema_1 = require("../apiSchema/counselorSchema");
const CounselorController = new counselorController_1.counselorController();
counselorRoute.put("/updateStatus", auth.validateAdminToken, CounselorController.updateStatus);
counselorRoute.get("/list", auth.validateAdminToken, CounselorController.counselorlist);
counselorRoute.get("/requestList", auth.validateAdminToken, CounselorController.counselorRequestlist);
counselorRoute.put("/updateRequestListStatus", auth.validateAdminToken, CounselorController.counselorRequestlistStatus);
counselorRoute.delete("/deleteCounselor/:id", auth.validateAdminToken, CounselorController.deleteCounselor);
counselorRoute.get("/home/upcomingBooking", auth.validateTokenByRole, CounselorController.upcomingBooking);
counselorRoute.get("/bookings", auth.validateTokenByRole, CounselorController.getAllBooking);
counselorRoute.get("/booking/:id", auth.validateTokenByRole, CounselorController.getBookingDetails);
counselorRoute.put("/setupProfile", auth.validateTokenByRole, joiSchemaValidation.validateBody(counselorSchema_1.setupProfile), CounselorController.profileSetup);
counselorRoute.get("/timeSlot", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(counselorSchema_1.timeSlot), CounselorController.getCalenderSlots);
counselorRoute.get("/languages", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(counselorSchema_1.listOfLanguages), CounselorController.getLanguages);
counselorRoute.get("/specialities", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(counselorSchema_1.listOfLanguages), CounselorController.getSpecialities);
counselorRoute.get("/conselorInfo", auth.validateAdminToken, CounselorController.counselorDetail);
counselorRoute.get("/conselorInfo/bookings", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(counselorSchema_1.consellorBookings), CounselorController.consellorGetAllBooking);
exports.default = counselorRoute;
//# sourceMappingURL=counselorRoute.js.map