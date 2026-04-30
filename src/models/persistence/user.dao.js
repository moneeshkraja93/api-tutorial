const users = require('../data/user.data');

const get = (userId) => {
  return users.find((user) => user.id === userId);
};

const getAll = () => {
  return users;
};

const insert = (details) => {
  const newUser = { id: users.length + 1, ...details };
  users.push(newUser);

  return newUser;
};

const update = (userId, user) => {
  const userIndex = users.findIndex((user) => user.id === userId);
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...user };
    return users[userIndex];
  }
  return null;
};

const remove = (userId) => {
  const userIndex = users.findIndex((user) => user.id === userId);
  if (userIndex !== -1) {
    users.splice(userIndex, 1);
    return true;
  }
  return false;
};

module.exports = {
  insert,
  get,
  getAll,
  update,
  remove,
};
