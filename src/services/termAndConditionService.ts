import { TermsAndConditions } from "../models/termAndConditions";

export class TermsAndConditionsService {
  public async createTermsAndConditions(userId: number, termsData: any) {
    try {
      termsData.user_id = userId;
      const terms = await TermsAndConditions.create(termsData);
      return terms;
    } catch (error) {
      throw new Error(error);
    }
  }

  public async getTermsAndConditionsById(termsId: number, userDetails: any) {
    try {
    let ownerUserId:number 
     let terms:any
      if (userDetails.role_id ===2) {
         ownerUserId = userDetails.user_id
                     terms = await TermsAndConditions.findOne({
                        where: {owner_user_id: ownerUserId}
                     });
      }  else {
            terms = await TermsAndConditions.findByPk(termsId);
      }
      if (!terms) {
        throw new Error('Terms and Conditions not found');
      }

      return terms;
    } catch (error) {
      throw new Error(`Failed to fetch terms and conditions: ${error.message}`);
    }
  }

  public async getAllTermsAndConditions() {
    try {
      const terms = await TermsAndConditions.findAll();
      return terms;
    } catch (error) {
      throw new Error('Failed to fetch terms and conditions');
    }
  }

  public async updateTermsAndConditions(termsId: number, termsData: any) {
    try {
      const terms = await TermsAndConditions.findByPk(termsId);
      if (!terms) {
        throw new Error('Terms and Conditions not found');
      }
      await terms.update(termsData);
      return terms;
    } catch (error) {
      throw new Error('Failed to update terms and conditions');
    }
  }

  public async deleteTermsAndConditions(termsId: number) {
    try {
      const terms = await TermsAndConditions.findByPk(termsId);
      if (!terms) {
        throw new Error('Terms and Conditions not found');
      }
      await terms.destroy();
      return { message: 'Terms and Conditions deleted successfully' };
    } catch (error) {
      throw new Error('Failed to delete terms and conditions');
    }
  }
}
