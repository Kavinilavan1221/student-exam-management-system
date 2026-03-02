let users = [];
let nextUserId = 1;

export const createUser = (username, passwordHash) => {
  const user = {
    id: nextUserId++,
    username,
    passwordHash
  };
  users.push(user);
  return user;
};

export const findByUsername = (username) => {
  return users.find(u => u.username === username);
};

export const getById = (id) => {
  return users.find(u => u.id === parseInt(id, 10));
};

export const getAllUsers = () => users;
