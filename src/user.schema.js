const yup = require('yup');

const getUser = {
  schema: {
    params: {
      yupSchema: yup.object().shape({
        id: yup.number().required(),
      }),
    },
  },
};

const addUser = {
  schema: {
    body: {
      yupSchema: yup.object().shape({
        name: yup.string(),
        email: yup.string().email(),
        city: yup.string(),
        country: yup.string(),
      }),
    },
  },
};

const updateUser = {
  schema: {
    body: {
      yupSchema: yup.object().shape({
        name: yup.string(),
        email: yup.string().email(),
        city: yup.string(),
        country: yup.string(),
      }),
    },
  },
};

const deleteUser = {
  schema: {
    params: {
      yupSchema: yup.object().shape({
        id: yup.number().required(),
      }),
    },
  },
};

module.exports = {
  getUser,
  addUser,
  updateUser,
  deleteUser,
};
