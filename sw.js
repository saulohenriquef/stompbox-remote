// StompBox Remote — cache offline.
// Ao publicar uma versão nova, mude o número do CACHE para forçar a atualização.
//
// v45.0 (30/12/2026 15:55) — só o número (o Conectar sem a tela de escolher e a frase do topo inteira num toque).
// v44.0 (30/12/2026 13:30) — só o número (a opção de tocar num slot e abrir a aba Timbres).
// v43.0 (30/12/2026 13:03) — só o número (a seção Disparo com dinâmica).
// v42.0 (30/12/2026 02:44) — o número, e o partitura.html da v3.4 (os defeitos dos arquivos separados avisam). Na Remote, a seção Disparo em três toques.
// v41.3 (28/12/2026 14:33) — só o número (o BUMBO FSA com o desenho do cajon).
// v41.2 (28/12/2026 14:25) — só o número (o desenho do BUMBO 808).
// v41.1 (28/12/2026 14:16) — só o número (os instrumentos no lugar dos botões, o Splash e o F5).
// v41.0 (28/12/2026 14:02) — só o número (a seção Instrumentos).
// v40.5 (28/12/2026 13:33) — o número, e o partitura.html da v3.3 (os bumbos e os pratos, cada um com a afinação dele).
// v40.4 (28/12/2026 13:19) — o número, e o partitura.html da v3.2 (os dois violões com som).
// v40.3 (28/12/2026 12:59) — o número, e o partitura.html da v3.1 (os quatro efeitos com som).
// v40.2 (27/12/2026 12:02) — a StompBox Partitura (partitura.html) entrou na lista do que fica guardado: sem internet, ela abre sempre.
//         Antes, ela só ficava guardada se fosse aberta com internet, e cada versão nova apagava a cópia. PÁGINA NOVA NO SITE? Ponha na lista ARQUIVOS.
// v40.1 (26/12/2026 14:42) — só o número (a simulada solta só na aba dela).
// v40.0 (26/12/2026 14:30) — os ritmos e os timbres em arquivos separados (ritmos_fr.h e timbres.json).
//         Esses dois vêm da rede primeiro; sem internet, ou se ela demorar mais de 4 s, vale a última cópia.
//         TROCOU SÓ UM DELES NO SITE? Não precisa mudar o número do CACHE.
// v39.4 (26/12/2026 14:15) — só o número (o LED do MN na simulada e a cor da rota do click).
// v39.3 (26/12/2026 14:05) — o número, e o partitura.html da v2.3 (a GUARANIA, a GUARANIA2 e a PRIMAVERA).
// v39.2 (26/12/2026 13:49) — o número, e o partitura.html da v2.2 (o ritmo certo no visor, o Tap e a troca de modo).
// v39.1 (26/12/2026 02:02) — só o número (os ritmos, o TAP e o botão de som da simulada).
// v39.0 (26/12/2026 01:38) — só o número (o som da StompBox simulada).
// v38.3 (26/12/2026 01:05) — só o número (o botão de mudar as seções, discreto).
// v38.2 (26/12/2026 00:56) — só o número (todas as abas são personalizáveis).
// v38.1 (25/12/2026 22:35) — só o número (cada aba abre e fecha as seções por conta própria).
// v9.2 (01/11/2026 00:58) — só o número (o Triângulo S no FR, firmware v43.0).
// v9.1 (30/10/2026 17:33) — só o número (o aro do ONE de volta junto com o número, a ordem livre das seções e a grade com 2, 3 ou 4 colunas).
// v9.0 (30/10/2026 09:27) — só o número (CSS numa folha só, calibração do pad e catálogo do pedal, firmware v42.0).
// v8.1 — só o número (o ONE PEDAL com o número invertido e dois toques no cartão, firmware v41.1).
// v8.0 — só o número (o modo ONE PEDAL, firmware v41).
// v7.0 — só o número (o arquivo com todas as configurações e o Restaurar do arquivo).
// v6.3 — só o número (o gabinete preso embaixo da tela e as categorias prontas).
// v6.2 — só o número (o botão de ligar no gabinete e o splash da StompBox simulada).
// v6.1 — só o número (o modo offline simples: a página faz o papel da StompBox, sem arquivo extra).
// v6.0 — o número e o stompbox.wasm (o firmware do modo offline). Saiu na v6.1.
// v5.1 — só o número (visor que amplia, LED azul, ícone novo). Os PNGs do ícone
//         (icon-192, icon-512, icon-maskable-512) ficam fora da lista de propósito:
//         quem os busca é o Android, ao instalar ou atualizar o app — a página não usa.
// v5.0 — só o número (balão novo: Simulação do Pedal, com o visor desenhado como o firmware).
// v4.3 — só o número (seleção dos slots no modo escuro corrigida, cores sóbrias).
// v4.2 — só o número (modo claro e modo escuro).
// v4.1 — só o número (fundo preto pro OLED, apagar volumes gravados).
// v4.0 — só o número (categorias, números no catálogo, taps do pedal no Andamento).
// v3.21 — só o número (gravar os volumes no pedal).
// v3.20.2 — só o número (FR e MN trocados: MN = 01, FR = 11).
// v3.20.1 — só o número (chaves do modo corrigidas: AT | SB | FR·MN + FR/MN).
// v3.20 — só o número (▶ do sampler toca o último sample).
// v3.19.1 — só o número (chaves do modo como as do pedal: 3 posições + 2).
// v3.19 — só o número (modo pelo celular, barra de status, disparos nos slots).
//         A partir daqui o arquivo sai como StompBox_Remote_vX.YY_sw.js; no site
//         ele continua se chamando sw.js.
// v3.18 — só o número (segurar um timbre abre o fader dele).
// v3.17.1 — só o número (o 00 MUTE de enfeite no sampler).
// v3.17 — só o número (modo sampler).
// v3.16 — só o número (Meus presets, faders pela alça, balões recolhíveis).
// v3.15 — só o número (página com MUTE, cena e volume absoluto).
// v3.14 — além do número, cinco ajustes:
//  1) A instalação busca os arquivos PULANDO o cache HTTP do navegador
//     (cache: 'reload'). O GitHub Pages manda o navegador guardar os
//     arquivos por 10 minutos: publicando e abrindo o app logo em seguida,
//     o cache novo podia nascer com a página VELHA dentro.
//  2) A atualização em segundo plano passou a ser esperada (waitUntil).
//     Antes ela era solta, e o navegador podia encerrar o service worker
//     no meio dela — a cópia nova não chegava a ser guardada.
//  3) Essa atualização pergunta ao servidor (cache: 'no-cache') em vez de
//     aceitar a cópia guardada pelo navegador. Com o GitHub Pages, a
//     pergunta é leve: se nada mudou, volta só um "não mudou".
//  4) Só mexe em pedidos do próprio site.
//  5) Offline, uma navegação que não bate exatamente com o que está
//     guardado (ex.: endereço com ?parâmetro) recebe o index.html do
//     cache, em vez da página de erro do navegador.
const CACHE = 'stompbox-v45.0';
const ARQUIVOS = ['./', './index.html', './partitura.html', './manifest.json', './icon.svg'];   // v40.2: + a partitura
const DADOS = ['./ritmos_fr.h', './timbres.json'];   // v40.0 (se um faltar, a instalação segue: a página tem a cópia de dentro)
const ehDado = u => DADOS.some(d => new URL(d, self.location).pathname === new URL(u).pathname);

