// Vitrine Urbana — loja demonstrativa de portfólio.
// Marca, produtos, preços e contato fictícios. Troque WHATSAPP_LOJA pelo número real ao adaptar.
const WHATSAPP_LOJA = "5500000000000"; // número fictício demonstrativo
const CUPONS = { "BEMVINDA10": 0.10 };

const PRODUTOS = [
  { id: 1, nome: "Camiseta Essencial", categoria: "Roupas", preco: 79.90, selo: "Mais vendida", cor: "linear-gradient(145deg,#7c2d12,#ea580c)", inicial: "C", descricao: "Algodão macio, modelagem reta e gola reforçada para o uso diário.", variacoes: ["P", "M", "G", "GG"], rotuloVariacao: "Tamanho" },
  { id: 2, nome: "Calça Jeans Reta", categoria: "Roupas", preco: 189.90, selo: "Nova", cor: "linear-gradient(145deg,#1e3a5f,#2563eb)", inicial: "J", descricao: "Jeans com elastano, cintura média e barra clássica que combina com tudo.", variacoes: ["38", "40", "42", "44", "46"], rotuloVariacao: "Numeração" },
  { id: 3, nome: "Vestido Midi Floral", categoria: "Roupas", preco: 219.90, selo: "", cor: "linear-gradient(145deg,#831843,#db2777)", inicial: "V", descricao: "Tecido leve com caimento solto, ideal para dias quentes e ocasiões especiais.", variacoes: ["P", "M", "G"], rotuloVariacao: "Tamanho" },
  { id: 4, nome: "Jaqueta Corta-Vento", categoria: "Roupas", preco: 249.90, selo: "Coleção", cor: "linear-gradient(145deg,#134e4a,#0d9488)", inicial: "J", descricao: "Leve, com capuz e bolsos com zíper para proteger do vento e da garoa.", variacoes: ["P", "M", "G", "GG"], rotuloVariacao: "Tamanho" },
  { id: 5, nome: "Tênis Urbano Branco", categoria: "Calçados", preco: 299.90, selo: "Mais vendido", cor: "linear-gradient(145deg,#44403c,#a8a29e)", inicial: "T", descricao: "Solado macio e cabedal respirável para caminhar o dia todo com conforto.", variacoes: ["36", "37", "38", "39", "40", "41", "42"], rotuloVariacao: "Numeração" },
  { id: 6, nome: "Sandália Conforto", categoria: "Calçados", preco: 129.90, selo: "", cor: "linear-gradient(145deg,#92400e,#f59e0b)", inicial: "S", descricao: "Palmilha anatômica e tiras ajustáveis para acompanhar sua rotina.", variacoes: ["34", "35", "36", "37", "38", "39"], rotuloVariacao: "Numeração" },
  { id: 7, nome: "Bota Cano Curto", categoria: "Calçados", preco: 349.90, selo: "Coleção", cor: "linear-gradient(145deg,#292524,#78350f)", inicial: "B", descricao: "Acabamento fosco e salto baixo estável, perfeita para o inverno urbano.", variacoes: ["35", "36", "37", "38", "39", "40"], rotuloVariacao: "Numeração" },
  { id: 8, nome: "Bolsa Transversal", categoria: "Acessórios", preco: 159.90, selo: "", cor: "linear-gradient(145deg,#581c87,#9333ea)", inicial: "B", descricao: "Compartimentos internos e alça regulável para levar o essencial com estilo.", variacoes: ["Preta", "Caramelo", "Off-white"], rotuloVariacao: "Cor" },
  { id: 9, nome: "Óculos de Sol Retrô", categoria: "Acessórios", preco: 119.90, selo: "Nova", cor: "linear-gradient(145deg,#713f12,#eab308)", inicial: "Ó", descricao: "Armação leve com proteção UV e estojo rígido incluso.", variacoes: ["Tartaruga", "Preto"], rotuloVariacao: "Cor" },
  { id: 10, nome: "Boné Aba Curva", categoria: "Acessórios", preco: 69.90, selo: "", cor: "linear-gradient(145deg,#14532d,#22c55e)", inicial: "B", descricao: "Tecido respirável e fecho ajustável, um clássico para qualquer look.", variacoes: ["Preto", "Bege", "Azul"], rotuloVariacao: "Cor" },
  { id: 11, nome: "Relógio Minimalista", categoria: "Acessórios", preco: 279.90, selo: "Destaque", cor: "linear-gradient(145deg,#0f172a,#475569)", inicial: "R", descricao: "Mostrador limpo, pulseira em couro sintético e resistência a respingos.", variacoes: ["Preto", "Marrom"], rotuloVariacao: "Pulseira" },
  { id: 12, nome: "Mochila Urbana", categoria: "Acessórios", preco: 199.90, selo: "", cor: "linear-gradient(145deg,#7f1d1d,#ef4444)", inicial: "M", descricao: "Bolso acolchoado para notebook e vários compartimentos organizadores.", variacoes: ["Cinza", "Preta"], rotuloVariacao: "Cor" }
];

const estado = { categoria: "Todas", busca: "", sacola: [], cupom: null, produtoModal: null, variacaoModal: null };

