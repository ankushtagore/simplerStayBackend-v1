// import express from "express";
// const meetingRoute = express.Router();
// import { MeetingController } from "../controllers/tenantController";
// import * as auth from "../middleware/auth";
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import { meetingNotify } from "../apiSchema/meetingSchema";

// const meetingController = new MeetingController();

// meetingRoute.post("/addMeeting", auth.validateAdminToken, meetingController.addMeeting);
// meetingRoute.get("/list", auth.validateAdminToken, meetingController.meetingList);

// meetingRoute.get("/history", auth.validateAdminToken, meetingController.meetingHistory);

// meetingRoute.put("/updateMeetingStatus", auth.validateAdminToken, meetingController.updateMeetingStatus);
// meetingRoute.get("/info", auth.validateAdminToken, meetingController.getMeetingInfo);

// meetingRoute.get("/addMember", auth.validateAdminToken, meetingController.addMember);


// meetingRoute.get("/counselor/newBookings", auth.validateTokenByRole, meetingController.newBookings);

// meetingRoute.post("/counselor/scheduleMeeting", auth.validateTokenByRole, meetingController.counsellorMeetingSchedule);

// meetingRoute.post("/meetingNotify", auth.validateAdminToken, joiSchemaValidation.validateBody(meetingNotify), meetingController.meetingNotify);



// export default meetingRoute