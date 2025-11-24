import axios from 'axios';

export const httpClientPlugin = {
    get: async (url: string) => {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    },
}

export const httpClientPluginAxios = {
    get: async (url: string) => {
        const response = await axios.get(url);
        return response.data;
    },
}
