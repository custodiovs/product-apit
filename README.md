# Product API

API RESTful para gerenciamento de produtos, desenvolvida em Node.js com Express. Permite operações de CRUD (criar, ler, atualizar, deletar) e inclui validações robustas de entrada usando Joi.

## Descrição Geral
Esta API permite o cadastro, consulta, atualização e remoção de produtos de forma simples e eficiente, ideal para estudos, prototipagem ou como base para sistemas de catálogo.

## Objetivos
- Demonstrar a construção de uma API RESTful seguindo boas práticas.
- Garantir validação de dados de entrada.
- Fornecer exemplos claros de uso para integração com clientes HTTP (ex: Insomnia).

## Funcionalidades
- Cadastro de produtos com nome, descrição, preço e disponibilidade.
- Listagem de todos os produtos ou consulta por ID.
- Atualização total (PUT) ou parcial (PATCH) de produtos.
- Remoção de produtos.
- Validação de dados com mensagens de erro detalhadas.

## Tecnologias Utilizadas
- Node.js
- Express
- Joi (validação)
- uuid (geração de IDs únicos)

## Instruções de Instalação
1. Clone o repositório ou copie os arquivos para sua máquina.
2. No terminal, acesse a pasta do projeto:
   ```bash
   cd ai-estudos/product-api
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor:
   ```bash
   npm start
   ```
   O servidor estará disponível em: http://localhost:3000

## Endpoints

### Listar todos os produtos
**GET /products**
- Retorna um array com todos os produtos cadastrados.

### Obter produto por ID
**GET /products/:id**
- Retorna o produto correspondente ao ID informado.
- 404 se não encontrado.

### Criar novo produto
**POST /products**
- Cria um produto. Corpo (JSON):
  ```json
  {
    "name": "Camiseta",
    "description": "Camiseta 100% algodão",
    "price": 49.9,
    "inStock": true
  }
  ```
- Campos obrigatórios: `name` (string), `price` (number).
- Resposta: 201 Created com o produto criado.

### Atualizar produto (total)
**PUT /products/:id**
- Atualiza todos os campos do produto.
- Corpo igual ao POST (todos os campos obrigatórios).
- 404 se não encontrado.

### Atualizar produto (parcial)
**PATCH /products/:id**
- Atualiza um ou mais campos do produto.
- Corpo: qualquer campo válido (`name`, `description`, `price`, `inStock`).
- 404 se não encontrado.

### Deletar produto
**DELETE /products/:id**
- Remove o produto do catálogo.
- Resposta: 204 No Content.
- 404 se não encontrado.

## Exemplos de Requisições e Respostas

### Criar produto (POST /products)
**Requisição:**
```json
{
  "name": "Camiseta",
  "description": "Camiseta 100% algodão",
  "price": 49.9,
  "inStock": true
}
```
**Resposta:**
```json
{
  "id": "uuid-gerado",
  "name": "Camiseta",
  "description": "Camiseta 100% algodão",
  "price": 49.9,
  "inStock": true,
  "createdAt": "2025-10-15T12:00:00.000Z"
}
```

### Atualizar parcialmente (PATCH /products/:id)
**Requisição:**
```json
{
  "price": 39.9
}
```
**Resposta:**
```json
{
  "id": "uuid-gerado",
  "name": "Camiseta",
  "description": "Camiseta 100% algodão",
  "price": 39.9,
  "inStock": true,
  "updatedAt": "2025-10-15T12:10:00.000Z"
}
```

### Exemplo de erro de validação (POST /products)
**Requisição:**
```json
{
  "name": "",
  "price": -10
}
```
**Resposta:**
```json
{
  "error": [
    "name é obrigatório",
    "price deve ser um número maior ou igual a 0"
  ]
}
```

## Testando com Insomnia
Use o Insomnia/Insominia ou qualquer cliente HTTP para testar os endpoints. Basta importar os exemplos acima e ajustar o método/URL conforme necessário.
