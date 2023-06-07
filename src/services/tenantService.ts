import { Tenant } from "../models/tenantModel"; // Import the Tenant model
import * as appUtils from "../utils/appUtils"
import * as helperFunction from "../utils/helperFunction"
import { msg } from "../utils/message";

// Create a service for handling CRUD operations on the Tenant model
export class TenantService {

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
      return { message: "New account created successfully!" };  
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