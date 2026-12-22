# Vitrine Urbana — Loja Demonstrativa

Projeto demonstrativo de portfólio: loja virtual com catálogo, sacola de compras e pedido pelo WhatsApp.

> Marca, produtos, preços, prazos e contato são fictícios. Nenhuma venda real é feita nesta página.

## Funcionalidades

- Catálogo com 12 produtos em 3 categorias (roupas, calçados e acessórios)
- Busca instantânea (ignora acentos) e filtro por categoria
- Detalhes do produto em janela modal, com tamanhos/variações e quantidade
- Sacola lateral com quantidades, subtotal e total em reais
- Cupom demonstrativo (`BEMVINDA10`, 10% de desconto)
- Pedido montado automaticamente e enviado pelo WhatsApp, com itens, variações, desconto e total
- Seções de entrega, trocas, pagamento e dúvidas frequentes
- Layout responsivo, pensado primeiro para o celular
- Acessibilidade: navegação por teclado, foco visível, textos alternativos de estado e respeito a `prefers-reduced-motion`
- SEO básico: meta description, Open Graph e dados estruturados

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, grid, flexbox)
- JavaScript puro, sem dependências

## Como rodar

Abra o arquivo `index.html` no navegador ou sirva a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Como adaptar para uma loja real

1. Troque os produtos do array `PRODUTOS` em `script.js` (nome, categoria, preço, descrição e variações).
2. Substitua `WHATSAPP_LOJA` pelo número real da loja, com DDI e DDD.
3. Ajuste marca, cores e textos em `index.html` e `estilo.css`.
4. Atualize entrega, trocas, pagamento e FAQ com as condições reais da empresa.
5. Remova a faixa de projeto demonstrativo e os avisos de conteúdo fictício.

## Estrutura

```
demo-loja/
├── index.html
├── estilo.css
├── script.js
├── README.md
└── .gitignore
```
