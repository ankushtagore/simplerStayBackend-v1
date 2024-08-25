import cron from 'node-cron';
import { Op } from 'sequelize';
import { Tenant } from '../models/tenantModel';
import { Payment } from '../models/paymentModal';
// import { sequelize } from './connection';

// Schedule a task to run at midnight every day
cron.schedule('0 0 1 * *', async () => {
  console.log('Running daily rent check scheduler...');

  try {
    // Fetch all active tenants
    const tenants = await Tenant.findAll({
      where: {
        status: 1, // Active tenants
      },
      include: [{
        model: Payment,
        as: 'Payments',
      }]
    });
x
    for (const tenant of tenants) {
      const today = new Date();
      const moveInDate = new Date(tenant.move_in_date);
      const moveOutDate = new Date(tenant.move_out_date);
      const rentDueDate = new Date(moveInDate);

      // Calculate rent due date by adding lease term months to the move-in date
      rentDueDate.setMonth(rentDueDate.getMonth() + Number(tenant.lease_term));

      // Check if rent is due and not yet paid for this month
      const existingPayment = await Payment.findOne({
        where: {
          tenant_user_id: tenant.user_id,
          owner_user_id: tenant.owner_user_id,
          payment_date: {
            [Op.gte]: new Date(today.getFullYear(), today.getMonth(), 1),
            [Op.lt]: new Date(today.getFullYear(), today.getMonth() + 1, 1),
          },
        },
      });

      if (!existingPayment && today >= rentDueDate && today <= moveOutDate) {
        // Rent is due; create a payment entry
        await Payment.create({
          amount: tenant.monthly_rent,
          payment_date: today,
          description: `Monthly rent for ${today.getMonth() + 1}/${today.getFullYear()}`,
          status: 'pending',
          owner_user_id: tenant.owner_user_id,
          tenant_user_id: tenant.user_id,
          property_id: tenant.property_id,
        });

        console.log(`Rent payment created for tenant ID: ${tenant.id}`);
      }

      // Check if tenant needs to be deactivated due to move-out date
      if (today > moveOutDate) {
        await tenant.update({ status: 2 }); // Inactive status
        console.log(`Tenant ID: ${tenant.id} has been marked as inactive due to move-out.`);
      }
    }

  } catch (error) {
    console.error('Error running rent check scheduler:', error);
  }
});
