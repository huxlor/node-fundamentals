import { createUserFactory } from '../../src/js-foundation/04-factory';

describe('04-factory', () => {

  const getUUID = () => '123';
  const getAge = () => 20;

  const factory = createUserFactory({
    getUUID,
    getAge
  });

  test('should return a factory function', () => {
    expect(factory).toBeDefined();
    expect(factory).toBeInstanceOf(Function);
    expect(factory({ name: 'John Doe', email: 'john.doe@example.com', birthdate: '1990-01-01' })).toEqual({
      id: '123',
      name: 'John Doe',
      email: 'john.doe@example.com',
      birthdate: '1990-01-01',
      age: 20
    });
  });

  test('should return a person with the given name, email and birthdate', () => {
    const person = factory({ name: 'John Doe', email: 'john.doe@example.com', birthdate: '1990-01-01' });
    expect(person).toEqual({
      id: '123',
      name: 'John Doe',
      email: 'john.doe@example.com',
      birthdate: '1990-01-01',
      age: 20
    });
  });
});
