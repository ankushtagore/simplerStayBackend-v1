// import express from "express";
// const reviewRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { ReviewController } from "../controllers/reviewController";
// import { addReview, deleteReview, myReview, reviewToggle } from "../apiSchema/reviewSchema";


// const reviewController = new ReviewController();

// reviewRoute.post("/add", joiSchemaValidation.validateBody(addReview), auth.validateTokenByRole, reviewController.addReview)
// reviewRoute.put("/reviewToggle", auth.validateTokenByRole, joiSchemaValidation.validateBody(reviewToggle), reviewController.reviewToggle);
// reviewRoute.put("/reviewDelete", auth.validateTokenByRole, joiSchemaValidation.validateBody(deleteReview), reviewController.deleteReview);
// reviewRoute.get("/myReview", auth.validateTokenByRole, joiSchemaValidation.validateQueryParams(myReview), reviewController.myReview);
// export default reviewRoute