const express = require('express');
const router = express.Router();
const controller = require('../controllers/processosController');

router.post('/', controller.criarProcesso);
router.get('/', controller.listarProcessos);
router.delete('/:id', controller.deletarProcesso);

module.exports = router;