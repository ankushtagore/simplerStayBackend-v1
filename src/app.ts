import * as dotenv from "dotenv"; // import environment

import express from "express";
dotenv.config();
const app = express();
import bodyParser from "body-parser";
import swaggerUi from "swagger-ui-express"; // import swagger package for documentation
import swaggerDocument from "./swagger.json";
import cors from "cors";
import { AppLogger } from "./utils/app-logger";
import { sequelize } from "./connection";
import {
  gracePeriodChecker,
  rentScheduler,
  scheduleDeletionTask,
} from "./schedulers/dailyRent";
import pino from 'pino';
import logkit from 'logkitx';

// Create the main logger instance
const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: process.env.NODE_ENV === 'development' ? {
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname,module',
      messageFormat: '{module} - {msg}',
      singleLine: true
    }
  } : undefined
}, process.stderr);

// Configure logkitx
logkit(logger, {
  auto: true,
  map: {
    'app:server': 'info',
    'app:auth': 'debug',
    'app:error': 'error',
    'app:request': 'debug',
    'app:response': 'debug',
    'express:router': 'debug',
    'mongoose:*': 'debug',
    '*': 'trace'
  },
  levels: ['trace', 'error', 'debug', 'fatal', 'warn', 'info'],
  format: 'logfmt'
});
const path = require("path");
const fs = require("fs");

const port: any = 8003;
let apiHitCount = 0; // Counter to track API hits

const options: cors.CorsOptions = {
  allowedHeaders: [
    "Origin",
    "X-Requested-With",
    "Content-Type",
    "contenttype",
    "Accept",
    "X-Access-Token",
    "Authorization",
    "authorization",
  ],
  credentials: true,
  methods: "GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE",
  origin: "*",
};

rentScheduler.start();
gracePeriodChecker.start();
scheduleDeletionTask();

// Middleware to log and increment API hit count
app.use((req, res, next) => {
  apiHitCount++;
  console.log(`Total API Hits: ${apiHitCount}`);
  next();
});

// Use cors middleware
app.use(cors(options));

AppLogger.configureLogger();

// For URL-encoded data
app.use(express.urlencoded({ extended: true }));

// For JSON data with size limit
app.use(
  express.json({
    limit: "5mb",
  })
);

/**
 * [req] :type of request
 * [res] :type of response
 * use for set header for language default as english
 */

// Welcome route
app.get("/", (req, res) => {
  res.send("<center><p><b>Welcome to Rentara!</b></p></center>");
});

// Basic route for checking server status
app.get("/api", (req, res) => {
  res.send("<center><p><b>Server is working properly!</b></p></center>");
});

// Setup swagger for documentation
app.use(
  `${process.env.ROUTE_PREFIX}/api/swagger`,
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument, { swaggerOptions: { docExpansion: "none" } })
);

// Ensure uploads directory exists
if (!fs.existsSync(path.join(__dirname, "uploads"))) {
  fs.mkdirSync(path.join(__dirname, "uploads"));
  fs.chmodSync(path.join(__dirname, "uploads"), "0777");
}

// Additional routes and APIs
require("./routes")(app);

// sequelize
//   .sync({ force: false }) // Set `force` to `true` to drop tables before recreating them
//   .then(() => {
//     console.log("Tables created successfully");
//   })
//   .catch((error) => {
//     console.error("Error creating tables:", error);
//   });

/* Initialize Listener */
app
  .listen(port, async () => {
    AppLogger.info("Listening on port: ", JSON.stringify({ port }));
  })
  .on("error", (e) => {
    AppLogger.info("Listening on port: ", e.message);
  });
