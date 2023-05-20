import {Owner} from "../models/ownerModel";


export class OwnerService {
  public async createOwner(ownerData:any) {
    try {
      const owner = await Owner.create(ownerData);
      return owner;
    } catch (error) {
      throw new Error('Failed to create owner');
    }
  }

  public async getOwner(ownerId) {
    try {
      const owner = await Owner.findByPk(ownerId);
      if (!owner) {
        throw new Error('Owner not found');
      }
      return owner;
    } catch (error) {
      throw new Error('Failed to fetch owner');
    }
  }

  public async getAllOwners() {
    try {
      const owners = await Owner.findAll();
      return owners;
    } catch (error) {
      throw new Error('Failed to fetch owners');
    }
  }

  public async updateOwner(ownerId, ownerData:any) {
    try {
      const owner = await Owner.findByPk(ownerId);
      if (!owner) {
        throw new Error('Owner not found');
      }
      await owner.update(ownerData);
      return owner;
    } catch (error) {
      throw new Error('Failed to update owner');
    }
  }

  public async deleteOwner(ownerId) {
    try {
      const owner = await Owner.findByPk(ownerId);
      if (!owner) {
        throw new Error('Owner not found');
      }
      await owner.destroy();
      return { message: 'Owner deleted successfully' };
    } catch (error) {
      throw new Error('Failed to delete owner');
    }
  }
}
