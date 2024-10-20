Payment System Documentation
Table of Contents
Introduction
System Architecture
Data Models
PaymentRequest
Payment
PaymentTransaction
PaymentStatus
FinancialSummary
Design Decisions
Handling Payment Status
Option 1: PaymentStatus Table
Option 2: Status Field in Payment Table
Option 3: Hybrid Approach
Migration Strategy
Creating Migrations
Applying Migrations
Service Functions
updatePaymentStatus
Error Handling and Debugging
Common Errors
Solutions
Best Practices
Conclusion
Appendix
Model Definitions
Migration Files
Introduction
This document provides a comprehensive overview of the payment system within our application. It covers the data models, design decisions, migration strategies, service functions, error handling, and best practices. The goal is to enable developers and stakeholders to understand the payment system's architecture, how it works, and how to maintain or extend it.

System Architecture
The payment system is designed to handle:

Payment Requests from tenants.
Payments associated with properties and users.
Payment Transactions that record individual payment actions.
Payment Statuses to track the lifecycle of payments.
Financial Summaries for reporting and analytics.
The system ensures accurate tracking of payments, supports auditing, and provides flexibility for future enhancements.

Data Models
PaymentRequest
Represents a tenant's request to make a payment.

Fields:

id
tenant_user_id
property_id
owner_user_id
requested_amount
description
payment_mode (e.g., 'cash', 'upi', 'card')
status (e.g., 'initiated', 'approved', 'rejected')
created_at
updated_at
Associations:

Belongs to User (tenant).
Belongs to User (owner).
Belongs to Property.
Payment
Represents the overall payment obligation.

Fields:

id
tenant_user_id
property_id
owner_user_id
amount_due
total_paid
balance
due_date
description
payment_mode
status (e.g., 'initiated', 'partial', 'paid', 'overdue')
created_at
updated_at
Associations:

Belongs to Property.
Belongs to User (tenant).
Belongs to User (owner).
Has many PaymentTransactions.
Has many PaymentStatuses (if using the PaymentStatus table).
PaymentTransaction
Records individual transactions linked to a Payment.

Fields:

id
payment_id
payment_request_id
amount
transaction_date
description
status (e.g., 'pending', 'completed', 'failed', 'reversed')
created_at
updated_at
Associations:

Belongs to Payment.
Belongs to PaymentRequest.
PaymentStatus
Tracks the status changes of a Payment.

Fields:

id
payment_id
status (e.g., 'initiated', 'partial', 'paid', 'overdue')
updated_at
Associations:

Belongs to Payment.
FinancialSummary
Aggregates financial data for reporting.

Fields:

id
tenant_user_id
property_id
owner_user_id
total_amount_due
total_amount_paid
total_balance
created_at
updated_at
Associations:

Belongs to Tenant (via tenant_user_id).
Belongs to Property.
Design Decisions
Handling Payment Status
Managing payment statuses is crucial for tracking the lifecycle of payments. There are three main approaches:

Option 1: PaymentStatus Table
Description: Use a separate PaymentStatus table to record each status change.
Pros:
Maintains a complete history of status changes (audit trail).
Useful for compliance and detailed reporting.
Cons:
Requires additional joins in queries.
Increases complexity.
Option 2: Status Field in Payment Table
Description: Add a status field directly to the Payment table.
Pros:
Simplifies the data model.
Improves query performance (no joins required).
Cons:
Loses historical data of status changes.
Less flexible for complex workflows.
Option 3: Hybrid Approach
Description: Combine both methods by adding a status field to the Payment table and keeping the PaymentStatus table.
Pros:
Immediate access to current status.
Maintains historical records for auditing.
Cons:
Slightly more complex than Option 2.
Requires careful synchronization between the Payment and PaymentStatus tables.
Decision: Based on the need for both performance and historical tracking, the Hybrid Approach is implemented.

Migration Strategy
Creating Migrations
Use Sequelize CLI to generate migrations for creating or modifying tables.

Example:

