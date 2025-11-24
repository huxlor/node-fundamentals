import { httpClientPlugin, httpClientPluginAxios } from "../plugins";

// const getPokemonById = (id: number): Promise<string> => {
//     const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
//     return fetch(url)
//         .then(response => response.json())
//         .then(data => data.name)
//         .catch(error => error.message);
// }

export const getPokemonById = async (id: number): Promise<string> => {
  const data = await httpClientPluginAxios.get(
    `https://pokeapi.co/api/v2/pokemon/${id}`
  );
  if (!data) {
    throw new Error("Pokemon not found");
  }
  return data.name;
};
