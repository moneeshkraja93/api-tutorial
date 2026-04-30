const express = require('express');
const app = express();
const port = 3000;
const { StatusCodes } = require('http-status-codes');
//const bodyParser = require('body-parser');

app.use(express.json());

app.post('/add', (req, res) => {
  const { body } = req;
  if (!body.name) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .send({ error: 'Name is required' });
  }

  return res.status(StatusCodes.OK).send({ name: body.name });
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
