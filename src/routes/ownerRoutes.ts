import express from "express";
const ownerRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
import * as auth from "../middleware/auth";
import { OwnerController } from "../controllers/ownerController";

const ownerController = new OwnerController();

ownerRoute.post("/add-details", auth.validateUserToken, ownerController.addOwnerDetails);
ownerRoute.get("/details", auth.validateUserToken, ownerController.getOwner);
ownerRoute.put("/:id", auth.validateUserToken, ownerController.updateOwner);
ownerRoute.get("/owners", auth.validateUserToken, ownerController.getAllOwners);
ownerRoute.delete('/:id',auth.validateUserToken, ownerController.deleteOwner);
ownerRoute.post("/signin", ownerController.signIn);


export default ownerRoute