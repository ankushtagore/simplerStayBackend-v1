import { Tenant } from "../models/tenantModel"; // Import the Tenant model
import * as appUtils from "../utils/appUtils"
import * as helperFunction from "../utils/helperFunction"
import { msg } from "../utils/message";

// Create a service for handling CRUD operations on the Tenant model
export class TenantService {
  
  public async getTenantBySenderId(propertyId, ownerId) {
  try {
    const whereCondition = {};
    const parameters = [
      { key: 'property_id', value: propertyId },
      { key: 'owner_id', value: ownerId }
    ];

    parameters.forEach(param => {
      if (param.value) {
        whereCondition[param.key] = param.value;
      }
    });

    const tenant = await Tenant.findAll({
      where: whereCondition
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
        throw new Error('User not found');
      }
      console.log('params-------------', params.password, user)

      // Compare the provided password with the stored hashed password
      const isPasswordValid = await appUtils.comparePassword(params.password, user.password);
      if (!isPasswordValid) {
        throw new Error('Wrong password');
      }
  
      // Sign in successful
      let token = await helperFunction.generateAuthToken(user, '365d')
      return { message: 'Sign in successful!', userDetail: {name: user.name, email: user.email, token} };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  public async signUp(params: any) {
    try {
      params.email = params.email.trim();
      let tableName = Tenant;
      /******************For Hashing password **********************/
      let passwordHash = await appUtils.bcryptPassword(params.password);
      params.password = passwordHash;
      /******************check for existing email ****************************************/
      let userEmailExist = await tableName.findOne({ where: { email: params.email} });
      if (userEmailExist) {
        throw new Error(msg.EMAIL_ID_EXISTS);
      }
      await tableName.create(params);
      await helperFunction.sendEmail('a')
      return { message: "New account created successfully!" };  
    } catch (err) {
          console.log(err)
      throw new Error(err.message);
    }
  }

    public async OwnerSignUpTenant(params: any) {
    try {
    //  <ul>
    //       <li>Name: ${propertyData.name}</li>
    //       <li>Address: ${propertyData.address_line_1}, ${propertyData.address_line_2}, ${propertyData.city}, ${propertyData.state}, ${propertyData.pincode}, ${propertyData.country}</li>
    //       <li>Description: ${propertyData.description}</li>
    //       <li>Price: ${propertyData.price}</li>
    //       <li>Bedrooms: ${propertyData.bedrooms}</li>
    //       <li>Bathrooms: ${propertyData.bathrooms}</li>
    //       <li>Property Type: ${propertyData.property_type}</li>
    //       <li>Area: ${propertyData.area}</li>
    //       <li>Furnished: ${propertyData.furnished}</li>
    //       <li>Pets Allowed: ${propertyData.pets_allowed}</li>
    //       <li>Parking Available: ${propertyData.parking_available}</li>
    //     </ul>
      params.email = params.email.trim();
      let tableName = Tenant;
      /******************For Hashing password **********************/
      const emailParams = {
      to: params.email, // Tenant's email address
      subject: 'You have been added as a tenant',
      html: `
        <p>Hello,</p>
        <p>You have been added as a tenant for the property at .</p>
        <p>Property Details:</p>
 
        <p>Please click on the following link to confirm your tenancy: <a href="http://example.com/confirm-tenancy/">Confirm Tenancy</a></p>
       
        <p>Thank you,</p>
        <p>Ankush Tagore</p>
        <p>CEO</p>
        <p>+918171556685</p>


      `,
    };

      /******************check for existing email ****************************************/
      // let userEmailExist = await tableName.findOne({ where: { email: params.email} });
      // if (userEmailExist) {
      //   throw new Error(msg.EMAIL_ID_EXISTS);
      // }
      params.status = 2
      // write a logic here so the email can send to the tenant where he can add the password plus check details
      await tableName.create(params);
      await helperFunction.sendEmail(emailParams)
      
      return { message: "New account created successfully!" };  
    } catch (err) {
          console.log(err)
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
  public async getTenantById(id: number) {
    try {
      const tenant = await Tenant.findByPk(id);
      if (!tenant) {
        throw new Error("Tenant not found");
      }
      return tenant;
    } catch (error) {
      throw new Error("Failed to fetch tenant");
    }
  }

  // Update a tenant
  public async updateTenant(id: number, data: any) {
    try {
      const tenant = await Tenant.findByPk(id);
      if (!tenant) {
        throw new Error("Tenant not found");
      }
      await tenant.update(data);
      return tenant;
    } catch (error) {
      throw new Error("Failed to update tenant");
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
}