import NewsletterService from "../services/newsletterService";

const newsletterServiceInstance = new NewsletterService();

// async function registerNewsletterController(req, res) {
//   try {
//     const { email } = req.body;
//     const newNewsletter = await newsletterServiceInstance.registerNewsletter(
//       email
//     );
//     res.status(201).json(newNewsletter);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// }

// export default registerNewsletterController;

// controllers/inviteController.js

export class NewsletterSocyU {
  public async createNewsletter(req, res) {
    try {
      const { email } = req.body;
      const result = await newsletterServiceInstance.registerNewsletter(email);
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

const newsletterSocyUController = new NewsletterSocyU();
export default newsletterSocyUController;
