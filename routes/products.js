// routes/products.js
// Define as rotas RESTful para gerenciar produtos e delega para o controller

const express = require('express');
const router = express.Router();
const controller = require('../controllers/productsController');

// Listar todos os produtos
router.get('/', controller.listProducts);

// Obter produto por id
router.get('/:id', controller.getProductById);

// Criar novo produto
router.post('/', controller.createProduct);

// Atualizar produto (substituir completamente)
router.put('/:id', controller.updateProduct);

// Atualizar parcialmente (PATCH)
router.patch('/:id', controller.partialUpdateProduct);

// Deletar produto
router.delete('/:id', controller.deleteProduct);

module.exports = router;
