const createUserFactory = ( {getUUID, getAge} ) => {
    if (!getUUID || !getAge) {
        throw new Error('getUUID and getAge are required');
    }

    return ({name, email, birthdate}) => {
        return {
            id: getUUID(),
            name,
            email,
            birthdate,
            age: getAge(birthdate)
        }
    }
}

module.exports = {
    createUserFactory
}



