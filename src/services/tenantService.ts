import { Op } from "sequelize";
import { sequelize } from "../connection";
import { Invites } from "../models/invitesModel";
import { Payment } from "../models/paymentModal";
import { Property } from "../models/propertyModel";
import { Tenant } from "../models/tenantModel"; // Import the Tenant model
import { TenantPropertyHistory } from "../models/tenantPropertyHistory";
import { User } from "../models/user";
import * as appUtils from "../utils/appUtils";
import * as helperFunction from "../utils/helperFunction";
import { msg } from "../utils/message";
import moment from "moment";
import { TerminationRequest } from "../models/terminationRequests";
import { PropertyHistory } from "../models/propertyHistory";

// Create a service for handling CRUD operations on the Tenant model
export class TenantService {
  public async OwnerSignUpTenant(params: any) {
    //   try {
    //   //  <ul>
    //   //       <li>Name: ${propertyData.name}</li>
    //   //       <li>Address: ${propertyData.address_line_1}, ${propertyData.address_line_2}, ${propertyData.city}, ${propertyData.state}, ${propertyData.pincode}, ${propertyData.country}</li>
    //   //       <li>Description: ${propertyData.description}</li>
    //   //       <li>Price: ${propertyData.monthly_rent}</li>
    //   //       <li>Bedrooms: ${propertyData.bedrooms}</li>
    //   //       <li>Bathrooms: ${propertyData.bathrooms}</li>
    //   //       <li>Property Type: ${propertyData.property_type}</li>
    //   //       <li>Area: ${propertyData.area}</li>
    //   //       <li>Furnished: ${propertyData.furnished}</li>
    //   //       <li>Pets Allowed: ${propertyData.pets_allowed}</li>
    //   //       <li>Parking Available: ${propertyData.parking_available}</li>
    //   //     </ul>
    //     params.email = params.email.trim();
    //     let tableName = Tenant;
    //     /******************For Hashing password **********************/
    //     const emailParams = {
    //     to: params.email, // Tenant's email address
    //     subject: 'You have been added as a tenant',
    //     html: `
    //       <p>Hello,</p>
    //       <p>You have been added as a tenant for the property at .</p>
    //       <p>Property Details:</p>
    //       <p>Please click on the following link to confirm your tenancy: <a href="http://example.com/confirm-tenancy/">Confirm Tenancy</a></p>
    //       <p>Thank you,</p>
    //       <p>Ankush Tagore</p>
    //       <p>CEO</p>
    //       <p>+918171556685</p>
    //     `,
    //   };
    //     /******************check for existing email ****************************************/
    //     // let userEmailExist = await tableName.findOne({ where: { email: params.email} });
    //     // if (userEmailExist) {
    //     //   throw new Error(msg.EMAIL_ID_EXISTS);
    //     // }
    //     params.status = 2
    //     // write a logic here so the email can send to the tenant where he can add the password plus check details
    //     await tableName.create(params);
    //     await helperFunction.sendEmail(emailParams)
    //     return { message: "New account created successfully!" };
    //   } catch (err) {
    //         console.log(err)
    //     throw new Error(err.message);
    //   }
  }

  public async getTenantBySenderId(userId) {
    try {
      const whereCondition = {};
      const parameters = [
        { key: "owner_user_id", value: userId }, // all connection fk are userid
      ];

      parameters.forEach((param) => {
        if (param.value) {
          whereCondition[param.key] = param.value;
        }
      });

      const tenant = await Tenant.findAll({
        where: whereCondition,
      });

      if (!tenant || tenant.length === 0) {
        throw new Error("tenant not found");
      }

      return tenant;
    } catch (error) {
      throw new Error("Failed to fetch tenants" + error.message);
    }
  }

