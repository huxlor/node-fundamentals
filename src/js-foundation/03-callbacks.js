const USERS = [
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

const getUsersById = (id, callback) => {
    const user = USERS.find(user => user.id === id);

    if (!user) {
        return callback(`User with id ${id} not found`);
    }

    return callback(null, user);
}

module.exports = {
    getUsersById
}