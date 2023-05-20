// import express from "express";
// const birthdayRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { BirthdayManagementController } from "../controllers/birthdayController";
// import { deleteBirthday, timelineBirthday, wishBirthday } from "../apiSchema/birthdaySchema";

// const birthdayManagementController = new BirthdayManagementController();



// birthdayRoute.post("/wish", auth.validateTokenByRole, joiSchemaValidation.validateBody(wishBirthday), birthdayManagementController.wishBirthday);
// birthdayRoute.put("/delete", auth.validateTokenByRole, joiSchemaValidation.validateBody(deleteBirthday), birthdayManagementController.deleteBirthday);
// birthdayRoute.get("/timeline", auth.validateTokenByRole, joiSchemaValidation.validateBody(timelineBirthday), birthdayManagementController.timelineBirthday);

// export default birthdayRoute