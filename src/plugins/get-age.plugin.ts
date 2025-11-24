import getAgePlugin = require('get-age');   

export const getAge = (birthdate: string) => {
    if (!birthdate) {
        throw new Error('Birthdate is required');
    }

    if (typeof birthdate !== 'string') {
        throw new Error('Birthdate must be a string');
    }

    if (birthdate.length !== 10) {
        throw new Error('Birthdate must be in the format YYYY-MM-DD');
    }

    if (isNaN(new Date(birthdate).getTime())) {
        throw new Error('Birthdate is invalid');
    }

    return getAgePlugin(birthdate);
}