bash
Copy code
npx sequelize-cli migration:generate --name create-payments-table
Applying Migrations
Run migrations to apply schema changes to the database.

bash
Copy code
npx sequelize-cli db:migrate
Important: Ensure migrations are applied in the correct order to avoid dependency issues.

Service Functions
updatePaymentStatus
Handles the approval of a payment request and updates the payment status accordingly.

Function Overview
Inputs:
requestId: ID of the payment request to approve.
ownerUserId: ID of the owner approving the request.
Process:
Begin a transaction.
Fetch the PaymentRequest and validate it.
Check for an existing Payment with a balance greater than zero.
If found:
Update total_paid and balance.
Update status in Payment.
Create a PaymentTransaction.
Log the status change in PaymentStatus.
If not found:
Create a new Payment (advance payment).
Create a PaymentTransaction.
Log the status change in PaymentStatus.
Update the PaymentRequest status to 'approved'.
Commit the transaction.
Outputs:
Returns the updated PaymentRequest.
Key Code Snippets
typescript
Copy code
// Update Payment
payment.total_paid = newTotalPaid.toFixed(2);
payment.balance = newBalance.toFixed(2);
payment.status = newBalance === 0 ? "paid" : "partial";
await payment.save({ transaction });

// Log Status Change
await PaymentStatus.create(
{
payment_id: payment.id,
status: payment.status,
updated_at: moment().toDate(),
},
{ transaction }
);

// Create PaymentTransaction
await PaymentTransaction.create(
{
payment_id: payment.id,
payment_request_id: paymentRequest.id,
amount: paymentAmount.toFixed(2),
transaction_date: moment().toDate(),
description: paymentRequest.description || "Payment approved by owner",
status: "completed",
},
{ transaction }
);
Error Handling and Debugging
Common Errors
relation "Payments" does not exist:

Cause: Incorrect table naming due to case sensitivity in PostgreSQL.
Solution: Ensure table names are lowercase and consistent across models and migrations.
Foreign Key Constraint Errors:

Cause: Missing unique constraints on referenced columns.
Solution: Add unique constraints to columns referenced by foreign keys.
Solutions
Table Naming:

Always use lowercase table names in models and migrations.

Example:

javascript
Copy code
// Correct table name
tableName: "payments",
Adding Unique Constraints:

Create migrations to add unique constraints.

bash
Copy code
npx sequelize-cli migration:generate --name add-unique-constraint-to-tenants-user_id
Update migration file:

javascript
Copy code
await queryInterface.addConstraint('tenants', {
fields: ['user_id'],
type: 'unique',
name: 'unique_tenant_user_id',
});
Dropping Tables:

Use migrations to drop unnecessary tables.

bash
Copy code
npx sequelize-cli migration:generate --name drop-payment-transactions-table
Update migration file:

javascript
Copy code
await queryInterface.dropTable('payment_transactions');
Restart Application:

After making changes, restart the Node.js server to clear caches.
Best Practices
Consistent Naming Conventions:

Use lowercase for table names to avoid case sensitivity issues.
Follow a consistent naming convention for fields and models.
Use Transactions:

Wrap database operations in transactions to ensure data integrity.
Migrations:

Apply migrations in the correct order.
Keep migration files organized and descriptive.
Model Associations:

Define associations explicitly in models.
Use foreignKey and as options to clarify relationships.
Error Handling:

Catch and handle errors gracefully.
Provide meaningful error messages.
Testing:

Test service functions thoroughly.
Use unit tests to validate logic.
Documentation:

Keep the documentation up to date.
Document any changes in the data model or business logic.
Conclusion
The payment system is a critical component of the application, designed to handle various payment-related operations efficiently and accurately. By adopting the hybrid approach for managing payment statuses, we balance performance with the need for historical tracking.

Developers should follow the best practices outlined in this document to maintain and extend the payment system effectively. Understanding the data models, migration strategies, and service functions is essential for ensuring the system's reliability and scalability.

