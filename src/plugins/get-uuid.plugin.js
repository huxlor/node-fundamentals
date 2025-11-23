const { v4: uuidv4 } = require('uuid');

const getUUID = () => {
    if (!uuidv4) {
        throw new Error('uuidv4 is not defined');
    }

    return uuidv4();
}

module.exports = {
    getUUID
}