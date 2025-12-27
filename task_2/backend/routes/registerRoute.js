const express = require('express');
const { register, login, getRegisteredUser } = require('../controllers/registerController');

const route = express.Router();

route.post('/register', register);
route.post('/login', login);
route.get('/getUser', getRegisteredUser);

module.exports = route;