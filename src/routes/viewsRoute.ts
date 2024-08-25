// // routes/tenantRoutes.ts
// import express, { Request, Response } from 'express';
// import { TenantPropertyOwnerViews } from '../models/views/tenantOwnerPropertyView';

// const tenantOwnerPropertyRoute = express.Router();

// tenantOwnerPropertyRoute.get('/tenant-property-owner', async (req: Request, res: Response) => {
//   try {
//     const { owner_id, tenant_id, property_id } = req.query as {
//       owner_id?: string;
//       tenant_id?: string;
//       property_id?: string;
//     };
    
//     const conditions: { [key: string]: string | number } = {};
//     if (owner_id) {
//       conditions.owner_id = parseInt(owner_id, 10);
//     }
//     if (tenant_id) {
//       conditions.tenant_id = parseInt(tenant_id, 10);
//     }
//     if (property_id) {
//       conditions.property_id = parseInt(property_id, 10);
//     }
    
//     const results = await TenantPropertyOwnerViews.findAll();
    
//     res.json(results);
//   } catch (error) {
//     console.error('Error retrieving data:', error);
//     res.status(500).send('Error retrieving data');
//   }
// });

// export default tenantOwnerPropertyRoute;
