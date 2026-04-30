const userDao = require('../models/persistence/user.dao');

const getUser = (userId) => {
  return userDao.get(userId);
};

const getAllUsers = () => {
  return userDao.getAll();
};

const addUser = (details) => {
  return userDao.insert(details);
};

const updateUser = (userId, user) => {
  return userDao.update(userId, user);
};

const removeUser = (userId) => {
  return userDao.remove(userId);
};

module.exports = {
  getUser,
  getAllUsers,
  addUser,
  updateUser,
  removeUser,
};
