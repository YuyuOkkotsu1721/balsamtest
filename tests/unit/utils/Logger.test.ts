import { Logger } from '../../../utils/Logger';

describe('Logger', () => {
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    // Mock console methods to capture output
    consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    jest.spyOn(console, 'error').mockImplementation();
    jest.spyOn(console, 'info').mockImplementation();
  });

  afterEach(() => {
    // Restore console methods after each test
    consoleSpy.mockRestore();
    jest.restoreAllMocks();
  });

  describe('log method', () => {
    it('should log a message with timestamp', () => {
      Logger.log('Test message');
      
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringMatching(/\[\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z\] Test message/)
      );
    });

    it('should log multiple messages', () => {
      Logger.log('First message');
      Logger.log('Second message');
      
      expect(consoleSpy).toHaveBeenCalledTimes(2);
    });
  });

  describe('error method', () => {
    it('should log error message with timestamp and ERROR prefix', () => {
      const errorSpy = jest.spyOn(console, 'error');
      Logger.error('Test error');
      
      expect(errorSpy).toHaveBeenCalledWith(
        expect.stringMatching(/\[\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z\] ERROR: Test error/),
        undefined
      );
    });

    it('should log error message with Error object', () => {
      const errorSpy = jest.spyOn(console, 'error');
      const error = new Error('Test error object');
      Logger.error('Test error', error);
      
      expect(errorSpy).toHaveBeenCalledWith(
        expect.stringMatching(/\[\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z\] ERROR: Test error/),
        error
      );
    });
  });

  describe('info method', () => {
    it('should log info message with timestamp and INFO prefix', () => {
      const infoSpy = jest.spyOn(console, 'info');
      Logger.info('Test info');
      
      expect(infoSpy).toHaveBeenCalledWith(
        expect.stringMatching(/\[\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z\] INFO: Test info/)
      );
    });
  });
});
