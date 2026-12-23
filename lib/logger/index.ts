import pino from "pino";

const isDev = process.env.NODE_ENV !== "production";

export const logger = pino({
  level: process.env.LOG_LEVEL || (isDev ? "debug" : "info"),
  redact: {
    paths: [
      "password",
      "accessToken",
      "refreshToken",
      "token",
      "secret",
      "authorization",
      "*.accessToken",
      "*.refreshToken",
      "headers.authorization",
      "headers.cookie",
    ],
    remove: true,
  },
  formatters: {
    level: (label) => ({ level: label }),
  },
  timestamp: pino.stdTimeFunctions.isoTime,
});

export function createScopedLogger(moduleName: string, meta?: Record<string, unknown>) {
  return logger.child({ module: moduleName, ...meta });
}
