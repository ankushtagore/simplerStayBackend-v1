"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_logger_1 = require("./app-logger");
const AWS = require("aws-sdk");
const fs = require("fs");
AWS.config = {
    s3Url: process.env.AWS_S3_BASE,
    bucketName: process.env.AWS_S3_BUCKET,
    secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY,
    accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID,
    region: process.env.AWS_S3_REGION
};
const sobarBucket = new AWS.S3({ params: { Bucket: process.env.AWS_S3_BUCKET } });
const sobarPublicBucket = new AWS.S3({ params: { Bucket: process.env.AWS_S3_BUCKET } });
// To uplaod File on AWS
const uploadFileAWS = (folder, file, isPrivate = true) => {
    return new Promise((resolve, reject) => {
        try {
            const bufferData = fs.createReadStream(file.path);
            s3FileUpload(folder, file, bufferData, isPrivate)
                .then((data) => {
                deleteTempFile(file.path);
                data.Location = data.Key;
                resolve(data);
            }).catch(err => {
                reject(err);
            });
        }
        catch (err) {
            reject(err);
        }
    });
};
const s3FileUpload = (folder, file, buffer, isPrivate) => {
    return new Promise((resolve, reject) => {
        try {
            let params = {
                Key: folder + '/' + file.filename,
                ContentType: file.mimetype,
                Body: buffer,
                ACL: 'public-read'
            };
            const bucket = isPrivate ? sobarBucket : sobarPublicBucket;
            bucket.upload(params, (err, data) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(data);
                }
            });
        }
        catch (err) {
            reject(err);
        }
    });
};
const deleteTempFile = (filePath) => {
    try {
        fs.stat(filePath, (err, stats) => {
            if (err) {
                app_logger_1.AppLogger.error("errror in deleting file", err);
            }
            fs.unlink(filePath, (errDel) => {
                if (errDel) {
                    app_logger_1.AppLogger.error("errror in deleting file", err);
                }
            });
        });
    }
    catch (err) {
        throw new Error(err);
    }
};
const deleteFileAWS = (key, isPrivate = false) => {
    return new Promise((resolve, reject) => {
        try {
            const objects = [];
            for (const iterator of key) {
                objects.push({ 'Key': iterator });
            }
            let params = {
                Bucket: process.env.AWS_S3_BUCKET,
                Delete: {
                    Objects: objects,
                    Quiet: false
                }
            };
            const bucket = isPrivate ? sobarBucket : sobarPublicBucket;
            bucket.deleteObjects(params, function (err, data) {
                if (err) {
                    reject(err);
                } // error
                else {
                    resolve("Deleted file successfully");
                } // deleted
            });
        }
        catch (err) {
            reject(err);
        }
    });
};
module.exports = {
    uploadFileAWS,
    deleteTempFile,
    deleteFileAWS
};
//# sourceMappingURL=awsS3Upload.js.map