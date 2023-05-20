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
exports.validateQueryParams = exports.validateBody = void 0;
const constants = __importStar(require("../utils/constant"));
const appUtils_1 = require("../utils/appUtils");
/* function for validating the schema */
const validateObjectSchema = (data, schema) => {
    const result = schema.validate(data);
    if (result.error) {
        const errorDetails = result.error.details.map(value => {
            return {
                message: value.message,
                path: value.path
            };
        });
        return errorDetails;
    }
    return null;
};
/* function for validating the request body */
const validateBody = (schema) => {
    return (req, res, next) => {
        const error = validateObjectSchema(req.body, schema);
        if (error) {
            return (0, appUtils_1.errorRes)(res, error, constants.code.error_code, error[0].message.split('"').join(""));
        }
        return next();
    };
};
exports.validateBody = validateBody;
/* function for validating the request params */
const validateQueryParams = (schema) => {
    return (req, res, next) => {
        const error = validateObjectSchema(req.query, schema);
        if (error) {
            return (0, appUtils_1.errorRes)(res, error, constants.code.error_code, error[0].message.split('"').join(""));
        }
        return next();
    };
};
exports.validateQueryParams = validateQueryParams;
//# sourceMappingURL=joiSchemaValidation.js.map