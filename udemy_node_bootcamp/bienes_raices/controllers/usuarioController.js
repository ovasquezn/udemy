import { check, validationResult } from 'express-validator'
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuario.js';
import { generarId, generarJWT } from '../helpers/tokens.js';
import { emailRegistro, emailRecuperar } from '../helpers/emails.js';

const formularioLogin = (req, res) => {
    res.render('auth/login', {
        pagina: 'Iniciar Sesión',
        csrfToken: req.csrfToken()
    })
}

const autenticar = async (req, res) => {
    await check('email').isEmail().withMessage('Ingrese un Email válido').run(req);
    await check('password').notEmpty().withMessage('Ingrese una contraseña').run(req);

    let resultado = validationResult(req);

    if(!resultado.isEmpty()) {
        return res.render('auth/login', {
            pagina: 'Iniciar Sesión',
            csrfToken: req.csrfToken(),
            errores: resultado.array()
        })
    }

    const { email, password } = req.body;

    const usuario = await Usuario.findOne({where: {email}})

    if (!usuario) {
        return res.render('auth/login', {
            pagina: 'Iniciar Sesión',
            csrfToken: req.csrfToken(),
            errores: [{msg: 'El email no está registrado'}]
        })
    }

    if (!usuario.confimado) {
        return res.render('auth/login', {
            pagina: 'Iniciar Sesión',
            csrfToken: req.csrfToken(),
            errores: [{msg: 'Confirma tu cuenta antes de iniciar sesión'}]
        })
    }

    // if (!bcrypt.compareSync(password, usuario.password)) {
    //     return res.render('auth/login', {
    //         pagina: 'Iniciar Sesión',
    //         csrfToken: req.csrfToken(),
    //         errores: [{msg: 'Contraseña incorrecta'}]
    //     })
    // }

    if (!await usuario.verificarPassword(password)) {
        return res.render('auth/login', {
            pagina: 'Iniciar Sesión',
            csrfToken: req.csrfToken(),
            errores: [{msg: 'Contraseña incorrecta'}]
        })
    }

    const token = generarJWT({id: usuario.id, nombre: usuario.nombre});

    return res.cookie('_token', token, {
        httpOnly: true,
        //secure: true,
        maxAge: 60 * 60 * 24 * 1000
    }).redirect('/propiedades')
}


const formularioRegistro = (req, res) => {
    res.render('auth/registro', {
        pagina: 'Crear cuenta',
        csrfToken: req.csrfToken()
    })
}

const registrar = async (req, res) => {

    // Validaciones
    await check('nombre').notEmpty().withMessage('El nombre es obligatorio').run(req);
    await check('email').isEmail().withMessage('Ingrese un Email válido').run(req);
    await check('password').isLength({min: 6}).withMessage('Mínimo 6 caracteres').run(req);
    await check('repetir_password').equals(req.body.password).withMessage('Password no coinciden').run(req);

    let resultado = validationResult(req);

    if(!resultado.isEmpty()) {
        return res.render('auth/registro', {
            pagina: 'Crear cuenta',
            errores: resultado.array(),
            usuario: {
                nombre: req.body.nombre,
                email: req.body.email
            }
        })
    }

    const { nombre, email, password } = req.body;

    const existeUsuario = await Usuario.findOne({where: {email}})

    if (existeUsuario) {
       return res.render('auth/registro', {
            pagina: 'Crear cuenta',
            csrfToken: req.csrfToken(),
            errores: [{msg: 'El email ya está registrado'}],
            usuario: {
                nombre: req.body.nombre,
                email: req.body.email
            }
        })
    }

    const usuario = await Usuario.create({
        nombre,
        email,
        password,
        token: generarId(),
    })

    emailRegistro({
        nombre: usuario.nombre,
        email: usuario.email,
        token: usuario.token
    })

    // Mensaje de confirmación
    res.render('mensaje',{
        pagina: 'Creación exitosa',
        mensaje: 'Hemos enviado un email de confirmación, por favor revisa tu bandeja de entrada'
    })
}

const confirmarToken = async (req, res) => {
    const usuario = await Usuario.findOne({where: {token: req.params.token}})

    if (!usuario) {
        return res.render('auth/confirmar', {
            pagina: 'Error',
            mensaje: 'El token no es válido',
            error: true
        })
    }

    usuario.confimado = true;
    usuario.token = null;
    await usuario.save();

    res.render('auth/confirmar', {
        pagina: 'Cuenta activada',
        mensaje: 'Tu cuenta ha sido activada correctamente'
    })
}


const formularioRecuperacionPass = (req, res) => {
    res.render('auth/recuperar', {
        pagina: 'Recuperar Password',
        csrfToken: req.csrfToken()
    })
}

const recuperarPassword = async (req, res) => {

    await check('email').isEmail().withMessage('Ingrese un Email válido').run(req);

    let resultado = validationResult(req);

    if(!resultado.isEmpty()) {
        return res.render('auth/recuperar', {
            pagina: 'Recuperar Password',
            csrfToken: req.csrfToken(),
            errores: resultado.array()
        })
    }

    // Verificar si el usuario existe
    const usuario = await Usuario.findOne({where: {email: req.body.email}})

    if (!usuario) {
        return res.render('auth/recuperar', {
            pagina: 'Recuperar Password',
            csrfToken: req.csrfToken(),
            errores: [{msg: 'El email no está registrado'}]
        })
    }

    // Generar token
    usuario.token = generarId();
    await usuario.save();

    // Enviar email 
    emailRecuperar({
        nombre: usuario.nombre,
        email: usuario.email,
        token: usuario.token
    })

    // Mensaje de confirmación
    res.render('mensaje',{
        pagina: 'Correo enviado',
        mensaje: 'Hemos enviado un email con las instrucciones para recuperar tu contraseña'
    })
}

const verificarToken = async (req, res) => {
    const usuario = await Usuario.findOne({where: {token: req.params.token}})

    if (!usuario) {
        return res.render('auth/confirmar-cuenta', {
            pagina: 'Error',
            mensaje: 'El token no es válido',
            error: true
        })
    }

    res.render('auth/reset', {
        pagina: 'Nueva contraseña',
        csrfToken: req.csrfToken(),
    })
}

const nuevoPassword = async (req, res) => {
     // Validaciones
    await check('password').isLength({min: 6}).withMessage('Mínimo 6 caracteres').run(req);

    let resultado = validationResult(req);

    if(!resultado.isEmpty()) {
        return res.render('auth/reset', {
            pagina: 'Nueva contraseña',
            csrfToken: req.csrfToken(),
            errores: resultado.array()
        })
    }

    const { token } = req.params;
    const { password } = req.body;

    // Verificaciones
    const usuario = await Usuario.findOne({where: {token: req.params.token}})

    // Hash password
    const salt = await bcrypt.genSalt(10);
    usuario.password = await bcrypt.hash(password, salt);
    usuario.token = null;

    await usuario.save();

    res.render('auth/confirmar',{
        pagina: 'Contraseña actualizada',
        mensaje: 'Tu contraseña ha sido actualizada correctamente'
    })
}


export {
    formularioLogin,
    formularioRegistro,
    registrar,
    formularioRecuperacionPass,
    confirmarToken,
    recuperarPassword,
    verificarToken,
    nuevoPassword,
    autenticar
}