self.addEventListener('install', ev => {
  ev.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' })))   // (1)
        .then(() => Promise.all(DADOS.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', ev => {
  ev.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;   // (4)
  const navegacao = req.mode === 'navigate';

  // cópia fresca do servidor (3), guardada no cache se vier boa
  const atualizar = fetch(req.url, { cache: 'no-cache' }).then(res => {
    if (res && res.ok) {
      const copia = res.clone();
      return caches.open(CACHE).then(c => c.put(req, copia)).then(() => res);
    }
    return res;
  });
  ev.waitUntil(atualizar.catch(() => {}));   // (2)

  if (ehDado(req.url)){   // v40.0 — a rede primeiro
    const guardado = () => caches.match(req, { ignoreSearch: true });
    const demora = new Promise(r => setTimeout(r, 4000)).then(guardado).then(h => h || atualizar);
    ev.respondWith(Promise.race([atualizar, demora]).then(res => res && res.ok ? res : guardado().then(h => h || res)).catch(() => guardado().then(h => h || Response.error())));
    return;
  }

  ev.respondWith(
    caches.match(req, { ignoreSearch: navegacao }).then(hit => {
      // tem no cache: devolve na hora; a atualização acima termina sozinha
      if (hit) return hit;
      // não tem: vai à rede; offline, navegação cai no index.html (5)
      return atualizar.catch(() => navegacao ? caches.match('./index.html') : Response.error());
    })
  );
});