  // Create a new tenant
  public async signIn(params: any) {
    try {
      params.email = params.email.trim();
      // Check if user exists with the provided email
      const user = await Tenant.findOne({ where: { email: params.email } });
      if (!user) {
        throw new Error("User not found");
      }
      // Compare the provided password with the stored hashed password
      const isPasswordValid = await appUtils.comparePassword(
        params.password,
        user.password
      );
      if (!isPasswordValid) {
        throw new Error("Wrong Email or Password");
      }

      // Sign in successful
      let token = await helperFunction.generateAuthToken(user, "365d");
      return {
        message: "Sign in successful!",
        userDetail: { name: user.name, email: user.email, token },
      };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  public async addTenantDetails(params: any) {
    try {
      let tableName = Tenant;
      let userExist = await tableName.findOne({
        where: { user_id: params.user_id },
      });
      await tableName.create(params);
      // await helperFunction.sendEmail('a')
      return { message: "New account created successfully!" };
    } catch (err) {
      console.log(err);
      throw new Error(err.message);
    }
  }

  // this api is for invitation handle suppose an owner is inviting a tenant to his property.
  public async inviteTenant(params: any) {
    try {
      const { tenant_id, property_id, status } = params;

      // Update the tenant status to inactive for the property
      await Tenant.update(
        { status },
        { where: { id: tenant_id, property_id } }
      );

      // Fetch tenant and property details for the email
      const tenant = await Tenant.findByPk(tenant_id);
      if (!tenant) {
        throw new Error("Tenant not found");
      }
      const property = await Property.findByPk(property_id);
      if (!property) {
        throw new Error("Property not found");
      }

      // Prepare email content
      const emailParams = {
        to: tenant.email,
        subject: "Invitation to Confirm Tenancy",
        html: `
          <p>Hello ${tenant.name},</p>
          <p>You have been invited to confirm your tenancy for the following property:</p>
          <ul>
            <li>Address: ${property.address_line_1}, ${property.city}, ${
          property.state
        }, ${property.pincode}</li>
            <li>Description: ${property.description}</li>
            <li>Price: ${property.monthly_rent}</li>
            <li>Bedrooms: ${property.bedrooms}</li>
            <li>Bathrooms: ${property.bathrooms}</li>
            <li>Area: ${property.area}</li>
            <li>Furnished: ${property.furnished ? "Yes" : "No"}</li>
            <li>Pets Allowed: ${property.pets_allowed ? "Yes" : "No"}</li>
            <li>Parking Available: ${
              property.parking_available ? "Yes" : "No"
            }</li>
          </ul>
          <p>Please click on the following link to confirm your tenancy: <a href="http://example.com/confirm-tenancy/${property_id}">Confirm Tenancy</a></p>
          <p>Thank you,</p>
          <p>Ankush Tagore</p>
          <p>CEO</p>
          <p>+918171556685</p>
        `,
      };

      // Send email
      await helperFunction.sendEmail(emailParams);

      return { message: "Tenant invited successfully!" };
    } catch (err) {
      throw new Error(err.message);
    }
  }
  // Get all tenants
  public async getAllTenants() {
    try {
      const tenants = await Tenant.findAll();
      return tenants;
    } catch (error) {
      throw new Error("Failed to fetch tenants");
    }
  }

  // Get a specific tenant by ID
  public async getTenantByUserId(userId: number) {
    try {
      const tenant = await Tenant.findOne({
        where: { user_id: userId },
        order: [["createdAt", "DESC"]],
      });
      if (!tenant) {
        throw new Error("Tenant not found");
      }
      return tenant;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  public async getTenantById(userId: number) {
    try {
      // Fetch tenant details
      const tenantWithProperty = await Tenant.findOne({
        where: { id: userId },
      });

      if (tenantWithProperty) {
        // Extract the property_id from the tenant data
        const { property_id } = tenantWithProperty;

        // Fetch property data with specific fields
        const propertyData = await Property.findOne({
          where: { id: property_id },
          attributes: [
            "description",
            "name",
            "address_line_1",
            "property_type",
            "monthly_rent",
          ],
        });

        if (propertyData) {
          // Add the property data to the tenant object
          tenantWithProperty.setDataValue("propertyData", propertyData);

          return tenantWithProperty;
        } else {
          // console.log('No property found with the provided property ID.');
          return null;
        }
      } else {
        // console.log('No tenant found with the provided user ID.');
        return null;
      }
    } catch (error) {
      throw new Error(`Failed to fetch tenant: ${error.message}`);
    }
  }

  // Update a tenant
  public async upsertTenant(userId: number, tenantData: any) {
    try {
      // Check if the tenant exists with the given user_id
      const existingTenant = await Tenant.findOne({
        where: { user_id: userId },
      });
      const tenantDetails = tenantData;
      tenantDetails.profile_image = tenantData.image_url;
      delete tenantDetails.image_url;

      // Fetch the user associated with the tenant
      const user = await User.findOne({ where: { id: userId } });

      if (!user) {
        throw new Error("User not found");
      }

      if (existingTenant) {
        // Update the existing tenant's details
        await existingTenant.update(tenantDetails);

        // Update user data (ensure where condition is specified)
        await User.update(tenantData, { where: { id: userId } });

        return { message: "Tenant and user details updated successfully!" };
      } else {
        // Create a new tenant
        const newTenant = await Tenant.create({
          ...tenantData,
          user_id: userId,
        });

        // Update user data (ensure where condition is specified)
        await User.update(tenantData, { where: { id: userId } });

        return {
          message: "New tenant created and user updated successfully!",
          tenant: newTenant,
        };
      }
    } catch (error) {
      console.error("Error in upsertTenant:", error);
      throw new Error("Failed to update or create tenant and user.");
    }
  }

  // Delete a tenant
  public async deleteTenant(id: number) {
    const transaction = await sequelize.transaction(); // Start a transaction
    try {
      // Find the tenant by ID, including related data needed for history
      const tenant = await Tenant.findByPk(id, {
        include: [
          {
            model: Property,
            attributes: [
              "id",
              "name",
              "address_line_1",
              "city",
              "owner_user_id",
            ], // Include owner info
          },
        ],
        transaction,
      });

      if (!tenant) {
        throw new Error("Tenant not found");
      }

      // Check if the tenant has an active tenancy
      if (tenant.property_id) {
        // Log the tenancy in the PropertyHistory table before deleting
        await PropertyHistory.create(
          {
            property_id: tenant.property_id,
            tenant_user_id: tenant.user_id,
            owner_user_id: tenant.Property.owner_user_id, // Assuming owner is linked to the property
            move_in_date: tenant.move_in_date, // Log the move-in date
            move_out_date: new Date(), // Set the current date as move-out date
            rent_status: "terminated", // Mark rent status as terminated (adjust based on your business logic)
            outstanding_amount: 0, // Adjust based on any outstanding amount
            rent_paid: tenant.monthly_rent, // Log the rent paid
            property_condition: "Unknown", // Optionally update with actual property condition
            status: "terminated", // Mark the tenancy status as terminated
            notes: "Tenant deleted by owner", // Provide additional context
          },
          { transaction }
        );
      }

      // Soft-delete the tenant by updating the status
      await tenant.update(
        {
          status: 3, // Assuming status '3' means deleted
          property_id: null, // Remove association with property
          move_in_date: null,
          move_out_date: null,
          monthly_rent: null,
          lease_term: null,
          // Clear other tenancy-specific fields if they exist
        },
        { transaction }
      );

      // Handle associated invites by marking them as 'cancelled' or appropriate status
      await Invites.update(
        { status: "cancelled" },
        {
          where: { receiver_id: tenant.user_id },
          transaction,
        }
      );

      // Handle associated payments
      await Payment.update(
        { status: "cancelled" },
        {
          where: {
            tenant_user_id: tenant.user_id,
            status: { [Op.in]: ["pending", "initiated"] }, // Update only relevant statuses
          },
          transaction,
        }
      );

      // Commit the transaction
      await transaction.commit();

      return { message: "Tenant deleted successfully" };
    } catch (error) {
      // Rollback the transaction in case of error
      await transaction.rollback();
      throw new Error("Failed to delete tenant: " + error.message);
    }
  }

  public async updateTenantProperty(
    userId: number,
    propertyId: number,
    ownerId: number,
    status: any,
    checkInDate: any
  ) {
    const transaction = await sequelize.transaction(); // Start a transaction
    try {
      // Find the tenant by user_id
      const tenant = await Tenant.findOne({
        where: { user_id: userId },
        transaction,
      });
      if (!tenant) {
        throw new Error("Tenant not found");
      }

      // Update tenant's property_id, status, and owner_user_id
      if (status === 1) {
        tenant.property_id = propertyId;
        tenant.status = status;
        tenant.owner_user_id = ownerId;
        tenant.move_in_date = checkInDate;

        await tenant.save({ transaction });
      }

      // Save the tenant record
      // Find the invite by receiver_id (userId), property_id, and sender_id (ownerId)
      const invite = await Invites.findOne({
        where: {
          receiver_id: userId,
          property_id: propertyId,
          sender_id: ownerId,
        },
        transaction,
      });

      if (!invite) {
        throw new Error("Invite not found");
      }

      // Update the status of the invite
      invite.status = status === 1 ? "accepted" : "rejected"; // Assuming '1' is for accepted and other values for declined
      await invite.save({ transaction });

      // Commit the transaction
      await transaction.commit();

      return {
        message: "Tenant's property and status updated successfully!",
        status: status === 1 ? "accepted" : "rejected",
        tenant,
      };
    } catch (error) {
      // Rollback the transaction in case of error
      await transaction.rollback();
      throw new Error(
        "Failed to update tenant's property and status: " + error.message
      );
    }
  }

  public async getTenantDetails(tenantId: number) {
    try {
      const tenantDetails = await Tenant.findOne({
        where: { id: tenantId },
        include: [
          {
            model: User,
            as: "TenantUser",
            attributes: ["id", "name", "email", "phone_number"], // Fetch specific user details
          },
          {
            model: User,
            as: "OwnerUser",
            attributes: ["id", "name", "email"], // Fetch specific owner details
          },
          {
            model: Property,
            attributes: ["id", "name", "address_line_1", "city"], // Fetch specific property details
          },
          {
            model: Payment,
            as: "Payments",
            attributes: ["id", "amount", "payment_date"], // Optional: Fetch related payment details
          },
        ],
      });

      if (!tenantDetails) {
        throw new Error("Tenant not found");
      }

      return tenantDetails;
    } catch (error) {
      console.error("Error fetching tenant details:", error.message);
      throw new Error(error.message);
    }
  }
  // Tenant responds to owner's termination request
  public async tenantRespondsToTermination(
    tenantUserId: number,
    terminationRequestId: number,
    action: "approve" | "reject"
  ) {
    const transaction = await sequelize.transaction();
    try {
      // Find the termination request
      const terminationRequest = await TerminationRequest.findByPk(
        terminationRequestId,
        { transaction }
      );

      if (!terminationRequest) {
        throw new Error("Termination request not found.");
      }

      // Fetch the tenant details
      const tenant = await Tenant.findOne({
        where: {
          user_id: tenantUserId,
          property_id: terminationRequest.property_id, // Check if tenant is associated with this property
        },
        transaction,
      });

      if (!tenant) {
        throw new Error(
          "You do not have permission to respond to this request."
        );
      }

      // If the termination request is already processed
      if (terminationRequest.status !== "pending") {
        throw new Error("Termination request has already been responded to.");
      }

      // Update the status of the termination request based on tenant's response
      terminationRequest.status =
        action === "approve" ? "approved" : "rejected";
      terminationRequest.responded_at = moment().toDate();
      await terminationRequest.save({ transaction });

      if (action === "approve") {
        // Approve the request and handle the move-out process
        const moveOutDate = moment().toDate();
        const propertyId = tenant.property_id;
        // Fetch the property and mark it as unoccupied
        const property = await Property.findByPk(propertyId, { transaction });
        if (property) {
          property.is_occupied = false;
          await property.save({ transaction });
        }

        // Log the move-out in the PropertyHistory
        await PropertyHistory.create(
          {
            property_id: propertyId,
            tenant_user_id: tenant.user_id,
            owner_user_id: property?.user_id || null, // Use user_id (owner) from the property model
            move_in_date: tenant.move_in_date,
            move_out_date: moveOutDate,
            rent_status: "paid", // Adjust rent logic as needed
            outstanding_amount: 0, // Adjust as needed
            rent_paid: 10000, // Example value, adjust as needed
            property_condition: "Good", // Adjust as needed based on inspections
            status: "completed", // Mark the tenancy as completed
            notes: "Tenant has moved out after approval.",
          },
          { transaction }
        );

        tenant.move_out_date = moveOutDate;
        tenant.property_id = null; // Tenant is no longer associated with the property
        tenant.owner_user_id = null; // Tenant is no longer associated with the property
        await tenant.save({ transaction });
      }

      await transaction.commit();
      return {
        message: `Termination request has been ${terminationRequest.status}.`,
      };
    } catch (error) {
      await transaction.rollback();
      throw new Error(error.message);
    }
  }

  // Owner approves or rejects termination request
  public async ownerRespondsToTermination(
    ownerUserId: number,
    terminationRequestId: number,
    action: "approve" | "reject"
  ) {
    const transaction = await sequelize.transaction();
    try {
      const terminationRequest = await TerminationRequest.findByPk(
        terminationRequestId,
        { transaction }
      );

      if (!terminationRequest) {
        throw new Error("Termination request not found.");
      }
      // Check if the owner has permission to respond to the termination
      const property = await Property.findOne({
        where: {
          id: terminationRequest.property_id,
          user_id: ownerUserId, // Validate that the owner owns the property
        },
        transaction,
      });

      if (!property) {
        throw new Error(
          "You do not have permission to respond to this termination request."
        );
      }

      // Check if the request has already been processed
      if (terminationRequest.status !== "pending") {
        throw new Error("Termination request has already been responded to.");
      }

      // Update the termination request status
      terminationRequest.status =
        action === "approve" ? "approved" : "rejected";
      terminationRequest.responded_at = moment().toDate();
      await terminationRequest.save({ transaction });

      if (action === "approve") {
        const tenant = await Tenant.findOne({
          where: { user_id: terminationRequest.initiated_by_user_id },
          transaction,
        });

        if (!tenant) {
          throw new Error("Associated tenant not found.");
        }

        // Approve the termination and handle the move-out process
        const moveOutDate = moment().toDate();
        tenant.move_out_date = moveOutDate;
        tenant.property_id = null;
        await tenant.save({ transaction });

        property.is_occupied = false;
        await property.save({ transaction });

        // Log PropertyHistory
        await PropertyHistory.create(
          {
            property_id: property.id,
            tenant_user_id: tenant.user_id,
            owner_user_id: ownerUserId,
            move_in_date: tenant.move_in_date,
            move_out_date: moveOutDate,
            rent_status: "paid", // Adjust as needed
            outstanding_amount: 0,
            rent_paid: 12000, // Example value, adjust as needed
            property_condition: "Good", // Adjust as needed
            status: "completed",
            notes: "Owner approved the termination request.",
          },
          { transaction }
        );
      }

      await transaction.commit();
      return {
        message: `Termination request has been ${terminationRequest.status}.`,
      };
    } catch (error) {
      await transaction.rollback();
      throw new Error(error.message);
    }
  }

  public async initiateTermination({ userId, propertyId, role, tenantUserId }) {
    const transaction = await sequelize.transaction();
    try {
      const searchTermination = {
        property_id: propertyId,
      };

      const payloadTermination = {
        property_id: propertyId,
        initiated_by_user_id: userId,
        initiated_by_role: role,
        status: "pending",
        requested_at: moment().toDate(),
      };

      if (tenantUserId) {
        searchTermination["user_id"] = tenantUserId;
        payloadTermination["initiated_to_user_id"] = tenantUserId;
      }
      // Check if the property exists
      const property = await Property.findByPk(propertyId, { transaction });
      if (!property) {
        throw new Error("Property not found.");
      }

      // Role-based logic
      let tenant;
      if (role === "tenant") {
        // For tenant: Check if the tenant is linked to the property with an active tenancy
        tenant = await Tenant.findOne({
          where: {
            user_id: userId, // Tenant's ID from the token
            property_id: propertyId,
            move_out_date: null, // Active tenancy
          },
          transaction,
        });

        if (!tenant) {
          throw new Error("No active tenancy found for this tenant.");
        }

        // Check if there's already a pending termination request by this tenant
        const existingRequest = await TerminationRequest.findOne({
          where: {
            property_id: propertyId,
            initiated_by_user_id: userId,
            status: "pending",
          },
          transaction,
        });

        if (existingRequest) {
          throw new Error("A termination request is already pending.");
        }
      } else if (role === "owner") {
        // For owner: Find the tenant currently renting the property
        tenant = await Tenant.findOne({
          where: searchTermination,
          transaction,
        });

        if (!tenant) {
          throw new Error("No active tenancy found for this property.");
        }

        // Check if there's already a pending termination request by the owner
        const existingRequest = await TerminationRequest.findOne({
          where: {
            property_id: propertyId,
            initiated_by_user_id: userId,
            status: "pending",
          },
          transaction,
        });

        if (existingRequest) {
          throw new Error("A termination request is already pending.");
        }
      }

      // Create a termination request
      const terminationRequest = await TerminationRequest.create(
        {
          ...payloadTermination, // Spread the payloadTermination object
        },
        { transaction }
      );

      await transaction.commit();
      return {
        message: "Termination request initiated successfully.",
        terminationRequest,
      };
    } catch (error) {
      await transaction.rollback();
      throw new Error(error.message);
    }
  }

  public async getTerminationRequestsForProperty(propertyId: number) {
    return TerminationRequest.findAll({
      where: {
        property_id: propertyId,
        status: "pending", // Fetch only pending requests
      },
      include: [
        {
          model: User, // Use the User model
          attributes: ["id", "name"], // Fetch the user's ID and name
          as: "Initiator", // Alias to refer to the tenant role in this case
        },
      ],
      attributes: [
        "id",
        "requested_at",
        "status",
        "initiated_by_user_id",
        "initiated_by_role",
      ], // Include additional fields for context
    });
  }

  // Fetch all termination requests for a specific tenant
  public async getTerminationRequestsForTenant(tenantUserId: any) {
    return TerminationRequest.findAll({
      where: {
        initiated_by_user_id: tenantUserId,
      },
    });
  }

  public async getTerminationRequestsForOwner(ownerUserId: number) {
    return TerminationRequest.findAll({
      where: {
        status: "pending", // Fetch only pending requests
      },
      include: [
        {
          model: Property, // Fetch related properties
          attributes: ["id", "name", "address_line_1"], // Fetch required property fields
          where: { user_id: ownerUserId }, // Ensure that the properties belong to the owner
        },
        {
          model: User, // Use the User model to fetch the user who initiated the request
          attributes: ["id", "name"], // Fetch the user's ID and name
          as: "Initiator", // Alias for clarity
        },
      ],
      attributes: ["id", "requested_at", "status", "initiated_by_user_id"], // Include additional fields for context
    });
  }
}
