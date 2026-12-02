
const { Router } = require('express');
const controller = require('../controllers/resultados.controller');

const router = Router();

router.get('/', controller.listarResultados);

module.exports = router;
