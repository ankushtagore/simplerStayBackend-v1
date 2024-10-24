import { Payment } from "../models/paymentModal";
import { PropertyHistory } from "../models/propertyHistory";
import { Tenant } from "../models/tenantModel";

async function recordTenantHistory(tenantId: number) {
  const tenant = await Tenant.findByPk(tenantId);
  if (!tenant) return;

  const payments = await Payment.findAll({
    where: { tenant_user_id: tenant.user_id, status: "pending" },
  });

  // Calculate outstanding amount
  const outstandingAmount = payments.reduce(
    (sum, payment) => sum + parseFloat(payment.amount_due),
    0
  );

  await PropertyHistory.create({
    property_id: tenant.property_id,
    tenant_user_id: tenant.user_id,
    move_in_date: tenant.move_in_date,
    move_out_date: tenant.move_out_date || new Date(),
    rent_status: outstandingAmount > 0 ? "pending" : "paid",
    outstanding_amount: outstandingAmount,
  });

  // Optionally update tenant record
  await Tenant.update({ status: 2 }, { where: { id: tenantId } });
}

export default recordTenantHistory;
