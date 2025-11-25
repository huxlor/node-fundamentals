import winston, { format } from "winston";
const { combine, timestamp, json } = format;

export const logger = winston.createLogger({
  level: "info",
  format: combine(timestamp(), json()),
  defaultMeta: { service: "user-service" },
  transports: [
    new winston.transports.File({ filename: "error.log", level: "error" }),
    new winston.transports.File({ filename: "combined.log" }),
  ],
});

export const loggerPlugin = (service: string) => {
  return {
    log: (message: string) => {
      logger.info(`${service} - ${message}`);
    },
    error: (message: string) => {
      logger.error(`${service} - ${message}`);
    },
  };
};
