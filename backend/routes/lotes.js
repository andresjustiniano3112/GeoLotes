const express = require('express');
const lotesController = require('../controllers/lotesController');
const verificarToken = require('../middlewares/verificarToken');

const router = express.Router();

// Rutas públicas
router.get('/', lotesController.obtenerTodos);
router.get('/:id', lotesController.obtenerPorId);

// Rutas protegidas (solo para inmobiliarias logueadas)
router.post('/', verificarToken, lotesController.crearLote);
router.put('/:id', verificarToken, lotesController.actualizarLote);
router.delete('/:id', verificarToken, lotesController.eliminarLote);
router.get('/dashboard/mis-lotes', verificarToken, lotesController.obtenerMisLotes);
router.get('/dashboard/estadisticas', verificarToken, lotesController.estadisticas);

module.exports = router;
