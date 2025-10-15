// validators/productsValidator.js
// Valida os dados de entrada para criar/atualizar produtos usando Joi.

const Joi = require('joi');

// Esquema para criação (todos os campos obrigatórios que façam sentido)
const createSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required()
    .messages({ 'string.base': 'name deve ser texto', 'string.empty': 'name é obrigatório', 'any.required': 'name é obrigatório' }),
  description: Joi.string().allow('').max(1000).optional()
    .messages({ 'string.base': 'description deve ser texto' }),
  price: Joi.number().precision(2).min(0).required()
    .messages({ 'number.base': 'price deve ser um número', 'any.required': 'price é obrigatório' }),
  inStock: Joi.boolean().optional()
});

// Esquema para atualização parcial (todos campos opcionais)
const updateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).optional(),
  description: Joi.string().allow('').max(1000).optional(),
  price: Joi.number().precision(2).min(0).optional(),
  inStock: Joi.boolean().optional()
}).min(1) // exigir pelo menos um campo
.messages({ 'object.min': 'Pelo menos um campo deve ser fornecido para atualização' });

function validateCreateProduct(payload) {
  return createSchema.validate(payload, { abortEarly: false });
}

function validateUpdateProduct(payload) {
  return updateSchema.validate(payload, { abortEarly: false });
}

module.exports = { validateCreateProduct, validateUpdateProduct };
