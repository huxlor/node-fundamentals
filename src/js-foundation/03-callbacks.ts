interface User {
  id: number;
  name: string;
  email: string;
}

const USERS: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com'
  },
  {
    id: 2,
    name: 'Jane Doe',
    email: 'jane.doe@example.com'
  }
];

type UserCallback = (error: string | null, user?: User) => void;

export const getUsersById = (id: number, callback: UserCallback): void => {
    const user = USERS.find(user => user.id === id);

    if (!user) {
        return callback(`User with id ${id} not found`);
    }

    return callback(null, user);
}
