import express from "express";
const ownerRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
import * as auth from "../middleware/auth";
import { OwnerController } from "../controllers/ownerController";

const ownerController = new OwnerController();

ownerRoute.post("/createOwner", ownerController.createOwner);
ownerRoute.get("/owner/:id", auth.validateUserToken, ownerController.getOwner);
ownerRoute.put("/updateOwner/:id", auth.validateUserToken, ownerController.updateOwner);
ownerRoute.get("/allOwners", auth.validateUserToken, ownerController.getAllOwners);
ownerRoute.delete('deleteTenant/:id',auth.validateUserToken, ownerController.deleteOwner);
ownerRoute.post("/signin", ownerController.signIn);


export default ownerRoute