const express = require('express');

const app = express();
require('dotenv').config()

app.get('/', (req,res) => {
  res.send('The server is running')
});

app.listen(3000, () => {
  console.log(`The secert is ${process.env.SECERT_PASSWORD}`)
  console.log('The app is listening on port 3000')
});
