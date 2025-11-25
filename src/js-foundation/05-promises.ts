import { httpClientPluginAxios } from "../plugins/http-client.plugin";

// const getPokemonById = (id: number): Promise<string> => {
//     const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
//     return fetch(url)
//         .then(response => response.json())
//         .then(data => data.name)
//         .catch(error => error.message);
// }

export const getPokemonById = async (id: number): Promise<string> => {
  try {
    const data = await httpClientPluginAxios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
    return data.name;
  } catch (error) {
    throw new Error(`Pokemon with id ${id} not found`);
  }
};
