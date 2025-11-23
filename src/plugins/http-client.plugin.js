const axios = require('axios');

const httpClientPlugin = {
    get: async (url) => {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    },
}

const httpClientPluginAxios = {
    get: async (url) => {
        const response = await axios.get(url);
        return response.data;
    },
}

module.exports = {
    httpClientPlugin,
    httpClientPluginAxios
}