// Vitrine Urbana — loja demonstrativa de portfólio.
// Marca, produtos, preços e contato fictícios. Troque WHATSAPP_LOJA pelo número real ao adaptar.
const WHATSAPP_LOJA = "5500000000000"; // número fictício demonstrativo
const CUPONS = { "BEMVINDA10": 0.10 };

const PRODUTOS = [
  { id: 1, nome: "Camiseta Essencial", categoria: "Roupas", preco: 79.90, estoqueDemo: 3, selo: "Mais vendida", cor: "linear-gradient(145deg,#7c2d12,#ea580c)", inicial: "C", descricao: "Algodão macio, modelagem reta e gola reforçada para o uso diário.", variacoes: ["P", "M", "G", "GG"], combinaCom: 2, rotuloVariacao: "Tamanho" },
  { id: 2, nome: "Calça Jeans Reta", categoria: "Roupas", preco: 189.90, selo: "Nova", cor: "linear-gradient(145deg,#1e3a5f,#2563eb)", inicial: "J", descricao: "Jeans com elastano, cintura média e barra clássica que combina com tudo.", variacoes: ["38", "40", "42", "44", "46"], combinaCom: 5, rotuloVariacao: "Numeração" },
  { id: 3, nome: "Vestido Midi Floral", categoria: "Roupas", preco: 219.90, selo: "", cor: "linear-gradient(145deg,#831843,#db2777)", inicial: "V", descricao: "Tecido leve com caimento solto, ideal para dias quentes e ocasiões especiais.", variacoes: ["P", "M", "G"], combinaCom: 6, rotuloVariacao: "Tamanho" },
  { id: 4, nome: "Jaqueta Corta-Vento", categoria: "Roupas", preco: 249.90, selo: "Coleção", cor: "linear-gradient(145deg,#134e4a,#0d9488)", inicial: "J", descricao: "Leve, com capuz e bolsos com zíper para proteger do vento e da garoa.", variacoes: ["P", "M", "G", "GG"], combinaCom: 1, rotuloVariacao: "Tamanho" },
  { id: 5, nome: "Tênis Urbano Branco", categoria: "Calçados", preco: 299.90, estoqueDemo: 2, selo: "Mais vendido", cor: "linear-gradient(145deg,#44403c,#a8a29e)", inicial: "T", descricao: "Solado macio e cabedal respirável para caminhar o dia todo com conforto.", variacoes: ["36", "37", "38", "39", "40", "41", "42"], combinaCom: 2, rotuloVariacao: "Numeração" },
  { id: 6, nome: "Sandália Conforto", categoria: "Calçados", preco: 129.90, selo: "", cor: "linear-gradient(145deg,#92400e,#f59e0b)", inicial: "S", descricao: "Palmilha anatômica e tiras ajustáveis para acompanhar sua rotina.", variacoes: ["34", "35", "36", "37", "38", "39"], combinaCom: 3, rotuloVariacao: "Numeração" },
  { id: 7, nome: "Bota Cano Curto", categoria: "Calçados", preco: 349.90, selo: "Coleção", cor: "linear-gradient(145deg,#292524,#78350f)", inicial: "B", descricao: "Acabamento fosco e salto baixo estável, perfeita para o inverno urbano.", variacoes: ["35", "36", "37", "38", "39", "40"], combinaCom: 2, rotuloVariacao: "Numeração" },
  { id: 8, nome: "Bolsa Transversal", categoria: "Acessórios", preco: 159.90, estoqueDemo: 4, selo: "", cor: "linear-gradient(145deg,#581c87,#9333ea)", inicial: "B", descricao: "Compartimentos internos e alça regulável para levar o essencial com estilo.", variacoes: ["Preta", "Caramelo", "Off-white"], combinaCom: 9, rotuloVariacao: "Cor" },
  { id: 9, nome: "Óculos de Sol Retrô", categoria: "Acessórios", preco: 119.90, selo: "Nova", cor: "linear-gradient(145deg,#713f12,#eab308)", inicial: "Ó", descricao: "Armação leve com proteção UV e estojo rígido incluso.", variacoes: ["Tartaruga", "Preto"], combinaCom: 10, rotuloVariacao: "Cor" },
  { id: 10, nome: "Boné Aba Curva", categoria: "Acessórios", preco: 69.90, selo: "", cor: "linear-gradient(145deg,#14532d,#22c55e)", inicial: "B", descricao: "Tecido respirável e fecho ajustável, um clássico para qualquer look.", variacoes: ["Preto", "Bege", "Azul"], combinaCom: 1, rotuloVariacao: "Cor" },
  { id: 11, nome: "Relógio Minimalista", categoria: "Acessórios", preco: 279.90, estoqueDemo: 2, selo: "Destaque", cor: "linear-gradient(145deg,#0f172a,#475569)", inicial: "R", descricao: "Mostrador limpo, pulseira em couro sintético e resistência a respingos.", variacoes: ["Preto", "Marrom"], combinaCom: 4, rotuloVariacao: "Pulseira" },
  { id: 12, nome: "Mochila Urbana", categoria: "Acessórios", preco: 199.90, selo: "", cor: "linear-gradient(145deg,#7f1d1d,#ef4444)", inicial: "M", descricao: "Bolso acolchoado para notebook e vários compartimentos organizadores.", variacoes: ["Cinza", "Preta"], combinaCom: 5, rotuloVariacao: "Cor" }
];

const estado = { categoria: "Todas", busca: "", sacola: [], cupom: null, produtoModal: null, variacaoModal: null, frete: null, favoritos: [], desejosCompartilhados: [], sugestao: null };

/* Persistência local segura: tema e última busca/filtro ficam só
   neste aparelho. Qualquer falha (modo privado, cota) é ignorada
   e a página segue funcionando sem lembrar. */
const CHAVE_TEMA = "vitrine-urbana:tema";
const CHAVE_FILTROS = "vitrine-urbana:filtros";
const CHAVE_DESEJOS = "vitrine-urbana:desejos";
const CHAVE_LOOK = "vitrine-urbana:look";
function lerLocal(chave) { try { return window.localStorage.getItem(chave); } catch { return null; } }
function gravarLocal(chave, valor) { try { window.localStorage.setItem(chave, valor); } catch { /* segue sem salvar */ } }
function apagarLocal(chave) { try { window.localStorage.removeItem(chave); } catch { /* segue sem apagar */ } }

function salvarFiltros() {
  gravarLocal(CHAVE_FILTROS, JSON.stringify({ categoria: estado.categoria, busca: estado.busca }));
}
function restaurarFiltros() {
  try {
    const dados = JSON.parse(lerLocal(CHAVE_FILTROS) || "null");
    if (!dados || typeof dados !== "object") return;
    if (typeof dados.categoria === "string" && categorias().includes(dados.categoria)) estado.categoria = dados.categoria;
    if (typeof dados.busca === "string") estado.busca = dados.busca.slice(0, 80);
  } catch { /* valor salvo inválido: começa do padrão */ }
}
function atualizarLimparFiltros() {
  const botao = $("#limpar-filtros");
  if (botao) botao.hidden = !(estado.busca.trim() || estado.categoria !== "Todas");
}

/* Tema claro/escuro: o script no <head> já aplicou a escolha salva
   ou a do aparelho; aqui o botão alterna e salva, e mudanças do
   aparelho só valem enquanto não houver escolha manual salva. */
function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  document.documentElement.style.colorScheme = tema === "escuro" ? "dark" : "light";
  const botao = $("#alternar-tema");
  if (botao) {
    const escuro = tema === "escuro";
    botao.textContent = escuro ? "Tema claro" : "Tema escuro";
    botao.setAttribute("aria-pressed", String(escuro));
    botao.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
  }
}
function iniciarTema() {
  aplicarTema(document.documentElement.dataset.tema === "escuro" ? "escuro" : "claro");
  $("#alternar-tema").addEventListener("click", () => {
    const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    gravarLocal(CHAVE_TEMA, novo);
    aplicarTema(novo);
  });
  const midia = window.matchMedia("(prefers-color-scheme: dark)");
  const aoMudarAparelho = (e) => {
    const salvo = lerLocal(CHAVE_TEMA);
    if (salvo !== "claro" && salvo !== "escuro") aplicarTema(e.matches ? "escuro" : "claro");
  };
  if (midia.addEventListener) midia.addEventListener("change", aoMudarAparelho);
}

/* Frete estimado demonstrativo: valor e prazo fictícios, definidos
   só pela faixa do primeiro dígito do CEP (tabela exibida na sacola).
   Nada é cobrado; serve para mostrar como a estimativa apareceria. */
const FAIXAS_FRETE_DEMO = [
  { ate: 1, valor: 14.90, prazo: "2 a 4 dias úteis" },
  { ate: 3, valor: 19.90, prazo: "3 a 6 dias úteis" },
  { ate: 6, valor: 24.90, prazo: "5 a 9 dias úteis" },
  { ate: 9, valor: 29.90, prazo: "7 a 12 dias úteis" }
];
function estimarFreteDemo(cepFormatado) {
  const primeiroDigito = Number(cepFormatado[0]);
  const faixa = FAIXAS_FRETE_DEMO.find((f) => primeiroDigito <= f.ate);
  return { cep: cepFormatado, valor: faixa.valor, prazo: faixa.prazo };
}

