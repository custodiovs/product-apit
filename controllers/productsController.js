// controllers/productsController.js
// Implementa operações CRUD para produtos usando armazenamento em memória.
// Em produção, troque por um repositório/DB persistente.

const { v4: uuidv4 } = require('uuid');
const { validateCreateProduct, validateUpdateProduct } = require('../validators/productsValidator');

// Storage em memória (array)
const products = [];

// Listar produtos
exports.listProducts = (req, res) => {
  res.json(products);
};

// Obter por id
exports.getProductById = (req, res) => {
  const { id } = req.params;
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: 'Produto não encontrado' });
  res.json(product);
};

// Criar produto com validação
exports.createProduct = (req, res) => {
  const { error, value } = validateCreateProduct(req.body);
  if (error) return res.status(400).json({ error: error.details.map(d => d.message) });

  const newProduct = {
    id: uuidv4(),
    name: value.name,
    description: value.description || '',
    price: value.price,
    inStock: value.inStock !== undefined ? value.inStock : true,
    createdAt: new Date().toISOString(),
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
};

// Atualizar (PUT) - substitui campos obrigatórios
exports.updateProduct = (req, res) => {
  const { id } = req.params;
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Produto não encontrado' });

  const { error, value } = validateCreateProduct(req.body); // para PUT exigimos todos os campos
  if (error) return res.status(400).json({ error: error.details.map(d => d.message) });

  const updated = {
    id,
    name: value.name,
    description: value.description || '',
    price: value.price,
    inStock: value.inStock !== undefined ? value.inStock : true,
    updatedAt: new Date().toISOString(),
  };

  products[idx] = updated;
  res.json(updated);
};

// Atualização parcial (PATCH)
exports.partialUpdateProduct = (req, res) => {
  const { id } = req.params;
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Produto não encontrado' });

  const { error, value } = validateUpdateProduct(req.body);
  if (error) return res.status(400).json({ error: error.details.map(d => d.message) });

  const existing = products[idx];
  const updated = Object.assign({}, existing, value, { updatedAt: new Date().toISOString() });
  products[idx] = updated;
  res.json(updated);
};

// Deletar produto
exports.deleteProduct = (req, res) => {
  const { id } = req.params;
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Produto não encontrado' });
  products.splice(idx, 1);
  res.status(204).send();
};
