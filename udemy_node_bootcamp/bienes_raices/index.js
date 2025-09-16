//const express = require('express'); //CommonJS

import express from 'express'; //ES6
import csrf from 'csurf';
import cookieParser from 'cookie-parser';

import usuarioRoutes from './routes/usuarioRoutes.js';
import propiedadesRoutes from './routes/propiedadesRoutes.js';
import db from './config/db.js';

const app = express(); // Crea la app

app.use(express.urlencoded({extended: true}));

app.use( cookieParser() );

app.use( csrf({ cookie: true }) );

try{
    await db.authenticate();
    db.sync();
    console.log('Conectado a la base de datos');
} catch(error){
    console.log(error);
}

// Habilitar Pug
app.set('view engine', 'pug')
app.set('views', './views')



// 
app.use( (express.static('public')) )

// Routing 
app.use('/auth', usuarioRoutes); //app.get('/', usuarioRoutes);
app.use('/', propiedadesRoutes);

// Definir un puerto y arrancar el proyecto
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`El servidor esta funcionando en el puerto ${port}`);
}  );