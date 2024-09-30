import { CaseUpdate } from "../models/caseUpdateModel";
import { LegalServices } from "../models/legalServicesModel";
import { User } from "../models/user";

interface CaseUpdateData {
  case_id: number;
  user_id: number;
  user_type: "tenant" | "owner" | "legal_team";
  type: "comment" | "document";
  comment?: string;
  images?: string[];
  title?: string;
  status?: "pending" | "review" | "resolved" | "rejected";
}

export class CaseUpdateService {
  public async createCaseUpdate(data: CaseUpdateData) {
    try {
      const caseUpdate = await CaseUpdate.create(data);
      return caseUpdate;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async getCaseUpdateById(id: number) {
    try {
      const caseUpdate = CaseUpdate.findAll({
        where: {
          case_id: id,
        },
      });

      return caseUpdate;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async updateCaseUpdate(id: number, data: Partial<CaseUpdateData>) {
    try {
      const caseUpdate = await CaseUpdate.update(data, {
        where: { id },
        returning: true,
      });
      return caseUpdate[1][0]; // returns the updated object
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  public async deleteCaseUpdate(id: number) {
    try {
      const result = await CaseUpdate.destroy({ where: { id } });
      return result; // returns 1 if successful, 0 if not found
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}
