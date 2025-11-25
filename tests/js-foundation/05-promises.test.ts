import { getPokemonById } from '../../src/js-foundation/05-promises';

describe('05-promises', () => {
  test('should return the pokemon with the given id', async () => {
    const pokemon = await getPokemonById(1);
    expect(pokemon).toBe('bulbasaur');
  });

  test('should return an error if the pokemon is not found', async () => {
    const pokemonId = 1000000000;
    try {
      await getPokemonById(pokemonId);
    } catch (error) {
      expect(error.message).toBe(`Pokemon with id ${pokemonId} not found`);
    }
  });
});