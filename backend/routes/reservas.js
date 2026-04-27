const express = require('express');
const reservasController = require('../controllers/reservasController');
const verificarToken = require('../middlewares/verificarToken');

const router = express.Router();

router.post('/', reservasController.crearReserva);
router.get('/lote/:lote_id', reservasController.obtenerReservasPorLote);
router.post('/:reserva_id/pagar', reservasController.confirmarPago);
router.post('/:reserva_id/cancelar', reservasController.cancelarReserva);

module.exports = router;
