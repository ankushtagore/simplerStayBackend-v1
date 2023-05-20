const multer = require('multer');
const path = require('path');
import * as appUtils from '../utils/appUtils';
import * as constants from '../utils/constant';
const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, path.join(__dirname, '../uploads'));
    },
    filename: (req, file, callback) => {
        callback(null, file.fieldname + '_' + Date.now() + '_' + file.originalname)
    }
});

const upload = multer({ storage: storage });

// To upload Single File
const singleFileUpload = (key) => {
    return (req, res, next) => {
        if (key) {
            return upload.single(key)(req, res, (err) => {
                if (err instanceof multer.MulterError) {
                    appUtils.errorRes(res, err, constants.code.error_code);
                    return;
                }
                next();
            });
        }
    }
}

// To upload multiple files
const multipleFileUpload = (key, count) => {
    return (req, res, next) => {
        upload.array(key, count)(req, res, (err) => {
            if (err instanceof multer.MulterError) {
                appUtils.errorRes(res, err, constants.code.error_code);
                return;
            }
            next();
        });
    }
}

// To upload multiple Field
const multipleFieldUpload = (array) => {
    if (array.length > 0) {
        return upload.fields(array);
    }
}

module.exports = {
    singleFileUpload,
    multipleFileUpload,
    multipleFieldUpload
}