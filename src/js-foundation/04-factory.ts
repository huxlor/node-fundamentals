interface FactoryDependencies {
    getUUID: () => string;
    getAge: (birthdate: string) => number;
}

interface UserInput {
    name: string;
    email: string;
    birthdate: string;
}

interface UserOutput extends UserInput {
    id: string;
    age: number;
}

export const createUserFactory = ({ getUUID, getAge }: FactoryDependencies) => {
    if (!getUUID || !getAge) {
        throw new Error('getUUID and getAge are required');
    }

    return ({ name, email, birthdate }: UserInput): UserOutput => {
        return {
            id: getUUID(),
            name,
            email,
            birthdate,
            age: getAge(birthdate)
        }
    }
}
