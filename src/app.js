
// app = application
const path = require('path');
const express = require('express');
const routes = require('./routes');

const app = express();

// Inicializamos la App
app.use(express.json());

// Servimos toda la carpeta public
app.use(express.static(path.join(__dirname, '..', 'public')));

// Habilitamos las rutas de todos los modulos
app.use('/api', routes);

module.exports = app;