Appendix
Model Definitions
PaymentRequest Model
javascript
Copy code
export const PaymentRequest = sequelize.define(
"PaymentRequest",
{
id: { /_ ... _/ },
tenant_user_id: { /_ ... _/ },
property_id: { /_ ... _/ },
owner_user_id: { /_ ... _/ },
requested_amount: { /_ ... _/ },
description: { /_ ... _/ },
payment_mode: { /_ ... _/ },
status: { /_ ... _/ },
created_at: { /_ ... _/ },
updated_at: { /_ ... _/ },
},
{
tableName: "payment_requests",
timestamps: true,
paranoid: true,
}
);
Payment Model
javascript
Copy code
export const Payment = sequelize.define(
"Payment",
{
id: { /_ ... _/ },
tenant_user_id: { /_ ... _/ },
property_id: { /_ ... _/ },
owner_user_id: { /_ ... _/ },
amount_due: { /_ ... _/ },
total_paid: { /_ ... _/ },
balance: { /_ ... _/ },
due_date: { /_ ... _/ },
description: { /_ ... _/ },
payment_mode: { /_ ... _/ },
status: {
type: DataTypes.STRING,
allowNull: false,
defaultValue: "initiated",
validate: {
isIn: [["initiated", "partial", "paid", "overdue"]],
},
},
created_at: { /_ ... _/ },
updated_at: { /_ ... _/ },
},
{
tableName: "payments",
timestamps: true,
paranoid: true,
}
);
PaymentTransaction Model
javascript
Copy code
export const PaymentTransaction = sequelize.define(
"PaymentTransaction",
{
id: { /_ ... _/ },
payment_id: { /_ ... _/ },
payment_request_id: { /_ ... _/ },
amount: { /_ ... _/ },
transaction_date: { /_ ... _/ },
description: { /_ ... _/ },
status: {
type: DataTypes.STRING,
allowNull: false,
defaultValue: "completed",
validate: {
isIn: [["pending", "completed", "failed", "reversed"]],
},
},
created_at: { /_ ... _/ },
updated_at: { /_ ... _/ },
},
{
tableName: "payment_transactions",
timestamps: true,
paranoid: true,
}
);
PaymentStatus Model
javascript
Copy code
export const PaymentStatus = sequelize.define(
"PaymentStatus",
{
id: { /_ ... _/ },
payment_id: { /_ ... _/ },
status: { /_ ... _/ },
updated_at: { /_ ... _/ },
},
{
tableName: "payment_statuses",
timestamps: false,
}
);
Migration Files
Create Payments Table
javascript
Copy code
module.exports = {
up: async (queryInterface, Sequelize) => {
await queryInterface.createTable("payments", {
id: { /_ ... _/ },
tenant_user_id: { /_ ... _/ },
property_id: { /_ ... _/ },
owner_user_id: { /_ ... _/ },
amount_due: { /_ ... _/ },
total_paid: { /_ ... _/ },
balance: { /_ ... _/ },
due_date: { /_ ... _/ },
description: { /_ ... _/ },
payment_mode: { /_ ... _/ },
status: { /_ ... _/ },
created_at: { /_ ... _/ },
updated_at: { /_ ... _/ },
});
},
down: async (queryInterface) => {
await queryInterface.dropTable("payments");
},
};
Add Status to PaymentTransactions
javascript
Copy code
module.exports = {
up: async (queryInterface, Sequelize) => {
await queryInterface.addColumn("payment_transactions", "status", {
type: Sequelize.STRING,
allowNull: false,
defaultValue: "completed",
});
},
down: async (queryInterface, Sequelize) => {
await queryInterface.removeColumn("payment_transactions", "status");
},
};
Drop PaymentStatus Table (If Not Needed)
javascript
Copy code
module.exports = {
up: async (queryInterface, Sequelize) => {
await queryInterface.dropTable("payment_statuses");
},
down: async (queryInterface, Sequelize) => {
await queryInterface.createTable("payment_statuses", {
id: { /_ ... _/ },
payment_id: { /_ ... _/ },
status: { /_ ... _/ },
updated_at: { /_ ... _/ },
});
},
};
