const jwt = require('jsonwebtoken')
const { setResponse } = require('../utils/utils')
const { registerUserService, loginUserService, getAllUsersService } = require('../models/User');

const registerUser = async (req, res) => {

    try {

        const userData = await registerUserService(req.body)
        
        if(!userData){
            return setResponse(res, false, 400, 'Error al recuperar datos de usuario.')
        }

        const token = generateToken(userData)
        return setResponse(res, true, 201, "registred successfully", token, userData)

    } catch (error) {
        console.log(error)
        return setResponse(res, false, 400, error.message)
    }

}

const getUsers = async (req,res)=>{
    try{
        const users= await getAllUsersService();
        return setResponse(res, true, 200, "User fetched.", null, users)
    }
    catch(error){
        console.log("Error al obtener usuario:", error)
        return setResponse(res, false, 500, "Internal Server error.")
    }
}

const loginUser = async (req, res) => {

    try {
        const { email, password } = req.body
         

        const loggedUser = await loginUserService(email, password)

        const token = generateToken(loggedUser)

        return setResponse(res, true, 200, "logged in successfully", token, loggedUser)

    } catch (error) {
        console.log(error)
        return setResponse(res, false, 400, "Password or email not correct")
    }
}
const generateToken = (user) => {
    return jwt.sign(
        { id: user.id_usuario, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    )
}


module.exports = { 
    registerUser, 
    loginUser,
    getUsers
    }