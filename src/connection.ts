import * as dotenv from "dotenv";
dotenv.config();
import {Sequelize} from "sequelize";

import { sequelizeTransforms } from 'sequelize-transforms'
import { AppLogger } from "./utils/app-logger";



export const sequelize =
    new Sequelize(process.env.DB_DATABASE_NAME, process.env.DB_USER_NAME, process.env.DB_PASSWORD, {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        dialect: "postgres",
        // dialectOptions: {
        //     ssl: {
        //     require: true, // This will help you. But you will see nwe error
        //     rejectUnauthorized: false // This line will fix new error
        //     }
        // },
        define: {
            timestamps: true,
        },
        logging: false
//   dialectOptions: {
//     ssl: {
//       require: true,
//       rejectUnauthorized: false 
//     }
//   },
    });


/* funcion for initiating Database connection */    
export const initDbConnection = async () => {
    try {
        await sequelize.authenticate();
        sequelizeTransforms(sequelize);
    } catch (e) {
        AppLogger.error("error while connecting to db",e)
        throw e;
    }
};


export const rawQuery = (query, replacements) => {
    return sequelize.query(query, replacements);
};