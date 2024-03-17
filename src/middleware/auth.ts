import * as constants from '../utils/constant'
import { msg } from "../utils/message";
import jwt from 'jsonwebtoken';
import { adminModel } from '../models/admin'
import { userModel } from '../models/user';
import { legalServices } from '../models/legalServicesModel';

export const validateAdminToken = async (req, res, next) => {

    let response = { ...constants.defaultServerResponse };

    try {
        if (!req.headers.authorization) {
            throw new Error(msg.TOKEN_MISSING);
        }
        const token = req.headers.authorization;
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        let payload = {

            uid: decoded.id,
            role:decoded.role
        }
        if(payload.role != constants.ROLE.admin){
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
    return next()
    let response = { ...constants.defaultServerResponse };
    try {
        if (!req.headers.authorization) {
            throw new Error(msg.TOKEN_MISSING);
        }
        const token = req.headers.authorization;
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        let payload = {

            uid: decoded.id

        }
        req.user = payload;

        let isUserExist = await userModel.findOne(req.user)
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
                user = await userModel.findByPk(decoded.id);
                break;
            case 2:
                user = await userModel.findByPk(decoded.id);
                break;
            case 3:
                user = await userModel.findByPk(decoded.id);
                break;
            case 4:
                user = await adminModel.findByPk(decoded.id);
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
                role:decoded.role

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


