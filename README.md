# Vitrine Urbana — Loja Demonstrativa

Projeto demonstrativo de portfólio: loja virtual com catálogo, sacola de compras e pedido pelo WhatsApp.

> Marca, produtos, preços, prazos e contato são fictícios. Nenhuma venda real é feita nesta página.

## Funcionalidades

- Catálogo com 12 produtos em 3 categorias (roupas, calçados e acessórios)
- Busca instantânea (ignora acentos) e filtro por categoria, com a última busca/categoria lembradas neste aparelho (`localStorage`, com botão para limpar e restauração validada)
- Tema claro/escuro conforme o aparelho (`prefers-color-scheme`), com botão manual no topo cuja escolha fica salva neste aparelho
- Detalhes do produto em janela modal, com tamanhos/variações e quantidade
- Guia de tamanhos demonstrativo nos detalhes: roupas em centímetros (busto/tórax, cintura e quadril; jeans com cintura, quadril e comprimento), calçados pelo comprimento do pé por numeração e acessórios pelas dimensões da peça — tabela acessível, com a variação selecionada destacada
- "Combine com" nos detalhes: peça complementar real do catálogo (campo `combinaCom` nos dados), com botões para ver os detalhes dela ou adicioná-la à sacola
- Frete estimado demonstrativo na sacola: campo de CEP com máscara `00000-000` e validação de formato, valor e prazo fictícios por faixa do primeiro dígito do CEP (tabela exibida na sacola), refletidos no total estimado, no pagamento demonstrativo e na mensagem do WhatsApp, sempre rotulados como demonstração e sem cobrança real
- Sacola lateral com quantidades, subtotal e total em reais
- Cupom demonstrativo (`BEMVINDA10`, 10% de desconto)
- Pedido montado automaticamente e enviado pelo WhatsApp, com itens, variações, desconto e total
- Aviso de últimas unidades em produtos selecionados, com estoque demonstrativo nos dados (`estoqueDemo`) e selo rotulado como demonstrativo no card e nos detalhes — sem urgência inventada
- Compra rápida pelo WhatsApp: botão em cada produto e nos detalhes, com mensagem pronta (produto, variação, quantidade e preço) para o número fictício, além do fluxo da sacola
- Barra fixa no celular com sacola (contador sincronizado) e botão de pedido/orçamento pelo WhatsApp sempre visível, com espaço reservado para não cobrir o conteúdo
- Seção de troca fácil com passo a passo e prazo fictício demonstrativo (30 dias), também explicada no FAQ
- Prova social honesta e rotulada: nada de depoimento, nome ou avaliação inventados — a seção mostra o que dá para conferir na página e reserva o espaço para avaliações reais numa loja de verdade
- Provador de combinações: montar um look escolhendo roupa, calçado e acessório reais do catálogo (com a variação de cada peça), prévia visual com os gradientes/iniciais dos cards, total do look, botão para adicionar o look inteiro à sacola de uma vez e combinação salva neste navegador (`localStorage`, validada ao voltar, com botão para apagar)
- Lista de desejos compartilhável: favoritar produtos no card ou nos detalhes, lista persistida neste aparelho (até 12 peças), link compartilhável que codifica só os ids na URL (`?desejos=1,5,10#desejos`, sem servidor e sem dado pessoal), botões de copiar e compartilhar (compartilhamento do aparelho quando disponível, com cópia como reserva); quem abre o link vê a lista demonstrativa recebida — ids inválidos, repetidos ou excedentes são ignorados e avisados — e pode adicionar as peças à sacola ou salvar na própria lista, sem apagar a lista que já tinha
- Atendimento inicial com perguntas rápidas: fluxo curto (para quem, ocasião, tamanho e faixa de preço) que sugere peças reais do catálogo (no máximo uma por categoria) dentro da faixa escolhida, com variação conforme o tamanho (roupa P–GG, jeans correspondente, faixa de calçado; tamanho incerto vai marcado para confirmar), total demonstrativo, botão para adicionar a sugestão à sacola e mensagem de orçamento pronta para o WhatsApp fictício
- Internet fraca/offline: service worker (`sw.js`) com cache versionado da parte essencial (`index.html`, `estilo.css`, `script.js`); página com rede primeiro e cópia guardada como reserva, estilos/script servidos da cópia e atualizados em segundo plano, caches antigos removidos na ativação e aviso visível quando a conexão cai. O registro é protegido (só em `http`/`https` com suporte, com falhas ignoradas), então abrir o `index.html` direto via `file://` continua funcionando, apenas sem a cópia offline
- Velocidade: script com `defer`, `preconnect` para as fontes e `display=swap`; a página não usa imagens, então não há mídia para carregar com lazy
- Etapa de pagamento demonstrativa na sacola: Pix, cartão de crédito com parcelas ou pagar na entrega/retirada, com tela de confirmação (total já com desconto do cupom)
- Seções de entrega, trocas, pagamento e dúvidas frequentes
- Layout responsivo, pensado primeiro para o celular
- Movimento cinematográfico: hero em camadas com título revelado palavra por palavra, parallax leve, revelação escalonada por rolagem, contadores do próprio catálogo, barra de progresso de leitura e microinterações nos botões e cartões (CSS + JS puro, só `transform`/`opacity`, desligado com `prefers-reduced-motion`)
- Acessibilidade: navegação por teclado (Esc fecha modal/sacola, Tab circula dentro da sacola, fundo inerte com a sacola aberta e foco devolvido a quem abriu), foco visível nos dois temas, labels/`aria-*` nos campos e botões, contraste legível no claro e no escuro e respeito a `prefers-reduced-motion`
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

1. Troque os produtos do array `PRODUTOS` em `script.js` (nome, categoria, preço, descrição, variações e `combinaCom` apontando para o `id` de outra peça do catálogo). Ajuste as tabelas do guia de tamanhos (`GUIA_ROUPAS`, `GUIA_JEANS`, `GUIA_PES_CM`, `GUIA_ACESSORIOS`) e as faixas de frete (`FAIXAS_FRETE_DEMO`) para os valores reais — ou ligue o frete a um serviço de cotação de verdade. O campo opcional `estoqueDemo` só deve virar estoque real se a loja tiver controle de estoque de verdade; sem isso, remova o campo para não exibir aviso de últimas unidades.
2. Substitua `WHATSAPP_LOJA` pelo número real da loja, com DDI e DDD.
3. Ajuste marca, cores e textos em `index.html` e `estilo.css`.
4. Atualize entrega, trocas, pagamento e FAQ com as condições reais da empresa.
5. Remova a faixa de projeto demonstrativo e os avisos de conteúdo fictício.
6. Ao publicar mudanças em `index.html`, `estilo.css` ou `script.js`, suba a versão do cache em `sw.js` (constante `CACHE`, ex.: `vitrine-urbana-demo-v2`) para quem já visitou receber a versão nova; o service worker só funciona servindo a pasta por `http`/`https` (em `localhost` também), nunca via `file://`.

## Estrutura

```
demo-loja/
├── index.html
├── estilo.css
├── script.js
├── sw.js
├── README.md
└── .gitignore
```
