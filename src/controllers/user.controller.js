const { StatusCodes } = require('http-status-codes');

const userService = require('../services/user.service');

const allUsersController = (req, res) => {
  const user = userService.getAllUsers();
  if (!user) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send({ message: `Users Not Found` });
  } else {
    return res.status(StatusCodes.OK).send({ message: user });
  }
};

const getUserController = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const user = userService.getUser(id);
  if (!user) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send({ message: `User ${id} not found` });
  } else {
    return res.status(StatusCodes.OK).send({ message: user });
  }
};

const addUserController = (req, res) => {
  const { body: user } = req;
  const addedUser = userService.addUser(user);

  return res.status(StatusCodes.OK).send({ message: addedUser });
};

const updateUserController = (req, res) => {
  const { body: user } = req;
  const id = parseInt(req.params.id, 10);
  const updatedUser = userService.updateUser(id, user);

  if (!updatedUser) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send({ message: `User ${id} not found` });
  } else {
    return res.status(StatusCodes.OK).send({ message: updatedUser });
  }
};

const deleteUserController = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const deletedUser = userService.removeUser(id);

  if (!deletedUser) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send({ message: `User ${id} not found/deleted` });
  } else {
    return res.status(StatusCodes.OK).send({ message: `User ${id} deleted` });
  }
};

module.exports = {
  addUserController,
  updateUserController,
  allUsersController,
  getUserController,
  deleteUserController,
};
