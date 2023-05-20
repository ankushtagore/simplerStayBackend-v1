// import express from "express";
// const counselorRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { counselorController } from "../controllers/counselorController";
// import { setupProfile, timeSlot, listOfLanguages, consellorBookings } from "../apiSchema/counselorSchema";

// const CounselorController = new counselorController();

// counselorRoute.put("/updateStatus", auth.validateAdminToken, CounselorController.updateStatus);
// counselorRoute.get("/list", auth.validateAdminToken, CounselorController.counselorlist)
// counselorRoute.get("/requestList", auth.validateAdminToken, CounselorController.counselorRequestlist)
// counselorRoute.put("/updateRequestListStatus", auth.validateAdminToken, CounselorController.counselorRequestlistStatus)
// counselorRoute.delete("/deleteCounselor/:id", auth.validateAdminToken, CounselorController.deleteCounselor);
// counselorRoute.get("/home/upcomingBooking", auth.validateTokenByRole, CounselorController.upcomingBooking)
// counselorRoute.get("/bookings", auth.validateTokenByRole, CounselorController.getAllBooking)
// counselorRoute.get("/booking/:id", auth.validateTokenByRole, CounselorController.getBookingDetails)
// counselorRoute.put("/setupProfile", auth.validateTokenByRole, joiSchemaValidation.validateBody(setupProfile), CounselorController.profileSetup);
// counselorRoute.get("/timeSlot", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(timeSlot), CounselorController.getCalenderSlots);
// counselorRoute.get("/languages", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(listOfLanguages), CounselorController.getLanguages);
// counselorRoute.get("/specialities", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(listOfLanguages), CounselorController.getSpecialities);
// counselorRoute.get("/conselorInfo", auth.validateAdminToken, CounselorController.counselorDetail);
// counselorRoute.get("/conselorInfo/bookings", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(consellorBookings), CounselorController.consellorGetAllBooking);

// export default counselorRoute