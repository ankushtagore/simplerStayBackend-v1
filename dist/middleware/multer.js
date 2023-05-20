"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer = require('multer');
const path = require('path');
const appUtils = __importStar(require("../utils/appUtils"));
const constants = __importStar(require("../utils/constant"));
const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, path.join(__dirname, '../uploads'));
    },
    filename: (req, file, callback) => {
        callback(null, file.fieldname + '_' + Date.now() + '_' + file.originalname);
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
    };
};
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
    };
};
// To upload multiple Field
const multipleFieldUpload = (array) => {
    if (array.length > 0) {
        return upload.fields(array);
    }
};
module.exports = {
    singleFileUpload,
    multipleFileUpload,
    multipleFieldUpload
};
//# sourceMappingURL=multer.js.map