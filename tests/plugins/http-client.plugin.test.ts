import { httpClientPluginAxios } from '../../src/plugins/http-client.plugin';

describe('http-client plugin', () => {
  test('should return the data from the api', async () => {
    const data = await httpClientPluginAxios.get('https://pokeapi.co/api/v2/pokemon/1');
    expect(data).toBeDefined();
    expect(data.name).toBe('bulbasaur');
  });

  test('should throw or fail when the pokemon does not exist (404)', async () => {
    const invalidId = 10000000000;
    await expect(httpClientPluginAxios.get(`https://pokeapi.co/api/v2/pokemon/${invalidId}`))
      .rejects.toMatchObject({
        response: expect.objectContaining({
          status: 404
        })
      });
  });
});