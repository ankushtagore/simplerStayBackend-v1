import { TermsAndConditionsService } from "../services/termAndConditionService";

const termsAndConditionsService = new TermsAndConditionsService();

export class TermsAndConditionsController {

  public async createTermsAndConditions(req, res) {
    try {
      req.body.owner_user_id = req.user.user_id;
      const terms = await termsAndConditionsService.createTermsAndConditions(req.user.user_id, req.body);
      res.status(201).json(terms);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  public async getTermsAndConditionsById(req, res) {
    try {
      let termsId:number =  parseInt(req.params.id)
      const terms = await termsAndConditionsService.getTermsAndConditionsById(termsId, req.user);
      if (!terms) {
        return res.status(404).json({ message: 'Terms and Conditions not found' });
      }
      res.status(200).json(terms);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  public async getAllTermsAndConditions(req, res) {
    try {
      const terms = await termsAndConditionsService.getAllTermsAndConditions();
      res.status(200).json(terms);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  public async updateTermsAndConditionsById(req, res) {
    try {
      const termsId = parseInt(req.params.termsId);
      const updatedTerms = await termsAndConditionsService.updateTermsAndConditions(termsId, req.body);
      res.status(200).json(updatedTerms);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  public async deleteTermsAndConditionsById(req, res) {
    try {
      const termsId = parseInt(req.params.termsId);
      await termsAndConditionsService.deleteTermsAndConditions(termsId);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}
