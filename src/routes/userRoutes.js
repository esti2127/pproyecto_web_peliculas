const express = require('express')
const { registerUser, loginUser } = require('../controllers/userController')
const router = express.Router()
const { validarRegistro }= require('../middlewares/validators');


router.post('/signup', validarRegistro, registerUser);
router.post('/login', loginUser);



module.exports = router 