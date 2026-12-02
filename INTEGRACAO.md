# Como integrar com o back end

Só 3 arquivos conversam com o back end. As páginas nunca usam fetch direto.

1. `.env`                       -> VITE_USE_MOCK=false e VITE_API_URL=https://sua-api.com/api
2. `src/services/productService.js` -> GET  /products
3. `src/services/orderService.js`   -> POST /orders

## Formato esperado

GET /products  ->  [
  { "id": 1, "name": "Calabresa", "description": "...", "price": 42.9,
    "category": "pizzas", "image": "/images/pizza-1.jpg",
    "featured": true, "tag": "Mais pedida" }
]

POST /orders  (corpo)  ->  { customer, payment, change, items, subtotal, deliveryFee, total }
POST /orders  (resposta) ->  { "id": "FN-1234" }

Se a sua API devolver outro formato (ex.: { data: [...] }), ajuste só
a linha de retorno dentro do service correspondente.

Dados do negócio (nome, telefone, taxa de entrega, horários): src/config/site.js
Cores e fontes: src/index.css (bloco @theme)
