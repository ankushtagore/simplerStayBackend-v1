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
  // preflightContinue: true,
};

//use cors middleware
app.use(cors(options));

app.use(bodyParser.urlencoded(
  {
    extended: false,
    limit: "50mb",
  },
));
app.use(bodyParser.json({ limit: "50mb" }));
AppLogger.configureLogger();
/**
 * [req] :type of request
 * [res] :type of response
 * use for set header for language default as english 
 */

// welcome route for bluetango 
app.get('/', (req, res) => {
  res.send("<center><p><b>Welcome to Rentara!</b></p></center>");
});
// basic route for check server is working properly
app.get('/api', (req, res) => {
  res.send("<center><p><b>Server is working properly!</b></p></center>");
});

//middleware to convert camelcase to snakecase
// app.use(camelCaseToSnakeCaseMiddleware);
// app.use(camelCaseMiddleware);

//setup swagger for documentation
app.use(`${process.env.ROUTE_PREFIX}/api/swagger`, swaggerUi.serve, swaggerUi.setup(swaggerDocument, { swaggerOptions: { docExpansion: "none" } }));

if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
  fs.mkdirSync(path.join(__dirname, 'uploads'))
  fs.chmodSync(path.join(__dirname, 'uploads'), '0777')
}
// for adding more route and api
// AdminRoutes(app)
require("./routes")(app)
sequelize
  .sync({ force: false }) // set `force` to `true` to drop tables before recreating them
  .then(() => {
    console.log('Tables created successfully');
  })
  .catch((error) => {
    console.error('Error creating tables:', error);
  });


/*Initialize Listner*/
app.listen(port, async () => {
  AppLogger.info('Listening on port: ', JSON.stringify({ port }))
}).on('error', (e) => {
  AppLogger.info('Listening on port: ', e.message)
});



    // Active: Usually represented by 1.
    // Inactive: Usually represented by 0.
    // Pending: Often represented by 2.
    // Deleted: Sometimes represented by 3.
    // Suspended: Sometimes represented by 4.
    // Archived: Sometimes represented by 5.