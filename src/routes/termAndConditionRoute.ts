import express from "express";
import * as auth from "../middleware/auth";
import { TermsAndConditionsController } from "../controllers/termAndConditionController";
// import { addTerms } from "../apiSchema/termsSchema";

const termsRoute = express.Router();

// Terms and Conditions Controller
const termsAndConditionsController = new TermsAndConditionsController();

// Create Terms and Conditions
termsRoute.post(
  "/",
  auth.validateUserToken,
  //   validateQueryParams(addTerms),
  termsAndConditionsController.createTermsAndConditions
);

// Update Terms and Conditions
termsRoute.put(
  "/:id",
  auth.validateUserToken,
  termsAndConditionsController.updateTermsAndConditionsById
);

// Delete Terms and Conditions
termsRoute.delete(
  "/:id",
  auth.validateUserToken,
  termsAndConditionsController.deleteTermsAndConditionsById
);

// Get Terms and Conditions by ID
termsRoute.get(
  "/:id?",
  auth.validateUserToken,
  termsAndConditionsController.getTermsAndConditionsById
);

// Get all Terms and Conditions
termsRoute.get(
  "/terms",
  auth.validateUserToken,
  termsAndConditionsController.getAllTermsAndConditions
);

export default termsRoute;
