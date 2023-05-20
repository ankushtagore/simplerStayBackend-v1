// import { bankModel } from "../models/bankModel";
// const Sequelize = require('sequelize');
// const Op = Sequelize.Op;
// import { AppLogger } from "../utils/app-logger";
// import { msg } from "../utils/message";
// export class BankService {

//     public async addBank(body: any, user: any) {
//         try {
//             AppLogger.info('Add Bank account', { body, user });
//             body.createdBy = user.uid;
//             let existBankAcc = await bankModel.findOne({
//                 where: {
//                     createdBy: user.uid,
//                     isDeleted: false
//                 }
//             });
//             if (existBankAcc)
//                 throw new Error(msg.BANK_ADDED_ALRERADY);
//             let addBank = await bankModel.create(body);
//             return addBank;
//         }
//         catch (err) {
//             AppLogger.error("error in add bank account", JSON.stringify(err));
//             throw new Error(err.message);
//         }
//     }

// }