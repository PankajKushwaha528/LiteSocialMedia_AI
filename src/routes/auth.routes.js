const express = require('express');
const {registerController,loginController} = require('../controller/user.controller');
const router = express.Router();

/*
POST -> /register
POST -> /login
GET -> /user
GET -> /logout
*/
router.post('/register', registerController);

router.post('/login', loginController);



module.exports = router;
