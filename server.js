require('dotenv').config();
const express = require('express');

const app = express();
const port = process.env.SERVER_PORT

app.get('/',(req,res) => {
    res.send ('this server is up and running');
});

app.listen(port, () => {
    console.log(`listening on port ${port}`);
    console.log(`your secret key is ${process.env.SECRET_PASSWORD}`);
});