const $ = (s) => document.querySelector(s);
const moeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const normalizar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Estoque apenas demonstrativo (campo estoqueDemo em alguns produtos):
// mostra como o aviso de últimas unidades apareceria numa loja real,
// sem criar urgência falsa — o selo diz que é demonstrativo.
const LIMITE_ULTIMAS_UNIDADES = 5;
function textoEstoqueDemo(produto) {
  if (!Number.isFinite(produto.estoqueDemo) || produto.estoqueDemo > LIMITE_ULTIMAS_UNIDADES) return "";
  return `Últimas unidades — estoque demonstrativo: ${produto.estoqueDemo}`;
}

// Compra rápida: monta a mensagem de um único produto (com variação,
// quantidade e preço) para o WhatsApp fictício, sem passar pela sacola.
function comprarRapidoWhatsApp(produto, variacao, quantidade = 1, confirmarVariacao = false) {
  const qtd = Math.max(1, Math.min(10, quantidade || 1));
  let mensagem = "Olá! Quero comprar este produto na Vitrine Urbana:\n\n";
  mensagem += `• ${qtd}x ${produto.nome} (${produto.rotuloVariacao}: ${variacao}${confirmarVariacao ? " — confirmar no atendimento" : ""}) — ${moeda(produto.preco)} un.`;
  mensagem += `\nTotal do item: ${moeda(produto.preco * qtd)}`;
  mensagem += "\n\nPode me passar as opções de entrega e pagamento?";
  window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
}

/* Guia de tamanhos demonstrativo, coerente por categoria:
   roupas em centímetros, calçados pelo comprimento do pé e
   acessórios pelas dimensões da peça. Medidas fictícias. */
const GUIA_ROUPAS = {
  colunas: ["Tamanho", "Busto/Tórax (cm)", "Cintura (cm)", "Quadril (cm)"],
  linhas: { P: ["86–90", "68–72", "94–98"], M: ["92–96", "74–78", "100–104"], G: ["98–104", "80–86", "106–112"], GG: ["106–112", "88–94", "114–120"] }
};
const GUIA_JEANS = {
  colunas: ["Numeração", "Cintura (cm)", "Quadril (cm)", "Comprimento (cm)"],
  linhas: { "38": ["72", "96", "100"], "40": ["76", "100", "101"], "42": ["80", "104", "102"], "44": ["84", "108", "103"], "46": ["88", "112", "104"] }
};
const GUIA_PES_CM = { "34": "22,5", "35": "23,2", "36": "23,9", "37": "24,6", "38": "25,3", "39": "26,0", "40": "26,7", "41": "27,4", "42": "28,1" };
const GUIA_ACESSORIOS = {
  8: [["Altura × largura × profundidade", "24 × 32 × 10 cm"], ["Alça regulável", "55 a 110 cm"]],
  9: [["Lente", "52 mm"], ["Ponte", "20 mm"], ["Haste", "145 mm"]],
  10: [["Circunferência ajustável", "56 a 60 cm"], ["Aba", "7 cm"]],
  11: [["Caixa", "40 mm"], ["Pulseira (pulso)", "18 a 22 cm"]],
  12: [["Altura × largura × profundidade", "42 × 30 × 14 cm"], ["Bolso para notebook", "até 15,6 polegadas"]]
};
function guiaDoProduto(produto) {
  if (produto.categoria === "Calçados") {
    return {
      legenda: `Comprimento do pé por numeração — ${produto.nome} (medidas demonstrativas)`,
      colunas: ["Numeração", "Pé (cm)"],
      linhas: produto.variacoes.map((v) => [v, GUIA_PES_CM[v] || "—"])
    };
  }
  if (produto.categoria === "Acessórios") {
    return {
      legenda: `Dimensões da peça — ${produto.nome} (medidas demonstrativas)`,
      colunas: ["Medida", "Tamanho demonstrativo"],
      linhas: GUIA_ACESSORIOS[produto.id] || [["Tamanho", "Único, ajustável"]]
    };
  }
  const guia = produto.variacoes.every((v) => /^\d+$/.test(v)) ? GUIA_JEANS : GUIA_ROUPAS;
  return {
    legenda: `Medidas do corpo por ${produto.rotuloVariacao.toLowerCase()} — ${produto.nome} (medidas demonstrativas)`,
    colunas: guia.colunas,
    linhas: produto.variacoes.map((v) => [v, ...(guia.linhas[v] || ["—", "—", "—"])])
  };
}
function renderizarGuia() {
  const produto = estado.produtoModal;
  const guia = guiaDoProduto(produto);
  const cabecalho = guia.colunas.map((c) => `<th scope="col">${c}</th>`).join("");
  const corpo = guia.linhas.map((linha) => {
    const selecionada = linha[0] === estado.variacaoModal;
    const celulas = linha.map((celula, i) =>
      i === 0 ? `<th scope="row">${celula}${selecionada ? ' <span class="sr-only">(variação selecionada)</span>' : ""}</th>` : `<td>${celula}</td>`
    ).join("");
    return `<tr${selecionada ? ' class="selecionada"' : ""}>${celulas}</tr>`;
  }).join("");
  $("#modal-guia-conteudo").innerHTML = `
    <div class="guia-tabela-envolve" tabindex="0" role="region" aria-label="Tabela do guia de tamanhos demonstrativo">
      <table class="guia-tabela">
        <caption>${guia.legenda}</caption>
        <thead><tr>${cabecalho}</tr></thead>
        <tbody>${corpo}</tbody>
      </table>
    </div>
    <p class="guia-nota">Medidas fictícias desta demonstração. Numa loja real, confira as medidas da peça e, na dúvida entre dois tamanhos, escolha o maior.</p>`;
}

/* "Combine com": peça complementar real do catálogo, indicada no
   campo combinaCom de cada produto. Ver abre os detalhes dela;
   adicionar usa a primeira variação, dita no próprio botão. */
function renderizarCombine() {
  const alvo = PRODUTOS.find((p) => p.id === estado.produtoModal.combinaCom);
  const caixa = $("#modal-combine");
  if (!alvo) { caixa.innerHTML = ""; return; }
  caixa.innerHTML = `
    <div class="combine-cartao">
      <div class="combine-visual" style="background:${alvo.cor}" aria-hidden="true">${alvo.inicial}</div>
      <div class="combine-info">
        <strong>${alvo.nome}</strong>
        <span>${alvo.categoria} · ${alvo.rotuloVariacao}: ${alvo.variacoes.join(", ")}</span>
        <span class="preco">${moeda(alvo.preco)}</span>
      </div>
      <div class="combine-acoes">
        <button type="button" class="combine-ver" data-combine-ver="${alvo.id}" aria-label="Ver detalhes de ${alvo.nome}, peça que combina com ${estado.produtoModal.nome}">Ver peça</button>
        <button type="button" class="combine-adicionar" data-combine-adicionar="${alvo.id}" aria-label="Adicionar ${alvo.nome} (${alvo.rotuloVariacao}: ${alvo.variacoes[0]}) à sacola">Adicionar (${alvo.variacoes[0]})</button>
      </div>
    </div>`;
  caixa.querySelector("[data-combine-ver]").addEventListener("click", () => abrirModal(alvo.id));
  caixa.querySelector("[data-combine-adicionar]").addEventListener("click", () => {
    focoAntesDaSacola = focoAntesDoModal;
    $("#modal-produto").close();
    adicionarASacola(alvo, alvo.variacoes[0], 1);
  });
}

function categorias() {
  return ["Todas", ...new Set(PRODUTOS.map((p) => p.categoria))];
}

function renderizarFiltros() {
  $("#filtros").innerHTML = categorias().map((c) =>
    `<button type="button" data-categoria="${c}" aria-pressed="${estado.categoria === c}">${c}</button>`
  ).join("");
  document.querySelectorAll("#filtros button").forEach((b) => {
    b.addEventListener("click", () => { estado.categoria = b.dataset.categoria; salvarFiltros(); renderizarFiltros(); renderizarCatalogo(); });
  });
}

function produtosFiltrados() {
  return PRODUTOS.filter((p) => {
    const okCategoria = estado.categoria === "Todas" || p.categoria === estado.categoria;
    const okBusca = !estado.busca || normalizar(p.nome + " " + p.categoria).includes(normalizar(estado.busca));
    return okCategoria && okBusca;
  });
}

