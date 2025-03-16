import { NewsletterSocyLu } from "../models/Newsletter";

class NewsletterService {
  public async registerNewsletter(email: any) {
    const newsletter = await NewsletterSocyLu.create({ email });
    return newsletter;
  }
}

export default NewsletterService;
