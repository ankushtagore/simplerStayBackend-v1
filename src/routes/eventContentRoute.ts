// import express from "express";
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import * as EventContentController from "../controllers/eventContentController";
// import { contentList, contentNotify, deleteContent, eventList, eventNotify, paidFreeContent, viewContent, viewEvent } from "../apiSchema/eventContentSchema";
// const eventContentRoute = express.Router();

// const eventContentController = new EventContentController.EventContentController();

// eventContentRoute.get("/eventList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(eventList), eventContentController.eventList);

// eventContentRoute.get("/history", auth.validateAdminToken, eventContentController.eventHistory);

// eventContentRoute.get("/viewEvent", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(viewEvent), eventContentController.viewEvent);

// eventContentRoute.get("/contentList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(contentList), eventContentController.contentList);

// eventContentRoute.put("/deleteContent", auth.validateAdminToken, joiSchemaValidation.validateBody(deleteContent), auth.validateAdminToken, eventContentController.deleteContent);

// eventContentRoute.get("/viewContent", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(viewContent), eventContentController.viewContent);

// eventContentRoute.put("/paidFreeContent", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(paidFreeContent), eventContentController.paidFreeContent);

// eventContentRoute.post("/eventNotify", auth.validateAdminToken, joiSchemaValidation.validateBody(eventNotify), eventContentController.eventNotify);

// eventContentRoute.post("/contentNotify", auth.validateTokenByRole, joiSchemaValidation.validateBody(contentNotify), eventContentController.contentNotify);

// eventContentRoute.put("/deleteEvent", auth.validateAdminToken, eventContentController.deleteEvent);

// export default eventContentRoute;



