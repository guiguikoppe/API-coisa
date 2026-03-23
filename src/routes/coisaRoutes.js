const express = require('express');
const router = express.Router();
const coisaController = require('../controllers/coisaController');

// GET /coisa - Listar todos
router.get('/', coisaController.listarTodos);

// GET /coisa/tipo/:tipo - Buscar por tipo
router.get('/tipo/:tipo', coisaController.buscarPorTipo);

// GET /coisa/:id - Buscar por ID
router.get('/:id', coisaController.buscarPorId);

// POST /coisa - Criar novo
router.post('/', coisaController.criar);

// PUT /coisa/:id - Atualizar
router.put('/:id', coisaController.atualizar);

// DELETE /coisa/:id - Deletar
router.delete('/:id', coisaController.deletar);

module.exports = router;