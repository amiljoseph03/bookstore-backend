const express = require('express')
const userController = require('../controllers/userController')

const route = express.Router();

route.post('/api/register',userController.userRegister) //-> request varumbo controller lekk ponam then call user register then add this file on index

module.exports = route;
