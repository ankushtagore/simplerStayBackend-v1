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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv = __importStar(require("dotenv")); // import environment 
const express_1 = __importDefault(require("express"));
dotenv.config();
const app = (0, express_1.default)();
const body_parser_1 = __importDefault(require("body-parser"));
const port = process.env.PORT || 3000;
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express")); // import swagger package for documentation
const swagger_json_1 = __importDefault(require("./swagger.json"));
const cors_1 = __importDefault(require("cors"));
const path = require("path");
const fs = require("fs");
const app_logger_1 = require("./utils/app-logger");
const options = {
    allowedHeaders: [
        'Origin',
        'X-Requested-With',
        'Content-Type',
        'contenttype',
        'Accept',
        'X-Access-Token',
        'Authorization',
        'authorization'
    ],
    credentials: true,
    methods: 'GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE',
    origin: "*",
    // preflightContinue: true,
};
//use cors middleware
app.use((0, cors_1.default)(options));
app.use(body_parser_1.default.urlencoded({
    extended: false,
    limit: "50mb",
}));
app.use(body_parser_1.default.json({ limit: "50mb" }));
app_logger_1.AppLogger.configureLogger();
/**
 * [req] :type of request
 * [res] :type of response
 * use for set header for language default as english
 */
// welcome route for bluetango 
app.get('/', (req, res) => {
    res.send("<center><p><b>Welcome to SoberApp!</b></p></center>");
});
// basic route for check server is working properly
app.get('/api', (req, res) => {
    res.send("<center><p><b>Server is working properly!</b></p></center>");
});
//setup swagger for documentation
app.use(`${process.env.ROUTE_PREFIX}/api-swagger`, swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_json_1.default, { swaggerOptions: { docExpansion: "none" } }));
if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
    fs.mkdirSync(path.join(__dirname, 'uploads'));
    fs.chmodSync(path.join(__dirname, 'uploads'), '0777');
}
// for adding more route and api
// AdminRoutes(app)
require("./routes")(app);
/*Initialize Listner*/
app.listen(port, () => __awaiter(void 0, void 0, void 0, function* () {
    app_logger_1.AppLogger.info('Listening on port: ', JSON.stringify({ port }));
})).on('error', (e) => {
    app_logger_1.AppLogger.info('Listening on port: ', e.message);
});
//# sourceMappingURL=app.js.map