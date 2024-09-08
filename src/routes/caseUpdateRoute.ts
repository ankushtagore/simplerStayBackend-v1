import { Router } from "express";
import { CaseUpdateController } from "../controllers/caseUpdateController";
import * as auth from "../middleware/auth";

const caseUpdateController = new CaseUpdateController();
const caseUpdateRoute = Router();

caseUpdateRoute.post("/", auth.validateUserToken, caseUpdateController.createCaseUpdate);
caseUpdateRoute.get("/:id", auth.validateUserToken, caseUpdateController.getCaseUpdateById);
caseUpdateRoute.put("/:id", auth.validateUserToken, caseUpdateController.updateCaseUpdate);
// caseUpdateRoute.delete("/:id", auth.validateUserToken, caseUpdateController.deleteCaseUpdate);

export default caseUpdateRoute;
