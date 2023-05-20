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
const meetingRoute = express_1.default.Router();
const meetingController_1 = require("../controllers/meetingController");
const auth = __importStar(require("../middleware/auth"));
const joiSchemaValidation = __importStar(require("../middleware/joiSchemaValidation"));
const meetingSchema_1 = require("../apiSchema/meetingSchema");
const meetingController = new meetingController_1.MeetingController();
meetingRoute.post("/addMeeting", auth.validateAdminToken, meetingController.addMeeting);
meetingRoute.get("/list", auth.validateAdminToken, meetingController.meetingList);
meetingRoute.get("/history", auth.validateAdminToken, meetingController.meetingHistory);
meetingRoute.put("/updateMeetingStatus", auth.validateAdminToken, meetingController.updateMeetingStatus);
meetingRoute.get("/info", auth.validateAdminToken, meetingController.getMeetingInfo);
meetingRoute.get("/addMember", auth.validateAdminToken, meetingController.addMember);
meetingRoute.get("/counselor/newBookings", auth.validateTokenByRole, meetingController.newBookings);
meetingRoute.post("/counselor/scheduleMeeting", auth.validateTokenByRole, meetingController.counsellorMeetingSchedule);
meetingRoute.post("/meetingNotify", auth.validateAdminToken, joiSchemaValidation.validateBody(meetingSchema_1.meetingNotify), meetingController.meetingNotify);
exports.default = meetingRoute;
//# sourceMappingURL=meetingRoute.js.map