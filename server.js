const express = require('express');
const bodyParser = require('body-parser');

const userRoutes = require('./routes/user');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('Servidor rodando em http://localhost:' + PORT);
});