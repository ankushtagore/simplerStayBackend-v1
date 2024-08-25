import * as dotenv from "dotenv";  // import environment 
import express from "express";
dotenv.config();
const app = express();
import bodyParser from "body-parser";
const port: any = 8003;
import swaggerUi from "swagger-ui-express";   // import swagger package for documentation
import swaggerDocument from "./swagger.json";
import cors from 'cors';
const path = require("path");
const fs = require("fs");
import { AppLogger } from "./utils/app-logger";
import { sequelize } from "./connection";

const options: cors.CorsOptions = {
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
};

// Use CORS middleware
app.use(cors(options));

app.use(bodyParser.urlencoded({
  extended: false,
  limit: "50mb",
}));
app.use(bodyParser.json({ limit: "50mb" }));
AppLogger.configureLogger();

/**
 * Initialize API Counters
 */
const apiCounters: Record<string, number> = {};

/**
 * Middleware to count API hits
 */
app.use((req, res, next) => {
  const path = req.path;
  if (apiCounters[path]) {
    apiCounters[path] += 1;
  } else {
    apiCounters[path] = 1;
  }
  console.log(`API ${path} called ${apiCounters[path]} times`); // Logs count for each API
  next();
});

/**
 * Routes
 */
app.get('/', (req, res) => {
  res.send("<center><p><b>Welcome to Rentara!</b></p></center>");
});

app.get('/api', (req, res) => {
  res.send("<center><p><b>Server is working properly!</b></p></center>");
});

// Setup Swagger for documentation
app.use(`${process.env.ROUTE_PREFIX}/api/swagger`, swaggerUi.serve, swaggerUi.setup(swaggerDocument, { swaggerOptions: { docExpansion: "none" } }));

if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
  fs.mkdirSync(path.join(__dirname, 'uploads'))
  fs.chmodSync(path.join(__dirname, 'uploads'), '0777')
}

// Import routes
require("./routes")(app);

// Sync Sequelize and initialize server
sequelize
  .sync({ force: false }) // set `force` to `true` to drop tables before recreating them
  .then(() => {
    console.log('Tables created successfully');
  })
  .catch((error) => {
    console.error('Error creating tables:', error);
  });

/*Initialize Listener*/
app.listen(port, async () => {
  AppLogger.info('Listening on port: ', JSON.stringify({ port }))
}).on('error', (e) => {
  AppLogger.info('Listening on port: ', e.message)
});