function renderizarCatalogo() {
  atualizarLimparFiltros();
  const lista = produtosFiltrados();
  $("#resultado").textContent = lista.length === 1 ? "1 produto encontrado" : `${lista.length} produtos encontrados`;
  $("#vazio").hidden = lista.length > 0;
  $("#grade").innerHTML = lista.map((p) => `
    <article class="cartao revelar visivel">
      <div class="cartao-visual" style="background:${p.cor}" aria-hidden="true">
        ${p.selo ? `<small>${p.selo}</small>` : ""}${p.inicial}
      </div>
      <div class="cartao-corpo">
        <p class="selo">${p.categoria}</p>
        <h3>${p.nome}</h3>
        <p>${p.descricao}</p>
        <p class="preco">${moeda(p.preco)}</p>
        ${textoEstoqueDemo(p) ? `<p class="estoque-demo">${textoEstoqueDemo(p)}</p>` : ""}
        <div class="cartao-acoes">
          <button type="button" class="ver" data-ver="${p.id}" aria-haspopup="dialog" aria-label="Ver detalhes de ${p.nome}">Ver detalhes</button>
          <button type="button" class="adicionar" data-adicionar="${p.id}" aria-label="Adicionar ${p.nome} (${p.rotuloVariacao}: ${p.variacoes[0]}) à sacola">Adicionar</button>
          <button type="button" class="comprar-whats" data-whats="${p.id}" aria-label="Comprar ${p.nome} pelo WhatsApp">Comprar pelo WhatsApp</button>
          <button type="button" class="favoritar" data-favoritar="${p.id}" aria-pressed="${estado.favoritos.includes(p.id)}" aria-label="${estado.favoritos.includes(p.id) ? "Remover" : "Favoritar"} ${p.nome}">${estado.favoritos.includes(p.id) ? "♥ Favoritado" : "♡ Favoritar"}</button>
        </div>
      </div>
    </article>`).join("");
  document.querySelectorAll("[data-ver]").forEach((b) => b.addEventListener("click", () => abrirModal(Number(b.dataset.ver))));
  document.querySelectorAll("[data-adicionar]").forEach((b) => b.addEventListener("click", () => {
    const produto = PRODUTOS.find((p) => p.id === Number(b.dataset.adicionar));
    adicionarASacola(produto, produto.variacoes[0], 1);
  }));
  document.querySelectorAll("[data-whats]").forEach((b) => b.addEventListener("click", () => {
    const produto = PRODUTOS.find((p) => p.id === Number(b.dataset.whats));
    // No card ainda não há variação escolhida: vai a primeira como
    // referência, e a pessoa confirma ou troca no atendimento.
    comprarRapidoWhatsApp(produto, produto.variacoes[0], 1, true);
  }));
  document.querySelectorAll("[data-favoritar]").forEach((b) => b.addEventListener("click", () => {
    alternarFavorito(Number(b.dataset.favoritar));
  }));
}

let focoAntesDoModal = null;
function abrirModal(id) {
  const p = PRODUTOS.find((item) => item.id === id);
  if (!p) return;
  const modal = $("#modal-produto");
  if (!modal.open) focoAntesDoModal = document.activeElement;
  estado.produtoModal = p;
  estado.variacaoModal = p.variacoes[0];
  $("#modal-visual").style.background = p.cor;
  $("#modal-visual").textContent = p.inicial;
  $("#modal-categoria").textContent = p.categoria;
  $("#modal-nome").textContent = p.nome;
  $("#modal-descricao").textContent = p.descricao;
  $("#modal-preco").textContent = moeda(p.preco);
  const estoqueModal = $("#modal-estoque");
  estoqueModal.textContent = textoEstoqueDemo(p);
  estoqueModal.hidden = !textoEstoqueDemo(p);
  $("#legenda-variacao").textContent = p.rotuloVariacao;
  $("#modal-quantidade").value = 1;
  $("#modal-guia").open = false;
  renderizarVariacoes();
  renderizarGuia();
  renderizarCombine();
  atualizarBotaoFavoritoModal();
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $("#fechar-modal").focus();
}

function renderizarVariacoes() {
  const p = estado.produtoModal;
  $("#modal-variacoes").innerHTML = p.variacoes.map((v) =>
    `<button type="button" data-variacao="${v}" aria-pressed="${estado.variacaoModal === v}" aria-label="${p.rotuloVariacao} ${v}">${v}</button>`
  ).join("");
  document.querySelectorAll("#modal-variacoes button").forEach((b) => {
    b.addEventListener("click", () => {
      estado.variacaoModal = b.dataset.variacao;
      renderizarVariacoes();
      renderizarGuia();
      const atual = document.querySelector(`#modal-variacoes button[data-variacao="${CSS.escape(estado.variacaoModal)}"]`);
      if (atual) atual.focus();
    });
  });
}

function adicionarASacola(produto, variacao, quantidade, abrir = true) {
  const existente = estado.sacola.find((i) => i.id === produto.id && i.variacao === variacao);
  if (existente) existente.quantidade = Math.min(10, existente.quantidade + quantidade);
  else estado.sacola.push({ id: produto.id, nome: produto.nome, preco: produto.preco, variacao, quantidade });
  renderizarSacola();
  if (abrir) abrirSacola();
}

/* Look, lista de desejos e sugestão entram de uma vez só:
   a sacola abre uma única vez, já com todas as peças. */
function adicionarVariosASacola(itens) {
  itens.forEach(({ produto, variacao }) => adicionarASacola(produto, variacao, 1, false));
  if (itens.length) abrirSacola();
}

function totais() {
  const subtotal = estado.sacola.reduce((s, i) => s + i.preco * i.quantidade, 0);
  const desconto = estado.cupom ? subtotal * CUPONS[estado.cupom] : 0;
  // Frete só entra no total com itens na sacola e CEP já estimado.
  const frete = estado.frete && estado.sacola.length > 0 ? estado.frete.valor : 0;
  return { subtotal, desconto, frete, total: subtotal - desconto + frete };
}

function renderizarSacola() {
  const itens = estado.sacola;
  const totalItens = itens.reduce((s, i) => s + i.quantidade, 0);
  $("#contador-sacola").textContent = totalItens;
  $("#contador-sacola-mobile").textContent = totalItens;
  $("#sacola-vazia").hidden = itens.length > 0;
  $("#sacola-itens").innerHTML = itens.map((i, indice) => `
    <div class="item">
      <div>
        <h3>${i.nome}</h3>
        <p>${i.variacao} · ${moeda(i.preco)} un.</p>
      </div>
      <div class="controles">
        <button type="button" data-diminuir="${indice}" aria-label="Diminuir quantidade de ${i.nome}">−</button>
        <strong aria-label="quantidade">${i.quantidade}</strong>
        <button type="button" data-aumentar="${indice}" aria-label="Aumentar quantidade de ${i.nome}">+</button>
      </div>
      <p><strong>${moeda(i.preco * i.quantidade)}</strong></p>
      <button type="button" class="remover" data-remover="${indice}">Remover</button>
    </div>`).join("");
  document.querySelectorAll("[data-aumentar]").forEach((b) => b.addEventListener("click", () => {
    const item = estado.sacola[Number(b.dataset.aumentar)];
    item.quantidade = Math.min(10, item.quantidade + 1); renderizarSacola();
  }));
  document.querySelectorAll("[data-diminuir]").forEach((b) => b.addEventListener("click", () => {
    const item = estado.sacola[Number(b.dataset.diminuir)];
    item.quantidade -= 1;
    if (item.quantidade < 1) estado.sacola.splice(Number(b.dataset.diminuir), 1);
    renderizarSacola();
  }));
  document.querySelectorAll("[data-remover]").forEach((b) => b.addEventListener("click", () => {
    estado.sacola.splice(Number(b.dataset.remover), 1); renderizarSacola();
  }));
  const t = totais();
  $("#subtotal").textContent = moeda(t.subtotal);
  $("#linha-desconto").hidden = t.desconto === 0;
  $("#desconto").textContent = "− " + moeda(t.desconto);
  $("#frete-valor").textContent = estado.frete
    ? `${moeda(estado.frete.valor)} para o CEP ${estado.frete.cep}`
    : "a estimar pelo CEP";
  $("#linha-prazo").hidden = !estado.frete;
  $("#prazo-frete").textContent = estado.frete ? estado.frete.prazo : "";
  $("#total").textContent = moeda(t.total);
  $("#enviar-pedido").disabled = itens.length === 0;
  $("#ir-pagamento").disabled = itens.length === 0;
}

let focoAntesDaSacola = null;
function definirFundoInerte(inerte) {
  // Enquanto a sacola está aberta, o fundo sai da navegação por
  // teclado e da leitura assistiva (quando o navegador suporta).
  document.querySelectorAll("header.topo, main, footer, .barra-pedido-mobile, .faixa-demo")
    .forEach((el) => { if ("inert" in el) el.inert = inerte; });
}
function abrirSacola() {
  const sacola = $("#sacola");
  if (sacola.hidden && document.activeElement && document.activeElement !== document.body) {
    focoAntesDaSacola = document.activeElement;
  }
  sacola.hidden = false;
  $("#fundo").hidden = false;
  $("#abrir-sacola").setAttribute("aria-expanded", "true");
  $("#abrir-sacola-mobile").setAttribute("aria-expanded", "true");
  definirFundoInerte(true);
  $("#fechar-sacola").focus();
}
function fecharSacola() {
  $("#sacola").hidden = true;
  $("#fundo").hidden = true;
  $("#abrir-sacola").setAttribute("aria-expanded", "false");
  $("#abrir-sacola-mobile").setAttribute("aria-expanded", "false");
  definirFundoInerte(false);
  const destino = focoAntesDaSacola && document.contains(focoAntesDaSacola)
    ? focoAntesDaSacola : $("#abrir-sacola");
  focoAntesDaSacola = null;
  destino.focus();
}

function enviarPedido() {
  const t = totais();
  const linhas = estado.sacola.map((i) => `• ${i.quantidade}x ${i.nome} (${i.variacao}) — ${moeda(i.preco * i.quantidade)}`);
  const nome = $("#nome-cliente").value.trim();
  const obs = $("#observacoes").value.trim();
  let mensagem = "Olá! Quero fazer um pedido na Vitrine Urbana:\n\n" + linhas.join("\n");
  mensagem += `\n\nSubtotal: ${moeda(t.subtotal)}`;
  if (t.desconto > 0) mensagem += `\nDesconto (${estado.cupom}): − ${moeda(t.desconto)}`;
  if (estado.frete) {
    mensagem += `\nFrete estimado (demonstrativo) para o CEP ${estado.frete.cep}: ${moeda(estado.frete.valor)}`;
    mensagem += `\nPrazo estimado (demonstrativo): ${estado.frete.prazo}`;
  } else {
    mensagem += "\nFrete: a estimar (posso informar meu CEP no atendimento)";
  }
  mensagem += `\nTotal estimado: ${moeda(t.total)}`;
  if (window.formaPagamentoDemo) mensagem += `\nPagamento: ${window.formaPagamentoDemo}`;
  if (nome) mensagem += `\n\nNome: ${nome}`;
  if (obs) mensagem += `\nObservações: ${obs}`;
  window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
}

