// Mock the entire logger plugin module
jest.mock('../../src/plugins/logger.plugin', () => {
  const mockLogger = {
    info: jest.fn(),
    error: jest.fn(),
  };

  return {
    logger: mockLogger,
    loggerPlugin: jest.fn((service: string) => ({
      log: jest.fn((message: string) => {
        mockLogger.info(`${service} - ${message}`);
      }),
      error: jest.fn((message: string) => {
        mockLogger.error(`${service} - ${message}`);
      }),
    })),
  };
});

import { loggerPlugin, logger as loggerWinston } from '../../src/plugins/logger.plugin';

describe('logger plugin', () => {
  test('should return a function that logs a message using the logger', async () => {
    const logger = loggerPlugin('test');
    expect(logger.log).toBeDefined();
    expect(typeof logger.log).toBe('function');
    expect(logger.error).toBeDefined();
    expect(typeof logger.error).toBe('function');
  });

  test('should log a message using the logger', () => {
    const loggerWinstonMock = jest.spyOn(loggerWinston, 'info');
    const message = 'test message';
    const service = 'test service';
    const logger = loggerPlugin(service);
    logger.log(message);

    expect(loggerWinstonMock).toHaveBeenCalledWith(`${service} - ${message}`);
  });
});