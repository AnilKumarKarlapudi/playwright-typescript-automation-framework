import winston from 'winston';

export class Logger {

  private static logger = winston.createLogger({
    level: 'info',

    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.printf(({ timestamp, level, message }) => {
        return `${timestamp} [${level.toUpperCase()}]: ${message}`;
      })
    ),

    transports: [
      new winston.transports.Console(),

      new winston.transports.File({
        filename: 'logs/test-execution.log'
      })
    ]
  });

  static info(message: string) {
    //this.logger.info(message);
    console.log("INFO:", message);
  }

  static error(message: string) {
    //this.logger.error(message);
    console.error("ERROR:", message);
  }

  static warn(message: string) {
    this.logger.warn(message);
  }

}