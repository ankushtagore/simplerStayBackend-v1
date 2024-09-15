import Joi from "joi";

export const addTerms = Joi.object({
  securityDeposit: Joi.number().min(0).required(),
  rentDueDate: Joi.date().required(),
  friendsAllowed: Joi.boolean().required(),
  maintenanceResponsibility: Joi.string().valid("Tenant", "Owner").required(),
  tenantBackgroundCheck: Joi.boolean().required(),
  propertyAccess: Joi.string().valid("Owner Only", "Owner & Tenant").required(),
  damageResponsibility: Joi.string().valid("Tenant", "Owner").required(),
});
