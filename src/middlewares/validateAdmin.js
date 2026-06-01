const jwt=require('jsonwebtoken');
const { setResponse } = require("../utils/utils")

const generarTokenUsuario = (id, rol) => {
    return jwt.sign({ id, rol }, process.env.JWT_SECRET, {
        expiresIn: '2h'
    });
};

const validateJWT= (req, res, next)=>{
    try{
        const auth= req.headers.authorization;
        if(!auth || !auth.startsWith("Bearer ")){
            return setResponse(res, false, 401, "No token found, invalid format")
        }
        const token= auth.split(' ')[1];
        const userData= jwt.verify(token, process.env.JWT_SECRET);
        req.user = userData;
        next();
    }
    catch(error){
        console.log("Error al validar JWT")
        return setResponse(res, false,401, "Invalid or expired token")
    }
}


const validateAdmin = (req, res, next)=>{
    if(!req.user || req.user.rol !== "admin"){
        return setResponse(res, false, 403, "Acces denied, admin role required.")
    }
    next();
};

module.exports= {
    generarTokenUsuario,
    validateJWT,
    validateAdmin
}


/**
const validateAdmin = (req, res, next) => {

    try {

        const auth = req.headers.authorization
        if (!auth || !auth.startsWith("Bearer")) return setResponse(res, false, 400, "No token found")

        const token = auth.split(" ")[1]
        const userData = jwt.verify(token, process.env.JWT_SECRET)

        if (userData.rol !== "admin") return setResponse(res, false, 403, "Access denied", token)


        req.user = userData;
        next()

    } catch (error) {
        console.log(error.stack)
        setResponse(res, false, 403, "Invalid token")
    }
}
    */