// index.js
// Entrada da aplicação: servidor Express, montagem de rotas e middleware.

const express = require('express');
const productsRouter = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON no corpo das requisições
app.use(express.json());

// Rota raiz simples para checagem
app.get('/', (req, res) => {
  res.json({ message: 'Product API está rodando. Use /products' });
});

// Monta as rotas de produtos
app.use('/products', productsRouter);

// Tratamento simples de erros
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Erro interno' });
});

app.listen(PORT, () => {
  console.log(`Server rodando na porta ${PORT}`);
});
