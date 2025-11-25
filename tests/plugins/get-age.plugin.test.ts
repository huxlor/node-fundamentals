import { getAge } from '../../src/plugins/get-age.plugin';

describe('get-age plugin', () => {
  test('should return the age of the person', () => {
    const age = getAge('1990-01-01');
    expect(age).toBe(35);
  });


  test('should return an error if the birthdate is not valid', () => {
    try {
      getAge('1990-01-01-01');
    } catch (error) {
      expect(error.message).toBe('Birthdate must be in the format YYYY-MM-DD');
    }
  });
});