const express = require('express');
const controlador = require('../controllers/rescateController');

const router = express.Router();

router.get('/', controlador.listar);
router.get('/:id', controlador.buscar);
router.post('/', controlador.crear);
router.put('/:id', controlador.actualizar);
router.delete('/:id', controlador.eliminar);

module.exports = router;
