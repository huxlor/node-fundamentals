import { superheroes } from '../../src/js-foundation/02-destructuring';

describe('02-destructuring', () => {
  test('should be defined', () => {
    expect(superheroes).toBeDefined();
  });

  test('should contain the superheroes', () => {
    expect(superheroes).toContain('Batman');
    expect(superheroes).toContain('Superman');
    expect(superheroes).toContain('Wonder Woman');
    expect(superheroes).toContain('Flash');
    expect(superheroes).toContain('Aquaman');
  });

  test('should contain the first and second superhero', () => {
    const [first, second, third] = superheroes;
    expect(first).toBe('Batman');
    expect(second).toBe('Superman');
    expect(third).toBe('Wonder Woman');
  });
});