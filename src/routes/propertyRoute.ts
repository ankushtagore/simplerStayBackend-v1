import express from "express";
import {PropertyController} from "../controllers/propertyController";
import * as auth from "../middleware/auth";
const propertyRoute = express.Router();

const propertyController = new PropertyController();

propertyRoute.post("/createProperty", propertyController.createProperty);
propertyRoute.get("/properties/:id", propertyController.getProperty);
propertyRoute.get("/allProperties",  propertyController.getAllProperties);
propertyRoute.put("/properties/:id", auth.validateUserToken,  propertyController.updateProperty);
propertyRoute.delete("/properties/:id", auth.validateUserToken,  propertyController.deleteProperty);
propertyRoute.get('/properties/owner/:ownerId', propertyController.getPropertiesByOwnerId);

export default propertyRoute;