$("#busca").addEventListener("input", (e) => { estado.busca = e.target.value; salvarFiltros(); renderizarCatalogo(); });
$("#limpar-filtros").addEventListener("click", () => {
  estado.busca = "";
  estado.categoria = "Todas";
  $("#busca").value = "";
  apagarLocal(CHAVE_FILTROS);
  renderizarFiltros();
  renderizarCatalogo();
  $("#busca").focus();
});

/* CEP demonstrativo: máscara 00000-000, validação de formato e
   estimativa fictícia por faixa. Editar o CEP invalida a estimativa
   anterior para o total nunca mostrar um frete de outro CEP. */
$("#cep").addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 8);
  e.target.value = digitos.length > 5 ? digitos.slice(0, 5) + "-" + digitos.slice(5) : digitos;
  e.target.removeAttribute("aria-invalid");
  if (estado.frete && e.target.value !== estado.frete.cep) {
    estado.frete = null;
    $("#cep-msg").textContent = "CEP alterado: calcule a estimativa novamente.";
    renderizarSacola();
  }
});
$("#form-frete").addEventListener("submit", (e) => {
  e.preventDefault();
  const campo = $("#cep");
  const digitos = campo.value.replace(/\D/g, "");
  if (!/^\d{8}$/.test(digitos) || digitos === "00000000") {
    estado.frete = null;
    campo.setAttribute("aria-invalid", "true");
    $("#cep-msg").textContent = "Informe um CEP válido no formato 00000-000 para estimar o frete demonstrativo.";
    renderizarSacola();
    campo.focus();
    return;
  }
  campo.value = digitos.slice(0, 5) + "-" + digitos.slice(5);
  campo.removeAttribute("aria-invalid");
  estado.frete = estimarFreteDemo(campo.value);
  $("#cep-msg").textContent =
    `Frete estimado demonstrativo para o CEP ${estado.frete.cep}: ${moeda(estado.frete.valor)}, prazo de ${estado.frete.prazo}. Valor fictício, sem cobrança real.`;
  renderizarSacola();
});
$("#abrir-sacola").addEventListener("click", abrirSacola);
$("#fechar-sacola").addEventListener("click", fecharSacola);
$("#fundo").addEventListener("click", fecharSacola);
$("#fechar-modal").addEventListener("click", () => $("#modal-produto").close());
$("#adicionar-modal").addEventListener("click", () => {
  const qtd = Math.max(1, Math.min(10, Number($("#modal-quantidade").value) || 1));
  focoAntesDaSacola = focoAntesDoModal;
  $("#modal-produto").close();
  adicionarASacola(estado.produtoModal, estado.variacaoModal, qtd);
});
$("#form-cupom").addEventListener("submit", (e) => {
  e.preventDefault();
  const codigo = $("#cupom").value.trim().toUpperCase();
  if (CUPONS[codigo]) {
    estado.cupom = codigo;
    $("#cupom-msg").textContent = `Cupom ${codigo} aplicado: ${CUPONS[codigo] * 100}% de desconto demonstrativo.`;
  } else {
    estado.cupom = null;
    $("#cupom-msg").textContent = "Cupom não reconhecido. Dica demonstrativa: tente BEMVINDA10.";
  }
  renderizarSacola();
});
$("#enviar-pedido").addEventListener("click", enviarPedido);
$("#comprar-whatsapp-modal").addEventListener("click", () => {
  const qtd = Math.max(1, Math.min(10, Number($("#modal-quantidade").value) || 1));
  comprarRapidoWhatsApp(estado.produtoModal, estado.variacaoModal, qtd);
});
$("#abrir-sacola-mobile").addEventListener("click", abrirSacola);
$("#orcamento-whatsapp-mobile").addEventListener("click", () => {
  const mensagem = "Olá! Quero fazer um pedido / pedir um orçamento na Vitrine Urbana. Pode me ajudar a escolher?";
  window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#sacola").hidden) fecharSacola();
});

/* Teclado na sacola: Tab circula só dentro dela enquanto aberta. */
$("#sacola").addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const focaveis = [...$("#sacola").querySelectorAll(
    'button:not([disabled]), input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])'
  )].filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (!focaveis.length) return;
  const primeiro = focaveis[0];
  const ultimo = focaveis[focaveis.length - 1];
  if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
  else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
});

/* Ao fechar o modal do produto (botão, Esc ou clique fora), o foco
   volta para quem o abriu — exceto quando a sacola assume a tela. */
$("#modal-produto").addEventListener("close", () => {
  if (!$("#sacola").hidden) return;
  if (focoAntesDoModal && document.contains(focoAntesDoModal)) focoAntesDoModal.focus();
  focoAntesDoModal = null;
});
$("#modal-produto").addEventListener("click", (e) => {
  const modal = $("#modal-produto");
  if (e.target === modal) modal.close();
});

/* ---------- Lista de desejos compartilhável ----------
   Favoritos ficam salvos neste aparelho. O link de compartilhamento
   leva só os códigos (ids) das peças na URL — nenhum dado pessoal,
   nenhum servidor. Ao abrir, cada código é validado contra o
   catálogo: inválidos, repetidos e excedentes são ignorados. */
const LIMITE_DESEJOS = 12;
/* desejos-logica-inicio */
function codificarDesejos(ids) {
  return ids.join(",");
}
function decodificarDesejos(texto, idsValidos, limite = 12) {
  const ids = [];
  let ignorados = 0;
  if (typeof texto !== "string" || texto.trim() === "") return { ids, ignorados };
  const partes = texto.split(",");
  partes.forEach((parte, indice) => {
    const limpa = parte.trim();
    if (indice >= 50 || limpa === "" || !/^\d{1,3}$/.test(limpa)) { ignorados += 1; return; }
    const id = Number(limpa);
    if (!idsValidos.includes(id) || ids.includes(id) || ids.length >= limite) { ignorados += 1; return; }
    ids.push(id);
  });
  return { ids, ignorados };
}
/* desejos-logica-fim */

