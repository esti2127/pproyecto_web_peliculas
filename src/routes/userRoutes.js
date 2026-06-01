const express = require('express')
const { registerUser, loginUser, getUsers } = require('../controllers/userController')
const router = express.Router()


router.get('/all', getUsers)
router.post('/signup', registerUser)
router.post('/login', loginUser)



module.exports = router 