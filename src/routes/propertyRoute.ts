import express from "express";
import { PropertyController } from "../controllers/propertyController";
import * as auth from "../middleware/auth";
import { validateQueryParams } from './../middleware/joiSchemaValidation'
import { addProperty } from "../apiSchema/propertySchema";
const propertyRoute = express.Router();



// addProperty
const propertyController = new PropertyController();

propertyRoute.post("/property", auth.validateUserToken, propertyController.createProperty);
propertyRoute.get("/property/:id", propertyController.getProperty);
propertyRoute.get("/property", propertyController.getAllProperties);
propertyRoute.put("/property/:id", auth.validateUserToken, propertyController.updateProperty);
propertyRoute.delete("/property/:id", auth.validateUserToken, propertyController.deleteProperty);
propertyRoute.get('/owner-properties', propertyController.getOwnerBySenderId);
propertyRoute.get('/properties-by-owner', auth.validateUserToken, propertyController.getPropertiesByOwner);


export default propertyRoute;