function idsDoCatalogo() { return PRODUTOS.map((p) => p.id); }
function restaurarFavoritos() {
  try {
    const dados = JSON.parse(lerLocal(CHAVE_DESEJOS) || "null");
    if (Array.isArray(dados)) {
      estado.favoritos = decodificarDesejos(dados.join(","), idsDoCatalogo(), LIMITE_DESEJOS).ids;
    }
  } catch { estado.favoritos = []; }
}
function salvarFavoritos() {
  gravarLocal(CHAVE_DESEJOS, JSON.stringify(estado.favoritos));
}
function atualizarBotaoFavoritoModal() {
  const botao = $("#favoritar-modal");
  if (!botao || !estado.produtoModal) return;
  const favorito = estado.favoritos.includes(estado.produtoModal.id);
  botao.textContent = favorito ? "♥ Favoritado" : "♡ Favoritar";
  botao.setAttribute("aria-pressed", String(favorito));
  botao.setAttribute("aria-label", `${favorito ? "Remover" : "Favoritar"} ${estado.produtoModal.nome}`);
}
function atualizarBotoesFavorito() {
  document.querySelectorAll("[data-favoritar]").forEach((botao) => {
    const produto = PRODUTOS.find((p) => p.id === Number(botao.dataset.favoritar));
    if (!produto) return;
    const favorito = estado.favoritos.includes(produto.id);
    botao.textContent = favorito ? "♥ Favoritado" : "♡ Favoritar";
    botao.setAttribute("aria-pressed", String(favorito));
    botao.setAttribute("aria-label", `${favorito ? "Remover" : "Favoritar"} ${produto.nome}`);
  });
  atualizarBotaoFavoritoModal();
}
function alternarFavorito(id) {
  if (estado.favoritos.includes(id)) {
    estado.favoritos = estado.favoritos.filter((f) => f !== id);
  } else if (estado.favoritos.length >= LIMITE_DESEJOS) {
    $("#desejos-msg").textContent = `Sua lista já tem ${LIMITE_DESEJOS} peças, o limite desta demonstração. Remova uma para favoritar outra.`;
    return;
  } else {
    estado.favoritos.push(id);
  }
  salvarFavoritos();
  atualizarBotoesFavorito();
  renderizarDesejos();
}
function montarLinkDesejos() {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("desejos", codificarDesejos(estado.favoritos));
    url.hash = "desejos";
    return url.toString();
  } catch {
    return `?desejos=${codificarDesejos(estado.favoritos)}#desejos`;
  }
}
function itemDesejoHTML(produto, origem) {
  return `
    <div class="desejo-item">
      <div class="desejo-visual" style="background:${produto.cor}" aria-hidden="true">${produto.inicial}</div>
      <div class="desejo-info">
        <strong>${produto.nome}</strong>
        <span>${produto.categoria} · ${produto.rotuloVariacao}: ${produto.variacoes.join(", ")}</span>
        <span class="preco">${moeda(produto.preco)}</span>
      </div>
      <div class="desejo-acoes">
        <button type="button" class="desejo-adicionar" data-desejo-adicionar="${origem}:${produto.id}" aria-label="Adicionar ${produto.nome} (${produto.rotuloVariacao}: ${produto.variacoes[0]}) à sacola">Adicionar (${produto.variacoes[0]})</button>
        ${origem === "minha" ? `<button type="button" class="desejo-remover" data-desejo-remover="${produto.id}" aria-label="Remover ${produto.nome} da lista de desejos">Remover</button>` : ""}
      </div>
    </div>`;
}
function ligarBotoesDesejos(raiz) {
  raiz.querySelectorAll("[data-desejo-adicionar]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = Number(botao.dataset.desejoAdicionar.split(":")[1]);
      const produto = PRODUTOS.find((p) => p.id === id);
      if (produto) adicionarASacola(produto, produto.variacoes[0], 1);
    });
  });
  raiz.querySelectorAll("[data-desejo-remover]").forEach((botao) => {
    botao.addEventListener("click", () => alternarFavorito(Number(botao.dataset.desejoRemover)));
  });
}
function produtosDosIds(ids) {
  return ids.map((id) => PRODUTOS.find((p) => p.id === id)).filter(Boolean);
}
function renderizarDesejos() {
  const produtos = produtosDosIds(estado.favoritos);
  $("#desejos-lista").innerHTML = produtos.map((p) => itemDesejoHTML(p, "minha")).join("");
  ligarBotoesDesejos($("#desejos-lista"));
  $("#desejos-vazio").hidden = produtos.length > 0;
  const total = produtos.reduce((s, p) => s + p.preco, 0);
  $("#desejos-total").hidden = produtos.length === 0;
  $("#desejos-total strong").textContent = moeda(total);
  $("#desejos-link").value = produtos.length ? montarLinkDesejos() : "";
  ["copiar-desejos", "compartilhar-desejos", "adicionar-desejos"].forEach((id) => {
    document.getElementById(id).disabled = produtos.length === 0;
  });
}
async function copiarTexto(texto, campo) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    if (campo) {
      campo.focus();
      campo.select();
      try { return document.execCommand("copy"); } catch { return false; }
    }
    return false;
  }
}
function mostrarDesejosCompartilhados() {
  const parametro = new URLSearchParams(window.location.search).get("desejos");
  if (parametro === null) return;
  const { ids, ignorados } = decodificarDesejos(parametro, idsDoCatalogo(), LIMITE_DESEJOS);
  estado.desejosCompartilhados = ids;
  const produtos = produtosDosIds(ids);
  $("#desejos-compartilhados").hidden = false;
  let mensagem = produtos.length
    ? `Esta é a lista demonstrativa que compartilharam com você: ${produtos.length} ${produtos.length === 1 ? "peça" : "peças"}. Você pode adicionar à sacola ou salvar na sua lista.`
    : "Este link não trouxe nenhuma peça válida do catálogo demonstrativo.";
  if (ignorados > 0) {
    mensagem += ` ${ignorados} ${ignorados === 1 ? "código inválido, repetido ou excedente foi ignorado" : "códigos inválidos, repetidos ou excedentes foram ignorados"}.`;
  }
  $("#desejos-compartilhados-msg").textContent = mensagem;
  $("#desejos-compartilhados-lista").innerHTML =
    produtos.map((p) => itemDesejoHTML(p, "compartilhada")).join("");
  ligarBotoesDesejos($("#desejos-compartilhados-lista"));
  $("#desejos-compartilhados-total").hidden = produtos.length === 0;
  $("#desejos-compartilhados-total strong").textContent =
    moeda(produtos.reduce((s, p) => s + p.preco, 0));
  $("#desejos-compartilhados-acoes").hidden = produtos.length === 0;
}
function iniciarDesejos() {
  renderizarDesejos();
  mostrarDesejosCompartilhados();
  $("#favoritar-modal").addEventListener("click", () => {
    if (estado.produtoModal) alternarFavorito(estado.produtoModal.id);
  });
  $("#copiar-desejos").addEventListener("click", async () => {
    const ok = await copiarTexto($("#desejos-link").value, $("#desejos-link"));
    $("#desejos-msg").textContent = ok
      ? "Link copiado. Ele leva só os códigos das peças, sem dado pessoal."
      : "Não deu para copiar automaticamente: selecione o link no campo acima e copie manualmente.";
  });
  $("#compartilhar-desejos").addEventListener("click", async () => {
    const link = $("#desejos-link").value;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Minha lista de desejos — Vitrine Urbana (demonstração)",
          text: "Veja as peças que favoritei nesta loja demonstrativa:",
          url: link
        });
        $("#desejos-msg").textContent = "Lista compartilhada. O link leva só os códigos das peças, sem dado pessoal.";
        return;
      } catch (erro) {
        if (erro && erro.name === "AbortError") return;
      }
    }
    const ok = await copiarTexto(link, $("#desejos-link"));
    $("#desejos-msg").textContent = ok
      ? "Link copiado para você compartilhar onde quiser. Ele leva só os códigos das peças, sem dado pessoal."
      : "Não deu para copiar automaticamente: selecione o link no campo acima e copie manualmente.";
  });
  $("#adicionar-desejos").addEventListener("click", () => {
    adicionarVariosASacola(produtosDosIds(estado.favoritos)
      .map((produto) => ({ produto, variacao: produto.variacoes[0] })));
  });
  $("#adicionar-compartilhados").addEventListener("click", () => {
    adicionarVariosASacola(produtosDosIds(estado.desejosCompartilhados)
      .map((produto) => ({ produto, variacao: produto.variacoes[0] })));
  });
  $("#salvar-compartilhados").addEventListener("click", () => {
    estado.favoritos = [...new Set([...estado.favoritos, ...estado.desejosCompartilhados])]
      .slice(0, LIMITE_DESEJOS);
    salvarFavoritos();
    atualizarBotoesFavorito();
    renderizarDesejos();
    $("#desejos-compartilhados-msg").textContent =
      "Lista recebida salva na sua lista de desejos, neste aparelho.";
  });
}

/* ---------- Provador de combinações ----------
   Um look = uma roupa + um calçado + um acessório reais do
   catálogo, com a variação de cada peça. A prévia usa os mesmos
   gradientes e iniciais dos cards. A combinação pode ficar salva
   neste navegador e é validada ao voltar. */
const PECAS_LOOK = [
  { chave: "roupa", categoria: "Roupas", padrao: 1 },
  { chave: "calcado", categoria: "Calçados", padrao: 5 },
  { chave: "acessorio", categoria: "Acessórios", padrao: 10 }
];
function lerLookSalvo() {
  try {
    const dados = JSON.parse(lerLocal(CHAVE_LOOK) || "null");
    if (!dados || typeof dados !== "object") return null;
    const look = {};
    for (const peca of PECAS_LOOK) {
      const salvo = dados[peca.chave];
      const produto = salvo && PRODUTOS.find((p) => p.id === salvo.id && p.categoria === peca.categoria);
      if (!produto || !produto.variacoes.includes(salvo.variacao)) return null;
      look[peca.chave] = { id: produto.id, variacao: salvo.variacao };
    }
    return look;
  } catch { return null; }
}
function preencherVariacoesLook(peca, variacaoPreferida) {
  const produto = PRODUTOS.find((p) => p.id === Number($(`#look-${peca.chave}`).value));
  const select = $(`#look-${peca.chave}-variacao`);
  select.innerHTML = produto.variacoes
    .map((v) => `<option value="${v}">${produto.rotuloVariacao}: ${v}</option>`).join("");
  select.value = produto.variacoes.includes(variacaoPreferida) ? variacaoPreferida : produto.variacoes[0];
}
function selecaoLook() {
  return PECAS_LOOK.map((peca) => ({
    produto: PRODUTOS.find((p) => p.id === Number($(`#look-${peca.chave}`).value)),
    variacao: $(`#look-${peca.chave}-variacao`).value
  }));
}
function renderizarLook() {
  const selecao = selecaoLook();
  $("#look-previa").innerHTML = selecao.map(({ produto, variacao }) => `
    <div class="look-peca">
      <div class="look-visual" style="background:${produto.cor}" aria-hidden="true">${produto.inicial}</div>
      <div class="look-info">
        <strong>${produto.nome}</strong>
        <span>${produto.categoria} · ${produto.rotuloVariacao}: ${variacao}</span>
        <span class="preco">${moeda(produto.preco)}</span>
      </div>
    </div>`).join("");
  $("#look-total").textContent = moeda(selecao.reduce((s, i) => s + i.produto.preco, 0));
}
function montarProvador() {
  const salvo = lerLookSalvo();
  PECAS_LOOK.forEach((peca) => {
    const select = $(`#look-${peca.chave}`);
    select.innerHTML = PRODUTOS.filter((p) => p.categoria === peca.categoria)
      .map((p) => `<option value="${p.id}">${p.nome} — ${moeda(p.preco)}</option>`).join("");
    select.value = salvo ? salvo[peca.chave].id : peca.padrao;
    preencherVariacoesLook(peca, salvo ? salvo[peca.chave].variacao : null);
    select.addEventListener("change", () => { preencherVariacoesLook(peca, null); renderizarLook(); });
    $(`#look-${peca.chave}-variacao`).addEventListener("change", renderizarLook);
  });
  renderizarLook();
  if (salvo) {
    $("#limpar-look").hidden = false;
    $("#look-msg").textContent = "Combinação salva neste aparelho restaurada. Você pode trocar as peças e salvar de novo.";
  }
  $("#adicionar-look").addEventListener("click", () => adicionarVariosASacola(selecaoLook()));
  $("#salvar-look").addEventListener("click", () => {
    const look = {};
    PECAS_LOOK.forEach((peca, i) => {
      const { produto, variacao } = selecaoLook()[i];
      look[peca.chave] = { id: produto.id, variacao };
    });
    gravarLocal(CHAVE_LOOK, JSON.stringify(look));
    $("#limpar-look").hidden = false;
    $("#look-msg").textContent = "Combinação salva neste aparelho. Ela volta quando você abrir a página de novo.";
  });
  $("#limpar-look").addEventListener("click", () => {
    apagarLocal(CHAVE_LOOK);
    $("#limpar-look").hidden = true;
    $("#look-msg").textContent = "Combinação salva apagada deste aparelho. O look da prévia continua como está.";
  });
}

