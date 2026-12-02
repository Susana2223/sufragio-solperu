const { Router } = require('express');
const controller = require('../controllers/procesos.controller');

const router = Router();

router.get('/', controller.listarProcesos);

module.exports = router;
