import * as constants from '../utils/constant'
import { msg } from "../utils/message";
import jwt from 'jsonwebtoken';
import { User } from '../models/user';
import { legalServices } from '../models/legalServicesModel';

export const validateAdminToken = async (req, res, next) => {

    let response = { ...constants.defaultServerResponse };

    try {
        if (!req.headers.authorization) {
            throw new Error(msg.TOKEN_MISSING);
        }
        const token = req.headers.authorization;
        console.log(token)
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        console.log(decoded, "decoded")
        let payload = {

            uid: decoded.id,
            role: decoded.role
        }
        if (payload.role != constants.ROLE.admin) {
            response.status = 401;

            response.message = "unAuthorized Access"

            return res.status(response.status).send(response);
        }

        req.user = payload;

        let isUserExist = await legalServices.findOne(req.user)
        if (!isUserExist) {
            response.status = 401;
            response.message = "User has been deleted please contact admin"
            return res.status(response.status).send(response);
        }
        return next();
    } catch (error) {

        response.message = error.message;

        response.status = 401;

    }

    return res.status(response.status).send(response)
}

export const validateUserToken = async (req, res, next) => {
    // return next()
    let response = { ...constants.defaultServerResponse };
    try {
        if (!req.headers.authorization) {
            throw new Error(msg.TOKEN_MISSING);
        }
        const token = req.headers.authorization; 
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        let payload = {

            user_id: decoded.id

        }
        req.user = payload;

        let isUserExist = await User.findOne(req.user)

        if (!isUserExist) {
            response.status = 401;
            response.message = "User has been deleted please contact admin"

            return res.status(response.status).send(response);

        }

        return next();

    } catch (error) {

        response.message = error.message;

        response.status = 401;

    }

    return res.status(response.status).send(response)
}

export const validateOwnerToken = async (req, res, next) => {
    // return next()
    let response = { ...constants.defaultServerResponse };
    try {
        if (!req.headers.authorization) {
            throw new Error(msg.TOKEN_MISSING);
        }
        const token = req.headers.authorization; 
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        let payload = {

            user_id: decoded.id

        }
        req.user = payload;

        let isUserExist = await User.findOne(req.user)
        
        if (!isUserExist) {
            response.status = 401;
            response.message = "User has been deleted please contact admin"

            return res.status(response.status).send(response);

        }

        if (isUserExist.role_id != 2){
            response.status = 401;
            response.message = "Only owner can access this resources"

            return res.status(response.status).send(response);
        }

        return next();

    } catch (error) {

        response.message = error.message;

        response.status = 401;

    }

    return res.status(response.status).send(response)
}

export const validateTokenByRole = async (req, res, next) => {
    let response = { ...constants.defaultServerResponse };
    try {
        let user;
        if (!req.headers.authorization) {
            throw new Error(constants.MESSAGES.TOKEN_MISSING);
        }
        const token = req.headers.authorization;
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        switch (decoded.role) {

            case 1:
                user = await user.findByPk(decoded.id);
                break;
            case 2:
                user = await user.findByPk(decoded.id);
                break;
            case 3:
                user = await user.findByPk(decoded.id);
                break;
        }
        if (user) {
            if (user.status == constants.STATUS.inActive) {
                response.status = 402;
                response.message = process.env.DEACTIVATE_ACCOUNT
                return res.status(response.status).send(response);
            }
            else if (user.status == constants.STATUS.deleted) {
                response.status = 402;
                response.message = process.env.DELETE_ACCOUNT
                return res.status(response.status).send(response);
            }
            let payload = {
                uid: decoded.id,
                role: decoded.role

            }
            req.user = payload;
            if (req.headers.timezone) {
                req.timezone = req.headers.timezone
            }
            return next();
        } else {
            response.message = process.env.UNAUTHORISED_ACCOUNT;
            response.status = 401;
        }
    } catch (error) {
        response.message = error.message;
        response.status = 401;
    }
    return res.status(response.status).send(response);
}


