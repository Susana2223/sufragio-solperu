const { Router } = require('express');
const controller = require('../controllers/sufragio.controller');

const router = Router();

router.get('/trabajador/:dni', controller.verificarTrabajador);
router.get('/candidatos/:procesoId', controller.listarCandidatos);
router.post('/votar', controller.registrarVoto);

module.exports = router;
