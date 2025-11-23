const winston = require("winston");
const { combine, timestamp, json } = winston.format;

const logger = winston.createLogger({
  level: "info",
  format: combine(timestamp(), json()),
  defaultMeta: { service: "user-service" },
  transports: [
    new winston.transports.File({ filename: "error.log", level: "error" }),
    new winston.transports.File({ filename: "combined.log" }),
  ],
});

module.exports = function loggerPlugin(service) {
  return {
    log: (message) => {
      logger.info(`${service} - ${message}`);
    },
    error: (message) => {
      logger.error(`${service} - ${message}`);
    },
  };
};
