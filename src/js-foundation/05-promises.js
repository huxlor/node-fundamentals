const { httpClientPlugin, httpClientPluginAxios } = require("../plugins");

// const getPokemonById = (id) => {
//     const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
//     return fetch(url)
//         .then(response => response.json())
//         .then(data => data.name)
//         .catch(error => error.message);
// }

const getPokemonById = async (id) => {
  const data = await httpClientPluginAxios.get(
    `https://pokeapi.co/api/v2/pokemon/${id}`
  );
  if (!data) {
    throw new Error("Pokemon not found");
  }
  return data.name;
};

module.exports = {
  getPokemonById,
};