/* ---------- Atendimento inicial com orçamento ----------
   Quatro perguntas curtas viram uma sugestão de peças reais do
   catálogo (no máximo uma por categoria) dentro da faixa de preço,
   com variação conforme o tamanho informado e total demonstrativo. */
const ROTULOS_OCASIAO = {
  "dia-a-dia": "Dia a dia", "trabalho": "Trabalho",
  "evento": "Festa ou evento", "passeio": "Passeio ou viagem"
};
const PREFERENCIAS_OCASIAO = {
  "dia-a-dia": [1, 5, 10, 2, 12, 6],
  "trabalho": [4, 2, 11, 7, 12, 1],
  "evento": [3, 6, 8, 11, 9, 7],
  "passeio": [4, 12, 5, 9, 1, 10]
};
function variacaoParaTamanho(produto, tamanho) {
  const primeira = produto.variacoes[0];
  if (produto.categoria === "Roupas" && ["P", "M", "G", "GG"].includes(tamanho)) {
    if (produto.variacoes.includes(tamanho)) return { variacao: tamanho, confirmar: false };
    const jeans = { P: "38", M: "40", G: "42", GG: "44" }[tamanho];
    if (produto.variacoes.includes(jeans)) return { variacao: jeans, confirmar: false };
    return { variacao: produto.variacoes[produto.variacoes.length - 1], confirmar: true };
  }
  if (produto.categoria === "Calçados" && tamanho.startsWith("calcado-")) {
    const [min, max] = tamanho === "calcado-34-37" ? [34, 37] : [38, 42];
    const dentro = produto.variacoes.find((v) => Number(v) >= min && Number(v) <= max);
    return { variacao: dentro || primeira, confirmar: true };
  }
  return { variacao: primeira, confirmar: produto.categoria !== "Acessórios" };
}
/* sugestao-logica-inicio */
function montarSugestaoDemo(quem, ocasiao, tamanho, teto) {
  const preferencias = PREFERENCIAS_OCASIAO[ocasiao] || [];
  const porCategoria = ["Roupas", "Calçados", "Acessórios"].map((categoria) =>
    [null, ...PRODUTOS.filter((p) => p.categoria === categoria)]);
  let melhor = null;
  for (const roupa of porCategoria[0]) for (const calcado of porCategoria[1]) for (const acessorio of porCategoria[2]) {
    const pecas = [roupa, calcado, acessorio].filter(Boolean);
    if (!pecas.length) continue;
    const total = pecas.reduce((s, p) => s + p.preco, 0);
    if (Number.isFinite(teto) && total > teto) continue;
    // Pontuação: peças da ocasião pesam mais que encher a sacola —
    // uma peça certeira dentro da faixa vale mais que três genéricas.
    let pontos = pecas.length * 2000;
    pecas.forEach((p) => {
      const posicao = preferencias.indexOf(p.id);
      if (posicao >= 0) pontos += (preferencias.length - posicao) * 900;
      if (quem === "Para presentear" && p.categoria === "Acessórios") pontos += 1200;
    });
    pontos += Number.isFinite(teto) ? (total / teto) * 100 : -total / 1000;
    if (!melhor || pontos > melhor.pontos) melhor = { pecas, total, pontos };
  }
  if (!melhor) return { itens: [], total: 0 };
  return {
    itens: melhor.pecas.map((produto) => ({ produto, ...variacaoParaTamanho(produto, tamanho) })),
    total: melhor.total
  };
}
/* sugestao-logica-fim */
function iniciarAtendimento() {
  $("#form-atendimento").addEventListener("submit", (e) => {
    e.preventDefault();
    const quem = document.querySelector('input[name="atend-quem"]:checked').value;
    const ocasiao = document.querySelector('input[name="atend-ocasiao"]:checked').value;
    const tamanho = document.querySelector('input[name="atend-tamanho"]:checked').value;
    const faixa = document.querySelector('input[name="atend-faixa"]:checked').value;
    const teto = faixa === "sem-limite" ? Infinity : Number(faixa);
    const { itens, total } = montarSugestaoDemo(quem, ocasiao, tamanho, teto);
    estado.sugestao = { quem, ocasiao, tamanho, faixa, teto, itens, total };
    const rotuloTamanho = {
      "nao-sei": "tamanho a confirmar",
      "calcado-34-37": "calçado 34–37",
      "calcado-38-42": "calçado 38–42"
    }[tamanho] || `roupa ${tamanho}`;
    $("#atendimento-resultado").innerHTML = `
      <h3>Sugestão para ${quem.toLowerCase()} · ${ROTULOS_OCASIAO[ocasiao].toLowerCase()} · ${rotuloTamanho}</h3>
      <ul class="sugestao-lista">
        ${itens.map(({ produto, variacao, confirmar }) => `
          <li>
            <div class="desejo-visual" style="background:${produto.cor}" aria-hidden="true">${produto.inicial}</div>
            <div class="desejo-info">
              <strong>${produto.nome}</strong>
              <span>${produto.rotuloVariacao}: ${variacao}${confirmar ? " (confirmar no atendimento)" : ""}</span>
              <span class="preco">${moeda(produto.preco)}</span>
            </div>
          </li>`).join("")}
      </ul>
      <p class="look-total">Total demonstrativo: <strong>${moeda(total)}</strong>
        ${Number.isFinite(teto) ? `<span>(dentro da faixa de até ${moeda(teto)})</span>` : "<span>(sem limite definido)</span>"}</p>`;
    $("#atendimento-acoes").hidden = itens.length === 0;
  });
  $("#adicionar-sugestao").addEventListener("click", () => {
    if (estado.sugestao) adicionarVariosASacola(estado.sugestao.itens);
  });
  $("#enviar-sugestao-whatsapp").addEventListener("click", () => {
    const s = estado.sugestao;
    if (!s) return;
    const rotuloTamanho = {
      "nao-sei": "Não sei — confirmar depois",
      "calcado-34-37": "Calçado 34–37",
      "calcado-38-42": "Calçado 38–42"
    }[s.tamanho] || `Roupa ${s.tamanho}`;
    let mensagem = "Olá! Respondi às perguntas rápidas da Vitrine Urbana e quero este orçamento:\n\n";
    mensagem += `Para quem: ${s.quem}\nOcasião: ${ROTULOS_OCASIAO[s.ocasiao]}\nTamanho: ${rotuloTamanho}\n`;
    mensagem += `Faixa de preço: ${Number.isFinite(s.teto) ? "até " + moeda(s.teto) : "sem limite definido"}\n\n`;
    mensagem += s.itens.map(({ produto, variacao, confirmar }) =>
      `• ${produto.nome} (${produto.rotuloVariacao}: ${variacao}${confirmar ? " — confirmar" : ""}) — ${moeda(produto.preco)}`
    ).join("\n");
    mensagem += `\n\nTotal demonstrativo: ${moeda(s.total)}`;
    mensagem += "\n\nPode confirmar disponibilidade, entrega e pagamento?";
    window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
  });
}

/* ---------- Internet fraca / offline ----------
   O service worker (sw.js) guarda a parte essencial da página neste
   aparelho. O registro é protegido: só em http/https com suporte —
   abrindo o arquivo direto (file://), a página funciona sem ele. */
function iniciarOffline() {
  const aviso = $("#aviso-offline");
  const atualizar = () => { aviso.hidden = navigator.onLine; };
  window.addEventListener("online", atualizar);
  window.addEventListener("offline", atualizar);
  atualizar();
  if (!("serviceWorker" in navigator)) return;
  if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
  const registrar = () => {
    try {
      navigator.serviceWorker.register("sw.js").catch(() => { /* segue sem cache offline */ });
    } catch { /* segue sem cache offline */ }
  };
  if (document.readyState === "complete") registrar();
  else window.addEventListener("load", registrar, { once: true });
}

iniciarTema();
restaurarFiltros();
restaurarFavoritos();
$("#busca").value = estado.busca;
renderizarFiltros();
renderizarCatalogo();
renderizarSacola();
montarProvador();
iniciarDesejos();
iniciarAtendimento();
iniciarOffline();

/* ---------- Pagamento demonstrativo ----------
   Simulação visual de checkout: nenhum pagamento real é processado,
   nenhum dado de cartão sai desta página ou fica armazenado.
   Em produção, o pagamento entra por um provedor reconhecido
   (gateway de Pix/cartão), sem armazenar cartão no site. */
const pagamentoDemo = { total: 0, forma: "pix", aoEnviarWhats: null, aoNovoPedido: null };
window.formaPagamentoDemo = "";

function pgtoMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function pgtoDesenharQr() {
  const canvas = document.getElementById("pgto-qr");
  const ctx = canvas.getContext("2d");
  const modulos = 25, tamanho = canvas.width / modulos;
  let semente = Math.round(pagamentoDemo.total * 100) + 42;
  const aleatorio = () => { semente = (semente * 1103515245 + 12345) % 2147483648; return semente / 2147483648; };
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#111111";
  for (let y = 0; y < modulos; y++) for (let x = 0; x < modulos; x++)
    if (aleatorio() > 0.52) ctx.fillRect(x * tamanho, y * tamanho, tamanho, tamanho);
  // Cantos no estilo dos marcadores de um QR de verdade (só ilustração).
  const marcador = (mx, my) => {
    ctx.fillStyle = "#111"; ctx.fillRect(mx * tamanho, my * tamanho, 7 * tamanho, 7 * tamanho);
    ctx.fillStyle = "#fff"; ctx.fillRect((mx + 1) * tamanho, (my + 1) * tamanho, 5 * tamanho, 5 * tamanho);
    ctx.fillStyle = "#111"; ctx.fillRect((mx + 2) * tamanho, (my + 2) * tamanho, 3 * tamanho, 3 * tamanho);
  };
  marcador(0, 0); marcador(modulos - 7, 0); marcador(0, modulos - 7);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(canvas.width / 2 - 34, canvas.height / 2 - 13, 68, 26);
  ctx.fillStyle = "#b3261e"; ctx.font = "bold 15px sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("DEMO", canvas.width / 2, canvas.height / 2 + 1);
}

function pgtoAtualizarParcelas() {
  const select = document.getElementById("pgto-parcelas");
  select.innerHTML = [1, 2, 3, 4, 5, 6].map((n) =>
    `<option value="${n}">${n}x de ${pgtoMoeda(pagamentoDemo.total / n)}${n === 1 ? " à vista" : " sem juros (demonstrativo)"}</option>`
  ).join("");
}

function pgtoMostrarPainel() {
  const forma = document.querySelector('input[name="pgto-forma"]:checked').value;
  pagamentoDemo.forma = forma;
  ["pix", "cartao", "local"].forEach((f) => {
    document.getElementById(`pgto-painel-${f}`).hidden = f !== forma;
  });
  document.getElementById("pgto-erro").hidden = true;
}

function abrirPagamentoDemo(total, aoEnviarWhats, aoNovoPedido) {
  pagamentoDemo.total = total;
  pagamentoDemo.aoEnviarWhats = aoEnviarWhats;
  pagamentoDemo.aoNovoPedido = aoNovoPedido;
  document.getElementById("pgto-total").textContent = pgtoMoeda(total);
  document.getElementById("pgto-etapa").hidden = false;
  document.getElementById("pgto-confirmacao").hidden = true;
  document.querySelector('input[name="pgto-forma"][value="pix"]').checked = true;
  pgtoMostrarPainel();
  pgtoDesenharQr();
  pgtoAtualizarParcelas();
  const modal = document.getElementById("pgto-modal");
  if (!modal.open) modal.showModal();
  document.getElementById("pgto-fechar").focus();
}

function pgtoErro(mensagem, campoId) {
  const erro = document.getElementById("pgto-erro");
  erro.textContent = mensagem;
  erro.hidden = false;
  if (campoId) document.getElementById(campoId).focus();
}

function pgtoValidarCartao() {
  const numero = document.getElementById("pgto-cartao-numero").value.replace(/\D/g, "");
  if (numero.length !== 16) { pgtoErro("Confira o número do cartão de teste: são 16 dígitos (ex.: 4242 4242 4242 4242).", "pgto-cartao-numero"); return false; }
  // Conferência de formato (dígito verificador), só para a demonstração parecer real.
  let soma = 0;
  for (let i = 0; i < 16; i++) {
    let d = Number(numero[15 - i]);
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    soma += d;
  }
  if (soma % 10 !== 0) { pgtoErro("Esse número não passa na conferência de formato. Use o cartão de teste 4242 4242 4242 4242.", "pgto-cartao-numero"); return false; }
  if (document.getElementById("pgto-cartao-nome").value.trim().length < 3) {
    pgtoErro("Informe um nome de teste para o cartão.", "pgto-cartao-nome"); return false;
  }
  const validade = document.getElementById("pgto-cartao-validade").value;
  const partes = validade.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!partes) { pgtoErro("Validade no formato MM/AA, ex.: 12/30.", "pgto-cartao-validade"); return false; }
  const agora = new Date();
  const anoValidade = 2000 + Number(partes[2]);
  if (anoValidade < agora.getFullYear() || (anoValidade === agora.getFullYear() && Number(partes[1]) < agora.getMonth() + 1)) {
    pgtoErro("Essa validade já passou. Use uma data futura de teste, ex.: 12/30.", "pgto-cartao-validade"); return false;
  }
  if (!/^\d{3,4}$/.test(document.getElementById("pgto-cartao-cvv").value.trim())) {
    pgtoErro("CVV com 3 ou 4 dígitos (ex.: 123).", "pgto-cartao-cvv"); return false;
  }
  return true;
}

document.querySelectorAll('input[name="pgto-forma"]').forEach((radio) =>
  radio.addEventListener("change", pgtoMostrarPainel));

document.getElementById("pgto-cartao-numero").addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 16);
  e.target.value = digitos.replace(/(\d{4})(?=\d)/g, "$1 ");
});
document.getElementById("pgto-cartao-validade").addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 4);
  e.target.value = digitos.length > 2 ? digitos.slice(0, 2) + "/" + digitos.slice(2) : digitos;
});
document.getElementById("pgto-cartao-cvv").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
});

document.getElementById("pgto-copiar").addEventListener("click", async () => {
  const campo = document.getElementById("pgto-codigo-pix");
  try { await navigator.clipboard.writeText(campo.value); }
  catch { campo.select(); document.execCommand("copy"); }
  document.getElementById("pgto-copiar").textContent = "Copiado!";
  setTimeout(() => { document.getElementById("pgto-copiar").textContent = "Copiar"; }, 2000);
});

const PGTO_ROTULOS = { pix: "Pix (demonstrativo)", cartao: "Cartão de crédito (demonstrativo)", local: "Pagar no local / na entrega" };

document.getElementById("pgto-confirmar").addEventListener("click", () => {
  if (pagamentoDemo.forma === "cartao" && !pgtoValidarCartao()) return;
  document.getElementById("pgto-erro").hidden = true;
  let rotulo = PGTO_ROTULOS[pagamentoDemo.forma];
  if (pagamentoDemo.forma === "cartao") {
    const parcelas = document.getElementById("pgto-parcelas").value;
    rotulo += ` em ${parcelas}x de ${pgtoMoeda(pagamentoDemo.total / parcelas)}`;
  }
  window.formaPagamentoDemo = rotulo;
  document.getElementById("pgto-numero-pedido").textContent =
    "DEMO-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("pgto-forma-resumo").textContent = rotulo;
  document.getElementById("pgto-total-resumo").textContent = pgtoMoeda(pagamentoDemo.total);
  // Limpa os campos do cartão de teste assim que a simulação termina.
  ["pgto-cartao-numero", "pgto-cartao-nome", "pgto-cartao-validade", "pgto-cartao-cvv"]
    .forEach((id) => { document.getElementById(id).value = ""; });
  document.getElementById("pgto-etapa").hidden = true;
  document.getElementById("pgto-confirmacao").hidden = false;
});

document.getElementById("pgto-enviar-whats").addEventListener("click", () => {
  if (pagamentoDemo.aoEnviarWhats) pagamentoDemo.aoEnviarWhats();
});
document.getElementById("pgto-novo").addEventListener("click", () => {
  document.getElementById("pgto-modal").close();
  if (pagamentoDemo.aoNovoPedido) pagamentoDemo.aoNovoPedido();
});
["pgto-fechar", "pgto-fechar-2"].forEach((id) =>
  document.getElementById(id).addEventListener("click", () =>
    document.getElementById("pgto-modal").close()));
document.getElementById("pgto-modal").addEventListener("close", () => {
  const voltar = document.getElementById("ir-pagamento");
  if (!document.getElementById("sacola").hidden && voltar && !voltar.disabled) voltar.focus();
});

document.getElementById("ir-pagamento").addEventListener("click", () => {
  abrirPagamentoDemo(totais().total,
    () => enviarPedido(),
    () => { estado.sacola = []; estado.cupom = null; window.formaPagamentoDemo = ""; renderizarSacola(); fecharSacola(); });
});

/* ---------- Movimento cinematográfico ----------
   Entrada em camadas, revelação por rolagem, parallax leve,
   contadores do próprio catálogo e microinterações.
   CSS + JS puro, só transform/opacity, respeitando
   quem prefere menos movimento. */
