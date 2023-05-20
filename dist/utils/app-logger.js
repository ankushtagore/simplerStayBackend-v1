"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppLogger = void 0;
const winston_1 = require("winston");
const { timestamp, combine, errors, json } = winston_1.format;
const path = require("path");
const fs = require("fs");
require("winston-daily-rotate-file");
class AppLogger {
    static CreateLogFolderIfNotExists() {
        // eslint-disable-next-line security/detect-non-literal-fs-filename
        if (!fs.existsSync(this.logDirectory)) {
            // eslint-disable-next-line security/detect-non-literal-fs-filename
            fs.mkdirSync(this.logDirectory);
        }
    }
    static SetLogger() {
        const transport = new winston_1.transports.DailyRotateFile({
            dirname: './logs/',
            filename: path.join(AppLogger.logDirectory, "starter-%DATE%.log"),
            datePattern: 'YYYY-MM-DD',
            maxSize: '20m',
            maxFiles: '15d',
            level: 'debug'
        });
        this.logger = (0, winston_1.createLogger)({
            level: 'debug',
            format: combine(timestamp(), errors({ stack: true }), json()),
            transports: [
                new winston_1.transports.Console(),
                transport
            ]
        });
    }
    static configureLogger() {
        this.CreateLogFolderIfNotExists();
        this.SetLogger();
    }
    static GetValue(name, value) {
        if (typeof value === "string") {
            return `${name}-  ${value}`;
        }
        else {
            return `${name}-${JSON.stringify(value)}`;
        }
    }
    static debug(name, value) {
        this.logger.log("debug", this.GetValue(name, value));
    }
    static error(name, value) {
        this.logger.log("error", this.GetValue(name, value));
    }
    static warn(name, value) {
        this.logger.log("warn", this.GetValue(name, value));
    }
    static info(name, value) {
        this.logger.log("info", this.GetValue(name, value));
    }
}
exports.AppLogger = AppLogger;
AppLogger.logDirectory = path.join(process.cwd(), "logs");
//# sourceMappingURL=app-logger.js.map