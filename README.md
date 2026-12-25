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
- Aviso de últimas unidades em produtos selecionados, com estoque demonstrativo nos dados (`estoqueDemo`) e selo rotulado como demonstrativo no card e nos detalhes — sem urgência inventada
- Compra rápida pelo WhatsApp: botão em cada produto e nos detalhes, com mensagem pronta (produto, variação, quantidade e preço) para o número fictício, além do fluxo da sacola
- Barra fixa no celular com sacola (contador sincronizado) e botão de pedido/orçamento pelo WhatsApp sempre visível, com espaço reservado para não cobrir o conteúdo
- Seção de troca fácil com passo a passo e prazo fictício demonstrativo (30 dias), também explicada no FAQ
- Prova social honesta e rotulada: nada de depoimento, nome ou avaliação inventados — a seção mostra o que dá para conferir na página e reserva o espaço para avaliações reais numa loja de verdade
- Velocidade: script com `defer`, `preconnect` para as fontes e `display=swap`; a página não usa imagens, então não há mídia para carregar com lazy
- Etapa de pagamento demonstrativa na sacola: Pix, cartão de crédito com parcelas ou pagar na entrega/retirada, com tela de confirmação (total já com desconto do cupom)
- Seções de entrega, trocas, pagamento e dúvidas frequentes
- Layout responsivo, pensado primeiro para o celular
- Movimento cinematográfico: hero em camadas com título revelado palavra por palavra, parallax leve, revelação escalonada por rolagem, contadores do próprio catálogo, barra de progresso de leitura e microinterações nos botões e cartões (CSS + JS puro, só `transform`/`opacity`, desligado com `prefers-reduced-motion`)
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

## Pagamento (demonstrativo)

A página tem uma etapa de pagamento no fechamento, com três opções:

- **Pix** — QR Code ilustrativo e código copia-e-cola fictício
- **Cartão de crédito** — formulário demonstrativo com máscara, conferência de formato e parcelas (use o cartão de teste `4242 4242 4242 4242`)
- **Pagar na entrega ou retirada**

É uma **simulação visual**: nenhum pagamento real é processado, nenhum dado de cartão é enviado para servidor ou armazenado, e a tela de confirmação deixa isso explícito.

Num projeto real, o pagamento entra por um **provedor/gateway reconhecido** (Pix e cartão): o cliente paga na página segura do provedor ou com os dados trafegando direto para ele — o site **nunca armazena número de cartão**. A confirmação do pagamento chega ao sistema por **webhook verificado** (assinatura conferida) do provedor, e só então o pedido/agendamento é dado como pago.

## Como adaptar para uma loja real

1. Troque os produtos do array `PRODUTOS` em `script.js` (nome, categoria, preço, descrição e variações). O campo opcional `estoqueDemo` só deve virar estoque real se a loja tiver controle de estoque de verdade; sem isso, remova o campo para não exibir aviso de últimas unidades.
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
