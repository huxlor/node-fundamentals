import { getUsersById } from '../../src/js-foundation/03-callbacks';

describe('03-callbacks', () => {
  test('should be defined', () => {
    expect(getUsersById).toBeDefined();
  });

  test('should return the user with the given id', (done) => {
    const id = 1;
    const user = getUsersById(id, (error, user) => {
      expect(error).toBeNull();
      expect(user).toBeDefined();
      expect(user?.id).toBe(id);
      expect(user?.name).toBe('John Doe');
      expect(user?.email).toBe('john.doe@example.com');
      done();
    });
  });

  test('should return an error if the user is not found', (done) => {
    const id = 5;
    const user = getUsersById(id, (error, user) => {
      expect(error).toBe(`User with id ${id} not found`);
      expect(user).toBeUndefined();
      done();
    });
  });
});