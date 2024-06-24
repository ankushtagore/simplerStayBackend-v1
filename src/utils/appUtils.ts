import * as constants from "./constant";
import { msg } from "./message";
import _ from 'lodash';
const bcrypt = require('bcrypt');
const moment = require('moment');

/* function for sending the error response */
export const errorRes = (res: any, error: any, errorCode: any, message = msg.BAD_REQUEST) => {
    let response = { ...constants.defaultServerResponse };
    error = _.isArray(error) ? error[0] : error;

    if (!_.isEmpty(error.message)) {
        if (error.message == 'SequelizeUniqueConstraintError: Validation error') {
            response.message = msg.DUPLICATE_VALUE;
        } else {
            response.message = error.message;
        }
    } else {
        response.message = error;
    }
    response.success = false;
    response.status = errorCode;
    response.body = _.isArray(error) ? error[0].path : { path: error.path }
    return res.status(response.status).send(response);
};

/* function for sending the success response */
export const successRes = (res: any, params: any, message: any) => {
    let response = { ...constants.defaultServerResponse };
    response.success = true;
    if (params) {
        response.body = { data: params };
    }
    response.message = message;
    response.status = <number>200;
    return res.status(response.status).send(response);
}


/** function for bcrypt the password */
export const bcryptPassword = async (myPlaintextPassword) => {
    return bcrypt.hash(myPlaintextPassword, 10);
}

// export const bcryptPassword = async (myPlaintextPassword: string, userId: string) => {
//     const saltRounds = 10;
//     const salt = await bcrypt.genSalt(saltRounds);
//     return bcrypt.hash(myPlaintextPassword + userId, salt);
// }

export const pagination = (page: number, page_size: number) => {
    if (page_size) {
        page_size = Number(page_size)
    } else {
        page_size = 10
    }
    if (page) {
        page = ((Number(page) - 1) * Number(page_size))
    } else {
        page = 0
    }
    return [page, page_size];

}


/** functon for compare the password */
export const comparePassword = async (myPlaintextPassword, hash) => {
    return bcrypt.compare(myPlaintextPassword, hash);
}
export const generateRandom = (length) => {
    let reqLen = Math.pow(10, (length - 1));
    return Math.round(reqLen + (Math.random() * reqLen * 9));
}

export const todayDate = () => {
    let today: any = new Date();
    let dd = String(today.getDate()).padStart(2, '0');
    let mm = String(today.getMonth() + 1).padStart(2, '0');
    let yyyy = today.getFullYear();
    today = mm + '/' + dd + '/' + yyyy;
    return today
}

/**************************  Function to create dynamic slots  ************************ */
export const generateSlots = (fromTime = "09:00", toTime = "18:00", slotTime = 1, breakTime = 0) => {
    let start = moment(fromTime, "HH:mm");
    let end = moment(toTime, "HH:mm");
    let slotsData = [];
    while (start.isBefore(end)) {
        let slotObj = {
            fromTime: (start).format('HH:mm'),
            toTime: (start.add(slotTime, 'minutes')).format('HH:mm'),
        }
        slotsData = [...slotsData, slotObj]
        start.add(breakTime, 'minutes');
    }
    return slotsData;
}
export const tConvertAMPMAbbrevation = (time) => {
    // Check correct time format and split into components
    time = time.toString().match(/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [time];

    if (time.length > 1) { // If time format correct
        time = time.slice(1);  // Remove full string match value
        time[5] = +time[0] < 12 ? 'AM' : 'PM'; // Set AM/PM
        time[0] = +time[0] % 12 || 12; // Adjust hours
    }
    return time.join(''); // return adjusted time or original string
}

export const camelCaseToSnakeCaseMiddleware = (req, res, next) => {
    if (req.body) {
        req.body = convertCamelCaseToSnakeCase(req.body);
    }
    next();
};

export const convertCamelCaseToSnakeCase = (obj) => {
    if (typeof obj !== 'object' || obj === null) {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(convertCamelCaseToSnakeCase);
    }

    const snakeCaseObj = {};
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            const snakeCaseKey = key.replace(/[A-Z]/g, match => `_${match.toLowerCase()}`);
            snakeCaseObj[snakeCaseKey] = convertCamelCaseToSnakeCase(value);
        }
    }
    return snakeCaseObj;
};







