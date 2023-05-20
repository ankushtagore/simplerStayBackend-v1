// import express from "express";
// const userRecentSearchRoute = express.Router();
// import { UserRecentSearchManagementController } from "../controllers/userRecentSearchController";
// import * as auth from "../middleware/auth";
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import { addRecentSearch, recentListSearch, clearRecentListSearch, searchByModel, profileContents } from "../apiSchema/userRecentSearchSchema";


// const searchController = new UserRecentSearchManagementController();

// userRecentSearchRoute.post("/add", auth.validateUserToken, joiSchemaValidation.validateBody(addRecentSearch), searchController.addRecentSearch);
// userRecentSearchRoute.get("/list", auth.validateUserToken, joiSchemaValidation.validateQueryParams(recentListSearch), searchController.recentSearchlist);
// userRecentSearchRoute.put("/clearRecent", auth.validateUserToken, joiSchemaValidation.validateQueryParams(clearRecentListSearch), searchController.clearRecentSearchlist);
// userRecentSearchRoute.get("/searchByModel", auth.validateUserToken, joiSchemaValidation.validateQueryParams(searchByModel), searchController.searchlistByModel);
// userRecentSearchRoute.get("/profileContents", auth.validateUserToken, joiSchemaValidation.validateQueryParams(profileContents), searchController.searchProfileContent);
// export default userRecentSearchRoute