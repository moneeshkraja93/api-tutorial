const express = require('express');
const route = express.Router();
const { StatusCodes } = require('http-status-codes');
const { expressYupMiddleware } = require('express-yup-middleware');

const userService = require('./services/user.service');
const { getUser, addUser, updateUser, deleteUser } = require('./user.schema');
const {
  allUsersController,
  getUserController,
  addUserController,
  updateUserController,
  deleteUserController,
} = require('./controllers/user.controller');

route.get('/hello', (req, res) => {
  return res.status(StatusCodes.OK).send('Hello World');
});

route.get('/all', allUsersController);

route.get(
  '/:id',
  expressYupMiddleware({ schemaValidator: getUser }),
  getUserController,
);

route.post(
  '/',
  expressYupMiddleware({ schemaValidator: addUser }),
  addUserController,
);

route.put(
  '/:id',
  expressYupMiddleware({ schemaValidator: updateUser }),
  updateUserController,
);

route.delete(
  '/:id',
  expressYupMiddleware({ schemaValidator: deleteUser }),
  deleteUserController,
);

module.exports = route;
