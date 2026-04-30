const express = require('express');
const helmet = require('helmet');

const { StatusCodes } = require('http-status-codes');

const app = express();
const port = 3000;

const userRoute = require('./user.routes');

app.use(express.json());
app.use(helmet());

app.use('/users', userRoute);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
