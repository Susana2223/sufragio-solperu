const { Router } = require('express');
const controller = require('../controllers/trabajadores.controller');

const router = Router();

router.get('/', controller.listarTrabajadores);
router.post('/', controller.registrarTrabajador);

module.exports = router;
