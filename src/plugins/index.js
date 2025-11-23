const { getAge } = require('./get-age.plugin');
const { getUUID } = require('./get-uuid.plugin');
const { httpClientPlugin } = require('./http-client.plugin');
const { httpClientPluginAxios } = require('./http-client.plugin');
const loggerPlugin = require('./logger.plugin');

module.exports = {
    getAge,
    getUUID,
    httpClientPlugin,
    httpClientPluginAxios,
    loggerPlugin
}