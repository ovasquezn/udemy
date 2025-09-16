import nodemailer from 'nodemailer';

const emailRegistro = async (datos) => {
    const transport = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const { nombre, email, token } = datos;

    await transport.sendMail({
        from: 'Bienes Raices',
        to: email,
        subject: 'Confirma tu cuenta',
        text: 'Confirma tu cuenta con nosotros',
        html: `
            <h1>Confirma tu cuenta</h1>
            <p>Hola ${nombre}, solo falta un paso para confirmar tu cuenta</p>
            <p>Da click en el siguiente enlace:</p>
            <a href="${process.env.BACKEND_URL}:${process.env.PORT ?? 3000}/auth/confirmar/${token}">Confirmar cuenta</a>
        `
    })
}


const emailRecuperar = async (datos) => {
    const transport = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const { nombre, email, token } = datos;

    await transport.sendMail({
        from: 'Bienes Raices',
        to: email,
        subject: 'Cambia tu contraseña',
        text: 'Cambia tu contraseña',
        html: `
            <h1>Cambia tu contraseña</h1>
            <p>Hola ${nombre}, has solicitado reestablecer la contraseña</p>
            <p>Da click en el siguiente enlace:</p>
            <a href="${process.env.BACKEND_URL}:${process.env.PORT ?? 3000}/auth/recuperar-password/${token}">Confirmar cuenta</a>
        `
    })
}



export {
    emailRegistro,
    emailRecuperar
}