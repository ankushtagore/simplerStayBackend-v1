
const jwt = require('jsonwebtoken')
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SEND_GRID_API_KEY);
const axios = require('axios')
import FCM from 'fcm-push';
import { AppLogger } from './app-logger';
const fcm = new FCM(process.env.DefaultFcmServerKey);


export const generateAuthToken = (user, userRole, time) => {
    let obj;
    if (time) obj = {
        expiresIn: time
    }
    return new Promise((resolve, reject) => {
        let token = jwt.sign({
            id: user.id,
            role: userRole
            // moduleWisePermissions:user.moduleWisePermissions
        }, process.env.SECRET_KEY, obj).toString();
        resolve(token)
    }).catch((err) => {
        AppLogger.error("error in generating token", err)
    })
}

export const generateForgotPasswordToken = (user, time) => {
    let obj;
    if (time) obj = {
        expiresIn: time
    }
    return new Promise((resolve, reject) => {
        let token = jwt.sign({
            id: user.id,
        }, process.env.FORGOT_PASSWORD_SECRET_KEY, obj).toString();
        resolve(token)
    }).catch((err) => {
        AppLogger.error("error in generating token", err)
    });
}

export const httpRequestHandler = async (url: string, method: string = 'GET', data: any = null) => {
    return new Promise((resolve, reject) => {
        let request: any = {
            method,
            url
        }
        if (method != 'GET') {
            request = {
                ...request,
                data
            }
        }
        axios(request)
            .then(response => {
                resolve(response.data)
            }).catch(err => {
                reject(err.response.data.message)
            })
    })
}

export const sendEmail = async (params) => {
    try {
        let msg = <any>{
            to: params.to,
            from: {
                email: process.env.SENDGRID_FROM_EMAIL,
                name: params.name || 'SOBER'
            },
            subject: params.subject,
            html: params.html,
        };
        if (params.attachments) {
            msg = <any>{
                to: params.to,
                from: {
                    email: process.env.SENDGRID_FROM_EMAIL,
                    name: 'SOBER'
                },
                subject: params.subject,
                html: params.html,
                attachments: params.attachments,
            };
        }
        await sgMail.send(msg);
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.body.errors[0].message);
        }
        throw new Error(error);
    }
}

export const sendMailNotification = async (params, attribute) => {
    try {
        const user = <any>{};
        user.to = params.map(data => {
            return data.email;
        })
        user.html = attribute.html
        user.text = attribute.text
        user.subject = attribute.subject
        user.name = attribute.name
        await sendEmail(user);
    } catch (error) {
        throw new Error(error)
    }

}


/**function for push notification */
export const sendPushNotification = async (response) => {
    try {
        let message = <any>{};
        message.notification = {
            title: response.title,
            body: response.body,
            image: process.env.NotificationIcon,
            data: {
                ...response.data,
                title: response.title,
                body: response.body,
            },
            content_available: true,
            priority: "high",
            sound: "default",
        };
        message.data = {
            ...response.data,
            title: response.title,
            body: response.body,
            // image: process.env.NotificationIcon,
        }
        message.registration_ids = response.to;

        let result = await fcm.send(message);
        return result;
    } catch (err) {
        return err;
    }
};


