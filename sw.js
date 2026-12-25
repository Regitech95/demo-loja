// Vitrine Urbana — loja demonstrativa: cópia essencial da página
// neste aparelho, para abrir mesmo com internet fraca ou sem internet.
// Ao mudar index.html, estilo.css ou script.js, suba a versão do cache.
const CACHE = "vitrine-urbana-demo-v1";
const ESSENCIAL = ["./", "./index.html", "./estilo.css", "./script.js"];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ESSENCIAL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(
        nomes
          .filter((nome) => nome.startsWith("vitrine-urbana-demo-") && nome !== CACHE)
          .map((nome) => caches.delete(nome))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  const pedido = evento.request;
  // Só GET do próprio site entra no cache: WhatsApp, fontes e
  // qualquer endereço de fora passam direto pela rede.
  if (pedido.method !== "GET") return;
  let url;
  try { url = new URL(pedido.url); } catch { return; }
  if (url.origin !== self.location.origin) return;

  if (pedido.mode === "navigate") {
    // Página: rede primeiro (versão nova quando houver internet);
    // sem rede, a cópia guardada neste aparelho.
    evento.respondWith(
      fetch(pedido)
        .then((resposta) => {
          const copia = resposta.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copia));
          return resposta;
        })
        .catch(() => caches.match("./index.html", { ignoreSearch: true }))
    );
    return;
  }

  // Estilos e script: cópia guardada na hora, atualizada em segundo
  // plano para a próxima visita (internet fraca não trava a página).
  evento.respondWith(
    caches.match(pedido, { ignoreSearch: true }).then((guardado) => {
      const daRede = fetch(pedido)
        .then((resposta) => {
          if (resposta && resposta.ok) {
            const copia = resposta.clone();
            caches.open(CACHE).then((cache) => cache.put(pedido, copia));
          }
          return resposta;
        })
        .catch(() => guardado);
      return guardado || daRede;
    })
  );
});
