import { sequelize } from "../connection";
import { Invites } from "../models/invitesModel";
import { Payment } from "../models/paymentModal";
import { Property } from "../models/propertyModel";
import { Tenant } from "../models/tenantModel"; // Import the Tenant model
import { User } from "../models/user";
import * as appUtils from "../utils/appUtils";
import * as helperFunction from "../utils/helperFunction";
import { msg } from "../utils/message";

// Create a service for handling CRUD operations on the Tenant model
export class TenantService {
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
            <li>Price: ${property.price}</li>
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

  public async OwnerSignUpTenant(params: any) {
    //   try {
    //   //  <ul>
    //   //       <li>Name: ${propertyData.name}</li>
    //   //       <li>Address: ${propertyData.address_line_1}, ${propertyData.address_line_2}, ${propertyData.city}, ${propertyData.state}, ${propertyData.pincode}, ${propertyData.country}</li>
    //   //       <li>Description: ${propertyData.description}</li>
    //   //       <li>Price: ${propertyData.price}</li>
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
            "price",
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
    try {
      const tenant = await Tenant.findByPk(id);
      if (!tenant) {
        throw new Error("Tenant not found");
      }
      await tenant.destroy();
    } catch (error) {
      throw new Error("Failed to delete tenant");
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
      tenant.property_id = propertyId;
      tenant.status = status;
      tenant.owner_user_id = ownerId;
      tenant.check_in_date = checkInDate;

      // Save the tenant record
      await tenant.save({ transaction });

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
}
