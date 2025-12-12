const express = require('express')
const userController = require('../controllers/userController')

const route = express.Router()

Router.POST ('/api/register',userController.userRegister)

module.exports=route
