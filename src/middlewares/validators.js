const { body, validationResult } = require('express-validator');
const { setResponse } = require('./utils/utils');


const validarCampos = (req, res, next) => {
    const errores = validationResult(req),
    if (!errores.isEmpty()) {
        const mensajeError = errores.array()[0].msg;
        setResponse(res, false, 400, mensajeError)
    }
    next();
};

const validarRegistro= (req, res, next)=>{
    body('nombre')
        .notEmpty().withMessage('Es necesario rellenar el nombre')
        .isLength({min: 1}).withMessage('El nombre debe tener almenos 1 caracter.'),
    body('email')
        .notEmpty().withMessage('Es necesario incluir un email')
        .isEmail().withMessage('Introducir un correo valido.'),
    body('password')
        .notEmpty().withMessage('Es necesario introducir la contraseña')
        .isLength({min: 4}).withMessage('La contraseña debe conterner 4 carateres.'),
    validarCampos
}

const validarPelicula= (req, res, next)=>{
    body('titulo')
        .notEmpty().withMessage('Obligatorio introducir titulo de la pelicula.'),
    body('anio')
        .notEmpty().withMessage('Obligatorio introducir el año.')
        .isInt({min:1888 , max: new Date().getFullYear()+2}).withMessage('Introduce un año valido.'),
    body('director')
        .notEmpty().withMessage('El director es obligatorio.')
    body('genero')
        .notEmpty().withMessage('Obligatorio introducir un genero.'),
    body('duracion')
        .notEmpty().withMessage('Obligatorio introducir duracion de la pelicula.')    
        .isInt({min: 1 }).withMessage('La duracion debe ser un numero entero de minutos.'),
        validarCampos
}

module.exports= {
    validarRegistro,
    validarPelicula
}