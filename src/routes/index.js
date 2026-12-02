const { Router } = require('express');

const resultadosRoutes = require('./resultados.routes');
const procesosRoutes = require('./procesos.routes');
const trabajadoresRoutes = require('./trabajadores.routes');
const sufragioRoutes = require('./sufragio.routes');

const router = Router();

router.use('/resultados', resultadosRoutes);
router.use('/procesos', procesosRoutes);
router.use('/trabajadores', trabajadoresRoutes);
router.use('/sufragio', sufragioRoutes);

module.exports = router;
