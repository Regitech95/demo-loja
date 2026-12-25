// Vitrine Urbana — loja demonstrativa de portfólio.
// Marca, produtos, preços e contato fictícios. Troque WHATSAPP_LOJA pelo número real ao adaptar.
const WHATSAPP_LOJA = "5500000000000"; // número fictício demonstrativo
const CUPONS = { "BEMVINDA10": 0.10 };

const PRODUTOS = [
  { id: 1, nome: "Camiseta Essencial", categoria: "Roupas", preco: 79.90, estoqueDemo: 3, selo: "Mais vendida", cor: "linear-gradient(145deg,#7c2d12,#ea580c)", inicial: "C", descricao: "Algodão macio, modelagem reta e gola reforçada para o uso diário.", variacoes: ["P", "M", "G", "GG"], rotuloVariacao: "Tamanho" },
  { id: 2, nome: "Calça Jeans Reta", categoria: "Roupas", preco: 189.90, selo: "Nova", cor: "linear-gradient(145deg,#1e3a5f,#2563eb)", inicial: "J", descricao: "Jeans com elastano, cintura média e barra clássica que combina com tudo.", variacoes: ["38", "40", "42", "44", "46"], rotuloVariacao: "Numeração" },
  { id: 3, nome: "Vestido Midi Floral", categoria: "Roupas", preco: 219.90, selo: "", cor: "linear-gradient(145deg,#831843,#db2777)", inicial: "V", descricao: "Tecido leve com caimento solto, ideal para dias quentes e ocasiões especiais.", variacoes: ["P", "M", "G"], rotuloVariacao: "Tamanho" },
  { id: 4, nome: "Jaqueta Corta-Vento", categoria: "Roupas", preco: 249.90, selo: "Coleção", cor: "linear-gradient(145deg,#134e4a,#0d9488)", inicial: "J", descricao: "Leve, com capuz e bolsos com zíper para proteger do vento e da garoa.", variacoes: ["P", "M", "G", "GG"], rotuloVariacao: "Tamanho" },
  { id: 5, nome: "Tênis Urbano Branco", categoria: "Calçados", preco: 299.90, estoqueDemo: 2, selo: "Mais vendido", cor: "linear-gradient(145deg,#44403c,#a8a29e)", inicial: "T", descricao: "Solado macio e cabedal respirável para caminhar o dia todo com conforto.", variacoes: ["36", "37", "38", "39", "40", "41", "42"], rotuloVariacao: "Numeração" },
  { id: 6, nome: "Sandália Conforto", categoria: "Calçados", preco: 129.90, selo: "", cor: "linear-gradient(145deg,#92400e,#f59e0b)", inicial: "S", descricao: "Palmilha anatômica e tiras ajustáveis para acompanhar sua rotina.", variacoes: ["34", "35", "36", "37", "38", "39"], rotuloVariacao: "Numeração" },
  { id: 7, nome: "Bota Cano Curto", categoria: "Calçados", preco: 349.90, selo: "Coleção", cor: "linear-gradient(145deg,#292524,#78350f)", inicial: "B", descricao: "Acabamento fosco e salto baixo estável, perfeita para o inverno urbano.", variacoes: ["35", "36", "37", "38", "39", "40"], rotuloVariacao: "Numeração" },
  { id: 8, nome: "Bolsa Transversal", categoria: "Acessórios", preco: 159.90, estoqueDemo: 4, selo: "", cor: "linear-gradient(145deg,#581c87,#9333ea)", inicial: "B", descricao: "Compartimentos internos e alça regulável para levar o essencial com estilo.", variacoes: ["Preta", "Caramelo", "Off-white"], rotuloVariacao: "Cor" },
  { id: 9, nome: "Óculos de Sol Retrô", categoria: "Acessórios", preco: 119.90, selo: "Nova", cor: "linear-gradient(145deg,#713f12,#eab308)", inicial: "Ó", descricao: "Armação leve com proteção UV e estojo rígido incluso.", variacoes: ["Tartaruga", "Preto"], rotuloVariacao: "Cor" },
  { id: 10, nome: "Boné Aba Curva", categoria: "Acessórios", preco: 69.90, selo: "", cor: "linear-gradient(145deg,#14532d,#22c55e)", inicial: "B", descricao: "Tecido respirável e fecho ajustável, um clássico para qualquer look.", variacoes: ["Preto", "Bege", "Azul"], rotuloVariacao: "Cor" },
  { id: 11, nome: "Relógio Minimalista", categoria: "Acessórios", preco: 279.90, estoqueDemo: 2, selo: "Destaque", cor: "linear-gradient(145deg,#0f172a,#475569)", inicial: "R", descricao: "Mostrador limpo, pulseira em couro sintético e resistência a respingos.", variacoes: ["Preto", "Marrom"], rotuloVariacao: "Pulseira" },
  { id: 12, nome: "Mochila Urbana", categoria: "Acessórios", preco: 199.90, selo: "", cor: "linear-gradient(145deg,#7f1d1d,#ef4444)", inicial: "M", descricao: "Bolso acolchoado para notebook e vários compartimentos organizadores.", variacoes: ["Cinza", "Preta"], rotuloVariacao: "Cor" }
];

const estado = { categoria: "Todas", busca: "", sacola: [], cupom: null, produtoModal: null, variacaoModal: null };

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
        ${textoEstoqueDemo(p) ? `<p class="estoque-demo">${textoEstoqueDemo(p)}</p>` : ""}
        <div class="cartao-acoes">
          <button type="button" class="ver" data-ver="${p.id}">Ver detalhes</button>
          <button type="button" class="adicionar" data-adicionar="${p.id}">Adicionar</button>
          <button type="button" class="comprar-whats" data-whats="${p.id}" aria-label="Comprar ${p.nome} pelo WhatsApp">Comprar pelo WhatsApp</button>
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
  const estoqueModal = $("#modal-estoque");
  estoqueModal.textContent = textoEstoqueDemo(p);
  estoqueModal.hidden = !textoEstoqueDemo(p);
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
  $("#total").textContent = moeda(t.total);
  $("#enviar-pedido").disabled = itens.length === 0;
  $("#ir-pagamento").disabled = itens.length === 0;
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
  if (window.formaPagamentoDemo) mensagem += `\nPagamento: ${window.formaPagamentoDemo}`;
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

renderizarFiltros();
renderizarCatalogo();
renderizarSacola();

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
