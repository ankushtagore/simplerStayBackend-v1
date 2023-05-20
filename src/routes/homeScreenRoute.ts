// import express from "express";
// const homeScreenRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { HomeScreenController } from "../controllers/homeScreenConrtoller";
// import { dailyCheckin ,home} from "../apiSchema/homeScreenSchema";


// const homeScreenController = new HomeScreenController();


// homeScreenRoute.get("/home",auth.validateTokenByRole,joiSchemaValidation.validateQueryParams(home),homeScreenController.home)
// homeScreenRoute.post("/dailyCheckin",joiSchemaValidation.validateBody(dailyCheckin),auth.validateTokenByRole,homeScreenController.dailyCheckin)
// homeScreenRoute.get("/dailyCheckinQuestions",auth.validateTokenByRole,homeScreenController.dailyCheckinQuestions)

// export default homeScreenRoute