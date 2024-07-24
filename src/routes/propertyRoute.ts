import express from "express";
import { PropertyController } from "../controllers/propertyController";
import * as auth from "../middleware/auth";
import { validateQueryParams } from './../middleware/joiSchemaValidation'
import { addProperty } from "../apiSchema/propertySchema";
const propertyRoute = express.Router();



// addProperty
const propertyController = new PropertyController();

propertyRoute.post("/property", auth.validateUserToken, propertyController.createProperty);
propertyRoute.get("/property/:id",auth.validateUserToken, propertyController.getProperty);
propertyRoute.get("/property", propertyController.getAllProperties);
propertyRoute.put("/property/:id", auth.validateUserToken, propertyController.updateProperty);
propertyRoute.delete("/property/:id", auth.validateUserToken, propertyController.deleteProperty);
propertyRoute.get('/details-any-id', propertyController.getOwnerBySenderId);
propertyRoute.get('/details-by-id', auth.validateUserToken, propertyController.getPropertiesByOwner);


export default propertyRoute;
