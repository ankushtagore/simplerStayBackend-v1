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
const joiSchemaValidation = __importStar(require("../middleware/joiSchemaValidation"));
const auth = __importStar(require("../middleware/auth"));
const EventContentController = __importStar(require("../controllers/eventContentController"));
const eventContentSchema_1 = require("../apiSchema/eventContentSchema");
const eventContentRoute = express_1.default.Router();
const eventContentController = new EventContentController.EventContentController();
eventContentRoute.get("/eventList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(eventContentSchema_1.eventList), eventContentController.eventList);
eventContentRoute.get("/history", auth.validateAdminToken, eventContentController.eventHistory);
eventContentRoute.get("/viewEvent", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(eventContentSchema_1.viewEvent), eventContentController.viewEvent);
eventContentRoute.get("/contentList", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(eventContentSchema_1.contentList), eventContentController.contentList);
eventContentRoute.put("/deleteContent", auth.validateAdminToken, joiSchemaValidation.validateBody(eventContentSchema_1.deleteContent), auth.validateAdminToken, eventContentController.deleteContent);
eventContentRoute.get("/viewContent", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(eventContentSchema_1.viewContent), eventContentController.viewContent);
eventContentRoute.put("/paidFreeContent", auth.validateAdminToken, joiSchemaValidation.validateQueryParams(eventContentSchema_1.paidFreeContent), eventContentController.paidFreeContent);
eventContentRoute.post("/eventNotify", auth.validateAdminToken, joiSchemaValidation.validateBody(eventContentSchema_1.eventNotify), eventContentController.eventNotify);
eventContentRoute.post("/contentNotify", auth.validateTokenByRole, joiSchemaValidation.validateBody(eventContentSchema_1.contentNotify), eventContentController.contentNotify);
eventContentRoute.put("/deleteEvent", auth.validateAdminToken, eventContentController.deleteEvent);
exports.default = eventContentRoute;
//# sourceMappingURL=eventContentRoute.js.map