const $ = (s) => document.querySelector(s);
const moeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const normalizar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function categorias() {
  return ["Todas", ...new Set(PRODUTOS.map((p) => p.categoria))];
}

function renderizarFiltros() {
  $("#filtros").innerHTML = categorias().map((c) =>
    `<button type="button" data-categoria="${c}" aria-pressed="${estado.categoria === c}">${c}</button>`
  ).join("");
  document.querySelectorAll("#filtros button").forEach((b) => {
    b.addEventListener("click", () => { estado.categoria = b.dataset.categoria; renderizarFiltros(); renderizarCatalogo(); });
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
        <div class="cartao-acoes">
          <button type="button" class="ver" data-ver="${p.id}">Ver detalhes</button>
          <button type="button" class="adicionar" data-adicionar="${p.id}">Adicionar</button>
        </div>
      </div>
    </article>`).join("");
  document.querySelectorAll("[data-ver]").forEach((b) => b.addEventListener("click", () => abrirModal(Number(b.dataset.ver))));
  document.querySelectorAll("[data-adicionar]").forEach((b) => b.addEventListener("click", () => {
    const produto = PRODUTOS.find((p) => p.id === Number(b.dataset.adicionar));
    adicionarASacola(produto, produto.variacoes[0], 1);
  }));
}

function abrirModal(id) {
  const p = PRODUTOS.find((item) => item.id === id);
  estado.produtoModal = p;
  estado.variacaoModal = p.variacoes[0];
  $("#modal-visual").style.background = p.cor;
  $("#modal-visual").textContent = p.inicial;
  $("#modal-categoria").textContent = p.categoria;
  $("#modal-nome").textContent = p.nome;
  $("#modal-descricao").textContent = p.descricao;
  $("#modal-preco").textContent = moeda(p.preco);
  $("#legenda-variacao").textContent = p.rotuloVariacao;
  $("#modal-quantidade").value = 1;
  renderizarVariacoes();
  $("#modal-produto").showModal();
}

function renderizarVariacoes() {
  const p = estado.produtoModal;
  $("#modal-variacoes").innerHTML = p.variacoes.map((v) =>
    `<button type="button" data-variacao="${v}" aria-pressed="${estado.variacaoModal === v}">${v}</button>`
  ).join("");
  document.querySelectorAll("#modal-variacoes button").forEach((b) => {
    b.addEventListener("click", () => { estado.variacaoModal = b.dataset.variacao; renderizarVariacoes(); });
  });
}

function adicionarASacola(produto, variacao, quantidade) {
  const existente = estado.sacola.find((i) => i.id === produto.id && i.variacao === variacao);
  if (existente) existente.quantidade = Math.min(10, existente.quantidade + quantidade);
  else estado.sacola.push({ id: produto.id, nome: produto.nome, preco: produto.preco, variacao, quantidade });
  renderizarSacola();
  abrirSacola();
}

function totais() {
  const subtotal = estado.sacola.reduce((s, i) => s + i.preco * i.quantidade, 0);
  const desconto = estado.cupom ? subtotal * CUPONS[estado.cupom] : 0;
  return { subtotal, desconto, total: subtotal - desconto };
}

function renderizarSacola() {
  const itens = estado.sacola;
  $("#contador-sacola").textContent = itens.reduce((s, i) => s + i.quantidade, 0);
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
  $("#total").textContent = moeda(t.total);
  $("#enviar-pedido").disabled = itens.length === 0;
}

function abrirSacola() {
  $("#sacola").hidden = false;
  $("#fundo").hidden = false;
  $("#fechar-sacola").focus();
}
function fecharSacola() {
  $("#sacola").hidden = true;
  $("#fundo").hidden = true;
  $("#abrir-sacola").focus();
}

function enviarPedido() {
  const t = totais();
  const linhas = estado.sacola.map((i) => `• ${i.quantidade}x ${i.nome} (${i.variacao}) — ${moeda(i.preco * i.quantidade)}`);
  const nome = $("#nome-cliente").value.trim();
  const obs = $("#observacoes").value.trim();
  let mensagem = "Olá! Quero fazer um pedido na Vitrine Urbana:\n\n" + linhas.join("\n");
  mensagem += `\n\nSubtotal: ${moeda(t.subtotal)}`;
  if (t.desconto > 0) mensagem += `\nDesconto (${estado.cupom}): − ${moeda(t.desconto)}`;
  mensagem += `\nTotal: ${moeda(t.total)}`;
  if (nome) mensagem += `\n\nNome: ${nome}`;
  if (obs) mensagem += `\nObservações: ${obs}`;
  window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
}

$("#busca").addEventListener("input", (e) => { estado.busca = e.target.value; renderizarCatalogo(); });
$("#abrir-sacola").addEventListener("click", abrirSacola);
$("#fechar-sacola").addEventListener("click", fecharSacola);
$("#fundo").addEventListener("click", fecharSacola);
$("#fechar-modal").addEventListener("click", () => $("#modal-produto").close());
$("#adicionar-modal").addEventListener("click", () => {
  const qtd = Math.max(1, Math.min(10, Number($("#modal-quantidade").value) || 1));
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
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#sacola").hidden) fecharSacola();
});

renderizarFiltros();
renderizarCatalogo();
renderizarSacola();
