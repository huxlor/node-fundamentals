import { getUUID } from '../../src/plugins/get-uuid.plugin';

// Mock the uuid module
jest.mock('uuid', () => ({
  v4: jest.fn(() => '12345678-1234-5678-9012-345678901234'),
}));

describe('get-uuid plugin', () => {
  test('should return a uuid', () => {
    const uuid = getUUID();
    expect(uuid).toBeDefined();
    expect(typeof uuid).toBe('string');
    expect(uuid.length).toBe(36);
  });

  test('should return the mocked uuid value', () => {
    const uuid = getUUID();
    expect(uuid).toBe('12345678-1234-5678-9012-345678901234');
  });
});