(() => {
  const CONFIG = {
    titulo: ".hero h1",
    heroItens: ".hero-texto .selo, .hero-texto > p, .hero-texto .cta, .vantagens, .hero-texto .nota",
    fundoHero: ".hero-visual",
    conteudoHero: null,
    proxima: "#catalogo",
    cartoes: ".cartao, .info article",
    grades: ["#grade"],
    revelarExtra: ".cabecalho-secao, .faq",
    grupos: [".info", ".faq"],
    parallaxImagens: "",
    magneticos: ".cta:not(.largo), .adicionar, .ver, .botao-sacola",
    numeros: {
      "num-produtos": PRODUTOS.length,
      "num-categorias": new Set(PRODUTOS.map((p) => p.categoria)).size,
      "num-pagamento": 3
    },
    escalaHero: 1.02, fatorParallax: 0.05, tetoParallax: 26
  };
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ponteiroFino = window.matchMedia("(pointer: fine)").matches;
  document.body.classList.add("js-anim");

  const hero = document.querySelector(".hero");
  const titulo = document.querySelector(CONFIG.titulo);
  const fundoHero = CONFIG.fundoHero ? document.querySelector(CONFIG.fundoHero) : null;
  const conteudoHero = CONFIG.conteudoHero ? document.querySelector(CONFIG.conteudoHero) : null;
  const topo = document.querySelector(".topo");

  /* Barra de progresso de leitura */
  const barra = document.createElement("div");
  barra.className = "progresso-leitura";
  barra.setAttribute("aria-hidden", "true");
  document.body.appendChild(barra);

  /* Título revelado palavra por palavra, preservando destaques */
  function dividirTitulo(elemento) {
    let indice = 0;
    const andar = (no) => {
      [...no.childNodes].forEach((filho) => {
        if (filho.nodeType === 3) {
          const fragmento = document.createDocumentFragment();
          filho.textContent.split(/(\s+)/).forEach((parte) => {
            if (!parte) return;
            if (/^\s+$/.test(parte)) {
              fragmento.appendChild(document.createTextNode(" "));
            } else {
              const mascara = document.createElement("span");
              mascara.className = "palavra";
              const dentro = document.createElement("span");
              dentro.className = "palavra-dentro";
              dentro.textContent = parte;
              dentro.style.setProperty("--i", indice++);
              mascara.appendChild(dentro);
              fragmento.appendChild(mascara);
            }
          });
          no.replaceChild(fragmento, filho);
        } else if (filho.nodeType === 1 && filho.tagName !== "BR") {
          andar(filho);
        }
      });
    };
    andar(elemento);
  }

  if (titulo) {
    if (reduzido) {
      titulo.classList.add("titulo-cine", "pronto");
    } else {
      dividirTitulo(titulo);
      titulo.classList.add("titulo-cine");
      requestAnimationFrame(() => requestAnimationFrame(() => titulo.classList.add("pronto")));
    }
  }

  /* Camadas do hero em sequência + indicador de rolagem */
  if (hero) {
    hero.classList.add("entrada-hero");
    if (conteudoHero) conteudoHero.classList.remove("revelar");
    document.querySelectorAll(CONFIG.heroItens).forEach((el, i) => {
      el.classList.add("hero-item");
      el.style.setProperty("--atraso", (320 + i * 140) + "ms");
    });
    if (CONFIG.proxima && !reduzido) {
      const indicador = document.createElement("a");
      indicador.className = "indicador-rolagem";
      indicador.href = CONFIG.proxima;
      indicador.setAttribute("aria-label", "Rolar para ver mais");
      indicador.innerHTML = "<span></span>";
      hero.appendChild(indicador);
    }
  }

  /* Mais alvos de revelação e escalonamento dentro dos grupos */
  if (CONFIG.revelarExtra) {
    document.querySelectorAll(CONFIG.revelarExtra).forEach((el) => el.classList.add("revelar"));
  }
  CONFIG.grupos.forEach((seletor) => {
    document.querySelectorAll(seletor).forEach((grupo) => {
      [...grupo.children].forEach((filho, i) => {
        filho.style.setProperty("--atraso", Math.min(i, 8) * 90 + "ms");
      });
    });
  });
  const observadorRevelar = ("IntersectionObserver" in window && !reduzido)
    ? new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observadorRevelar.unobserve(entrada.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" })
    : null;
  document.querySelectorAll(".revelar:not(.visivel)").forEach((el) => {
    if (observadorRevelar) observadorRevelar.observe(el);
    else el.classList.add("visivel");
  });

  /* Cartões: entrada escalonada, inclusive após busca/filtro */
  const observadorCartoes = ("IntersectionObserver" in window && !reduzido)
    ? new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const el = entrada.target;
          el.classList.add("visivel");
          observadorCartoes.unobserve(el);
          const atraso = parseInt(el.style.getPropertyValue("--atraso"), 10) || 0;
          setTimeout(() => el.classList.add("assentado"), 900 + atraso);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" })
    : null;

  function prepararCartao(el, i) {
    if (el.classList.contains("anim-cartao")) return;
    el.classList.remove("revelar");
    el.classList.add("anim-cartao");
    el.style.setProperty("--atraso", Math.min(i, 8) * 55 + "ms");
    el.querySelectorAll("button").forEach((b) => b.classList.add("brilho"));
    if (observadorCartoes) observadorCartoes.observe(el);
    else el.classList.add("visivel", "assentado");
  }
  document.querySelectorAll(CONFIG.cartoes).forEach(prepararCartao);
  CONFIG.grades.forEach((seletor) => {
    const grade = document.querySelector(seletor);
    if (!grade || !("MutationObserver" in window)) return;
    new MutationObserver(() => {
      grade.querySelectorAll(CONFIG.cartoes).forEach(prepararCartao);
    }).observe(grade, { childList: true });
  });

  /* Contadores com números reais do catálogo */
  function animarContador(el, alvo) {
    if (reduzido) { el.textContent = alvo; return; }
    const inicio = performance.now();
    const duracao = 1300;
    const passo = (agora) => {
      const p = Math.min((agora - inicio) / duracao, 1);
      const suave = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(alvo * suave);
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
  Object.entries(CONFIG.numeros).forEach(([id, alvo]) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (reduzido || !("IntersectionObserver" in window)) { el.textContent = alvo; return; }
    const observador = new IntersectionObserver((entradas) => {
      if (entradas[0].isIntersecting) {
        animarContador(el, alvo);
        observador.disconnect();
      }
    }, { threshold: 0.4 });
    observador.observe(el);
  });

  /* Botões com brilho e leve magnetismo no mouse */
  document.querySelectorAll(CONFIG.magneticos).forEach((b) => b.classList.add("brilho"));
  if (ponteiroFino && !reduzido) {
    let atual = null;
    let quadroPendente = false;
    let ultimoEvento = null;
    const mover = () => {
      quadroPendente = false;
      const evento = ultimoEvento;
      if (!evento) return;
      const botao = evento.target.closest(CONFIG.magneticos);
      if (botao !== atual) {
        if (atual) atual.style.transform = "";
        atual = botao;
      }
      if (!botao || botao.disabled) return;
      const caixa = botao.getBoundingClientRect();
      const dx = ((evento.clientX - caixa.left) / caixa.width - 0.5) * 9;
      const dy = ((evento.clientY - caixa.top) / caixa.height - 0.5) * 7;
      botao.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
    };
    document.addEventListener("pointermove", (evento) => {
      ultimoEvento = evento;
      if (!quadroPendente) { quadroPendente = true; requestAnimationFrame(mover); }
    }, { passive: true });
    document.addEventListener("pointerleave", () => {
      if (atual) { atual.style.transform = ""; atual = null; }
    });
  }

  /* Rolagem: progresso, topo, parallax do hero e das imagens */
  const imagensParallax = CONFIG.parallaxImagens
    ? [...document.querySelectorAll(CONFIG.parallaxImagens)]
    : [];
  let heroVisivel = true;
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver((entradas) => { heroVisivel = entradas[0].isIntersecting; })
      .observe(hero);
  }

  function aplicarParallax(agora) {
    const y = window.scrollY;
    if (fundoHero && heroVisivel && y < window.innerHeight * 1.3) {
      const deslocamento = Math.min(y * CONFIG.fatorParallax, CONFIG.tetoParallax);
      const zoom = CONFIG.escalaHero + Math.sin(agora / 9000) * 0.02;
      fundoHero.style.transform =
        `translate3d(0, ${deslocamento.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
    }
    if (conteudoHero && heroVisivel && y < window.innerHeight) {
      conteudoHero.style.transform = `translate3d(0, ${(-y * 0.055).toFixed(1)}px, 0)`;
      conteudoHero.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.85)).toFixed(3);
    }
    imagensParallax.forEach((img) => {
      const caixa = img.getBoundingClientRect();
      if (caixa.bottom < 0 || caixa.top > window.innerHeight) return;
      const centro = (caixa.top + caixa.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.transform = `translate3d(0, ${(centro * -22).toFixed(1)}px, 0) scale(1.09)`;
    });
  }

  let rolagemPendente = false;
  function aoRolar() {
    if (rolagemPendente) return;
    rolagemPendente = true;
    requestAnimationFrame((agora) => {
      rolagemPendente = false;
      const y = window.scrollY;
      const maximo = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.transform = `scaleX(${maximo > 0 ? Math.min(y / maximo, 1) : 0})`;
      document.documentElement.classList.toggle("rolou-pagina", y > 90);
      if (topo) topo.classList.toggle("rolou", y > 24);
      if (!reduzido) aplicarParallax(agora);
    });
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  window.addEventListener("resize", aoRolar, { passive: true });
  aoRolar();

  /* Zoom lento contínuo do fundo do hero, só enquanto ele aparece */
  if (!reduzido && fundoHero) {
    const ciclo = (agora) => {
      if (heroVisivel && !document.hidden) aplicarParallax(agora);
      requestAnimationFrame(ciclo);
    };
    requestAnimationFrame(ciclo);
  }
})();
