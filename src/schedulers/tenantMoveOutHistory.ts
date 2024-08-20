import cron from 'node-cron';
import { Op } from 'sequelize';
import { Tenant } from '../models/tenantModel';
import recordTenantHistory from '../services/propertyHistoryService';

cron.schedule('0 0 1 * *', async () => {
  const tenants = await Tenant.findAll({
    where: {
      move_out_date: { [Op.lte]: new Date() },
      status: 1 // Active tenants
    }
  });

  tenants.forEach(async (tenant) => {
    await recordTenantHistory(tenant.id);
  });
});
