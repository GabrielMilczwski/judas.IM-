'use strict';
{
const $ = s => document.querySelector(s), tela = $('#tela'), caixa = $('#caixa');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONES[n] || ICONES.pencil}</svg>`;

// Sorteio sem viés
const sorteia = n => { const a = new Uint32Array(1), lim = 2 ** 32 - 2 ** 32 % n; do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % n };
const embaralha = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = sorteia(i + 1); [l[i], l[j]] = [l[j], l[i]] } return l };

// ---------- estado salvo no aparelho ----------
const CHAVE = 'impostor-v1', MIN = 3, MAX = 20, MIN_PALAVRAS = 5;
const padrao = () => ({
  jogadores: [1, 2, 3, 4].map(id => ({ id, nome: '', pontos: 0 })), impostores: 1, dica: 'dica', tempo: 5,
  modo: 'varios', varios: ['biblia', 'filmes', 'comidas'], um: 'biblia', meus: [], usadas: {}, r: null });
let S = padrao();
try { S = { ...S, ...JSON.parse(localStorage.getItem(CHAVE) || '{}') } } catch {}
const salva = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)) } catch {} };

let onde = 'inicio', relogio = 0, som, trava;
const temas = () => [...S.meus.map(t => ({ ...t, meu: true, icone: 'pencil', palavras: t.palavras.map(p => ({ p })) })), ...TEMAS];
const escolhidos = () => temas().filter(t => S.modo === 'um' ? t.id === S.um : S.varios.includes(t.id));
const maxImp = () => Math.max(1, Math.floor((S.jogadores.length - 1) / 2));
const nome = i => S.jogadores[i].nome.trim() || `Jogador ${i + 1}`;

// ---------- desenho dos bonecos ----------
const CORES = ['#22b8b0', '#ffcb2e', '#4f7bf0', '#ff8fb8', '#8bcf4a', '#a977e8', '#ff9440', '#6fd6ff'];
const corpo = (cor, mau, x = 0, y = 0, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">
<path d="M8 112V52C8 22 26 6 50 6s42 16 42 46v60z" fill="${cor}"/><path d="M70 11c14 7 22 21 22 41v60H76V52c0-18-1-31-6-41z" fill="#2b0d17" opacity=".16"/>
${mau ? `<path d="M4 40c30-9 62-9 92 0v17c-9 11-28 12-37 2-5-5-13-5-18 0-9 10-28 9-37-2z" fill="#2b0d17"/><ellipse cx="29" cy="50" rx="10" ry="7" fill="#fff"/><ellipse cx="71" cy="50" rx="10" ry="7" fill="#fff"/><circle cx="34" cy="50" r="4.5" fill="#2b0d17"/><circle cx="76" cy="50" r="4.5" fill="#2b0d17"/><path d="M38 78q16 8 26-6" stroke="#2b0d17" stroke-width="5" fill="none" stroke-linecap="round"/>`
: `<circle cx="34" cy="48" r="8.5" fill="#fff"/><circle cx="64" cy="48" r="8.5" fill="#fff"/><circle cx="35" cy="49" r="4.5" fill="#2b0d17"/><circle cx="65" cy="49" r="4.5" fill="#2b0d17"/><path d="M38 70q12 11 24 0" stroke="#2b0d17" stroke-width="5" fill="none" stroke-linecap="round"/>`}</g>`;
const boneco = (i, mau) => `<svg class="b" viewBox="0 0 100 112" aria-hidden="true">${corpo(CORES[i % 8], mau)}</svg>`;
const cena = `<svg viewBox="0 0 560 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<circle cx="280" cy="250" r="215" fill="#e0452f"/><ellipse cx="280" cy="322" rx="330" ry="60" fill="#a92113"/>
${corpo('#a977e8', 0, 20, 128, 1.35)}${corpo('#8bcf4a', 0, 405, 138, 1.35)}${corpo('#22b8b0', 0, 108, 118, 1.65)}${corpo('#4f7bf0', 0, 300, 124, 1.65)}${corpo('#ffcb2e', 1, 180, 92, 2.05)}
<path d="M0 318h560v30H0z" fill="#2b0d17"/></svg>`;

// ---------- telas ----------
const T = {
inicio: () => `<section class="tela inicio"><div class="txt"><h1>Impostor</h1><p>Todos sabem a palavra, menos um. Descubra quem está blefando.</p></div>
<div class="cena">${cena}</div>
<div class="pe">${S.r ? `<button class="ir" data-a="continua">Continuar partida</button><button class="claro" data-a="preparo">Nova partida</button>` : `<button class="ir" data-a="preparo">Jogar</button>`}
<button class="leve" data-a="regras">Como jogar</button></div></section>`,

preparo: () => {
  const n = escolhidos().length, mi = maxImp();
  return `<section class="tela"><div class="topo"><button class="ic" data-a="inicio" aria-label="Voltar">${ic('arrow-left')}</button><h2>Preparar partida</h2></div>
<div class="painel"><h2>Jogadores (${S.jogadores.length})</h2><div class="jog">${S.jogadores.map((j, i) => `<div>${boneco(i)}<input type="text" id="nome-${j.id}" data-nome="${j.id}" value="${esc(j.nome)}" placeholder="Jogador ${i + 1}" aria-label="Nome do jogador ${i + 1}" maxlength="18" autocomplete="off" enterkeyhint="next"><button class="ic" data-a="tira" data-v="${j.id}" aria-label="Remover ${esc(nome(i))}" ${S.jogadores.length <= MIN ? 'disabled' : ''}>${ic('x')}</button></div>`).join('')}</div>
<button class="claro" style="background:#f2e2d0" data-a="mais" ${S.jogadores.length >= MAX ? 'disabled' : ''}>Adicionar jogador</button></div>
<h2>Tema</h2>
<div class="seg" style="color:var(--tinta)">${[['varios', 'Misturar temas'], ['um', 'Um tema só']].map(([v, t]) => `<button data-a="modo" data-v="${v}" aria-pressed="${S.modo === v}">${t}</button>`).join('')}</div>
${S.modo === 'varios' ? `<div class="linha"><button class="leve" data-a="todos">Marcar todos</button><button class="leve" data-a="limpa">Desmarcar</button></div>` : ''}
<div class="temas"><div><button class="tema novo" data-a="cria">${ic('plus')}<span>Criar tema<br><small>Digite suas palavras</small></span></button></div>${temas().map(t => `<div><button class="tema" data-a="tema" data-v="${esc(t.id)}" aria-pressed="${S.modo === 'um' ? S.um === t.id : S.varios.includes(t.id)}">${ic(t.icone)}<span>${esc(t.nome)}<br><small>${t.palavras.length} palavras</small></span></button>${t.meu ? `<button class="ic edita" data-a="edita" data-v="${esc(t.id)}" aria-label="Editar ${esc(t.nome)}">${ic('settings-2')}</button>` : ''}</div>`).join('')}</div>
<div class="painel"><h2>Regras</h2>
${mi > 1 ? `<div><p>Impostores</p><div class="seg">${Array.from({ length: Math.min(mi, 5) }, (_, i) => i + 1).map(v => `<button data-a="imp" data-v="${v}" aria-pressed="${Math.min(S.impostores, mi) === v}">${v}</button>`).join('')}</div></div>` : `<p class="nota">1 impostor. A partir de 5 jogadores dá para ter mais.</p>`}
<div><p>O impostor recebe</p><div class="seg">${[['nada', 'Nada'], ['tema', 'O tema'], ['dica', 'Tema e dica']].map(([v, t]) => `<button data-a="dica" data-v="${v}" aria-pressed="${S.dica === v}">${t}</button>`).join('')}</div></div>
<div><p>Tempo de conversa</p><div class="seg">${[[0, 'Livre'], [3, '3 min'], [5, '5 min'], [8, '8 min']].map(([v, t]) => `<button data-a="tempo" data-v="${v}" aria-pressed="${S.tempo === v}">${t}</button>`).join('')}</div></div></div>
<div class="pe"><button class="ir" data-a="comeca" ${n ? '' : 'disabled'}>${n ? 'Começar' : 'Escolha um tema'}</button></div></section>` },

passa: () => { const r = S.r, i = r.vez; return `<section class="tela">${topo(`${i + 1} de ${r.ordem}`)}
<div class="meio"><h1>${esc(nome(i))}</h1>
<button class="carta" id="carta" aria-live="polite">${frente(i)}</button></div>
<div class="pe"><button class="ir" id="vi" data-a="proximo" disabled>${i + 1 < r.ordem ? `Passar para ${esc(nome(i + 1))}` : 'Todos já viram'}</button></div></section>` },

conversa: () => { const r = S.r; return `<section class="tela">${topo('Hora das dicas')}
<div class="meio"><h1>${esc(nome(r.primeiro))} começa</h1><p>Cada um diz uma palavra ligada ao segredo, seguindo a roda. ${r.imp.length > 1 ? `Há ${r.imp.length} impostores.` : 'Há 1 impostor.'}</p>
${S.tempo ? `<div class="tempo" id="tempo" role="timer">${relogioTxt()}</div><button class="claro" data-a="pausa">${r.fim ? 'Pausar' : 'Continuar'}</button>` : ''}</div>
<div class="pe"><button class="ir" data-a="votar">Ir para a votação</button><button class="leve" data-a="novapalavra">Sortear outra palavra</button></div></section>` },

voto: () => { const r = S.r, q = r.imp.length; return `<section class="tela">${topo('Votação')}
<div><h1>Quem é o impostor?</h1><p style="margin-top:8px">No três, todos apontam para alguém. Marque ${q > 1 ? `os ${q} mais votados` : 'o mais votado'}.</p></div>
<div class="votos">${S.jogadores.map((_, i) => `<button data-a="suspeito" data-v="${i}" aria-pressed="${r.votos.includes(i)}">${boneco(i)}${esc(nome(i))}</button>`).join('')}</div>
<div class="pe"><button class="ir" data-a="revela" ${r.votos.length === q ? '' : 'disabled'}>Revelar</button></div></section>` },

chance: () => { const v = S.r.imp.length > 1; return `<section class="tela">${topo('Revelação')}
<div class="meio"><h1>${v ? 'Pegaram os impostores!' : 'Pegaram o impostor!'}</h1>${fila()}<p>Última chance: ${v ? 'eles podem' : 'o impostor pode'} dizer em voz alta qual era a palavra. Acertou?</p></div>
<div class="pe"><button class="ir" data-a="fecha" data-v="grupo">Errou, o grupo vence</button><button class="claro" data-a="fecha" data-v="imp">Acertou, vitória do impostor</button></div></section>` },

fim: () => { const r = S.r, g = r.venceu === 'grupo', v = r.imp.length > 1; return `<section class="tela">${topo('Resultado')}
<div class="meio" style="justify-content:start"><h1>${g ? 'O grupo venceu!' : v ? 'Os impostores venceram!' : 'O impostor venceu!'}</h1>${fila()}
<div class="painel"><p>A palavra era</p><div class="palavra">${esc(r.palavra)}</div><p class="nota">${esc(r.tema)}</p></div>
<div class="painel"><h2>Placar</h2><ol class="placar">${S.jogadores.map((j, i) => [nome(i), j.pontos]).sort((a, b) => b[1] - a[1]).map(([n, p]) => `<li><span>${esc(n)}</span><span>${p}</span></li>`).join('')}</ol><p class="nota">Vitória do grupo vale 1 ponto para cada um. Vitória do impostor vale 2.</p></div></div>
<div class="pe"><button class="ir" data-a="comeca">Próxima rodada</button><button class="leve" data-a="muda">Mudar tema ou jogadores</button></div></section>` },
};
const topo = t => `<div class="topo"><h2>${esc(t)}</h2><button class="ic" data-a="sair" aria-label="Sair da partida">${ic('x')}</button></div>`;
const fila = () => `<div class="fila">${S.r.imp.map(i => `<div>${boneco(i, true)}${esc(nome(i))}</div>`).join('')}</div>`;
const frente = i => `${boneco(i)}<div class="palavra">Segure para ver</div><p>Só ${esc(nome(i))} pode olhar.</p>`;
const verso = i => { const r = S.r;
  if (!r.imp.includes(i)) return `<p>A palavra é</p><div class="palavra">${esc(r.palavra)}</div><p>Tema: ${esc(r.tema)}</p>`;
  const d = S.dica === 'dica' && r.dica ? `Tema: ${esc(r.tema)}<br>Dica: ${esc(r.dica)}` : S.dica !== 'nada' ? `Tema: ${esc(r.tema)}` : 'Disfarce e descubra a palavra';
  return `<p>Você é o</p><div class="palavra">Impostor</div><p>${d}</p>` };

function mostra(t, rola = true) {
  const y = scrollY; clearInterval(relogio); onde = t;
  if (S.r && t !== 'inicio' && t !== 'preparo') S.r.tela = t;
  salva(); tela.innerHTML = T[t]();
  scrollTo(0, rola ? 0 : y);
  if (t === 'passa') ligaCarta();
  if (t === 'conversa' && S.tempo) relogio = setInterval(tique, 250);
  acorda(!['inicio', 'preparo'].includes(t));
}

// ---------- segurar para ver ----------
function ligaCarta() {
  const c = $('#carta'), i = S.r.vez;
  let aberta = false;
  const abre = () => { if (aberta) return; aberta = true; c.innerHTML = verso(i); $('#vi').disabled = false };
  const fecha = () => { if (!aberta) return; aberta = false; if (c.isConnected) c.innerHTML = frente(i) };
  c.onpointerdown = e => { try { c.setPointerCapture(e.pointerId) } catch {} abre() };
  c.onpointerup = c.onpointercancel = c.onlostpointercapture = c.onblur = fecha;
  c.oncontextmenu = e => e.preventDefault();
  c.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); abre() } };
  c.onkeyup = fecha;
  esconde = fecha;
}
let esconde = () => {};
document.addEventListener('visibilitychange', () => { if (document.hidden) esconde(); else if (S.r && !['inicio', 'preparo'].includes(onde)) acorda(true) });

// ---------- cronômetro ----------
const resta = () => { const r = S.r; return Math.max(0, r.fim ? r.fim - Date.now() : r.resta) };
const relogioTxt = () => { const s = Math.ceil(resta() / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` };
function tique() {
  const e = $('#tempo'); if (!e) return;
  e.textContent = relogioTxt();
  if (S.r.fim && !resta()) { S.r.fim = 0; S.r.resta = 0; apita(); mostra('voto') }
}
function apita() {
  try { navigator.vibrate?.([300, 120, 300]) } catch {}
  try { [0, .3, .6].forEach(t => { const o = som.createOscillator(), g = som.createGain(); o.frequency.value = 740; g.gain.value = .2; o.connect(g).connect(som.destination); o.start(som.currentTime + t); o.stop(som.currentTime + t + .18) }) } catch {}
}
async function acorda(sim) { // mantém a tela ligada durante a partida
  try { if (sim) { if (!trava || trava.released) trava = await navigator.wakeLock.request('screen') } else { await trava?.release(); trava = null } } catch {}
}

// ---------- rodada ----------
function novaRodada() {
  const ts = escolhidos(); if (!ts.length) return mostra('preparo');
  const t = ts[sorteia(ts.length)]; // primeiro o tema, depois a palavra: listas grandes não dominam
  let usadas = S.usadas[t.id] || [], livres = t.palavras.filter(w => !usadas.includes(w.p));
  if (!livres.length) { const ultima = usadas.at(-1); usadas = []; livres = t.palavras.filter(w => w.p !== ultima) }
  const w = livres[sorteia(livres.length)], n = S.jogadores.length;
  S.usadas[t.id] = [...usadas, w.p];
  S.r = { palavra: w.p, dica: w.d || '', tema: t.nome, imp: embaralha([...Array(n).keys()]).slice(0, Math.min(S.impostores, maxImp())).sort((a, b) => a - b),
    primeiro: sorteia(n), ordem: n, vez: 0, votos: [], fim: 0, resta: S.tempo * 60000, venceu: '' };
  mostra('passa');
}
function termina(v) {
  const r = S.r; if (r.venceu) return;
  r.venceu = v;
  S.jogadores.forEach((j, i) => { const mau = r.imp.includes(i); if (v === 'grupo' ? !mau : mau) j.pontos += v === 'grupo' ? 1 : 2 });
  mostra('fim');
}

// ---------- caixas ----------
const abreCaixa = h => { caixa.innerHTML = h; if (!caixa.open) caixa.showModal() };
const editor = t => abreCaixa(`<form id="ft" data-id="${esc(t?.id || '')}"><h2>${t ? 'Editar tema' : 'Criar tema'}</h2>
<label>Nome do tema<input type="text" id="t-nome" maxlength="30" autocomplete="off" value="${esc(t?.nome || '')}" placeholder="Ex.: Nossa família"></label>
<label>Palavras<textarea id="t-pal" placeholder="Uma por linha ou separadas por vírgula">${esc(t?.palavras.join('\n') || '')}</textarea></label>
<p class="nota">Mínimo de ${MIN_PALAVRAS} palavras. Com 20 ou mais, fica difícil para quem digitou adivinhar.</p><p class="erro" id="t-erro" role="alert"></p>
<button class="ir">Salvar tema</button><button type="button" class="claro" data-a="fechacaixa">Cancelar</button>${t ? `<button type="button" class="erro" data-a="apaga" data-v="${esc(t.id)}">Apagar tema</button>` : ''}</form>`);
caixa.addEventListener('submit', e => {
  e.preventDefault();
  const id = e.target.dataset.id, n = $('#t-nome').value.trim(), vistas = new Set();
  const palavras = $('#t-pal').value.split(/[\n,;]+/).map(p => p.trim().slice(0, 50)).filter(p => p && !vistas.has(p.toLowerCase()) && vistas.add(p.toLowerCase()));
  if (!n) return $('#t-erro').textContent = 'Dê um nome ao tema.';
  if (palavras.length < MIN_PALAVRAS) return $('#t-erro').textContent = `Faltam ${MIN_PALAVRAS - palavras.length} palavras diferentes.`;
  if (id) Object.assign(S.meus.find(t => t.id === id), { nome: n, palavras });
  else { const novo = 'meu-' + Date.now(); S.meus.unshift({ id: novo, nome: n, palavras }); S.um = novo; if (S.modo === 'varios') S.varios.push(novo) }
  caixa.close(); mostra('preparo', false);
});

// ---------- ações ----------
const A = {
  inicio: () => mostra('inicio'), preparo: () => mostra('preparo'), continua: () => mostra(S.r.tela || 'passa'),
  regras: () => abreCaixa(`<div class="c"><h2>Como jogar</h2><ol><li>Escolha os jogadores e os temas.</li><li>Passe o celular. Cada um segura a carta para ver a palavra em segredo. O impostor não recebe a palavra.</li><li>Em roda, cada um diz uma palavra ligada ao segredo. Nem óbvia demais, para não ajudar o impostor, nem estranha demais, para não virar suspeito.</li><li>Conversem e votem em quem está blefando.</li><li>Se o impostor for pego, ele ainda vence se adivinhar a palavra.</li></ol><button class="ir" data-a="fechacaixa">Entendi</button></div>`),
  fechacaixa: () => caixa.close(),
  mais: () => { const id = Math.max(...S.jogadores.map(j => j.id)) + 1; S.r = null; S.jogadores.push({ id, nome: '', pontos: 0 }); mostra('preparo', false); $(`#nome-${id}`).focus() },
  tira: v => { S.r = null; S.jogadores = S.jogadores.filter(j => j.id !== +v); mostra('preparo', false) },
  modo: v => { S.modo = v; mostra('preparo', false) },
  todos: () => { S.varios = temas().map(t => t.id); mostra('preparo', false) },
  limpa: () => { S.varios = []; mostra('preparo', false) },
  tema: v => { if (S.modo === 'um') S.um = v; else S.varios = S.varios.includes(v) ? S.varios.filter(x => x !== v) : [...S.varios, v]; mostra('preparo', false) },
  cria: () => editor(), edita: v => editor(S.meus.find(t => t.id === v)),
  apaga: v => { S.meus = S.meus.filter(t => t.id !== v); S.varios = S.varios.filter(x => x !== v); if (S.um === v) S.um = 'biblia'; delete S.usadas[v]; caixa.close(); mostra('preparo', false) },
  imp: v => { S.impostores = +v; mostra('preparo', false) }, dica: v => { S.dica = v; mostra('preparo', false) }, tempo: v => { S.tempo = +v; mostra('preparo', false) },
  comeca: () => { try { som ??= new AudioContext(); som.resume() } catch {} novaRodada() },
  proximo: () => { const r = S.r; if (++r.vez < r.ordem) mostra('passa'); else { r.vez = r.ordem - 1; r.fim = S.tempo ? Date.now() + r.resta : 0; mostra('conversa') } },
  pausa: () => { const r = S.r; if (r.fim) { r.resta = resta(); r.fim = 0 } else r.fim = Date.now() + r.resta; mostra('conversa', false) },
  votar: () => { const r = S.r; r.resta = resta(); r.fim = 0; mostra('voto') },
  novapalavra: () => novaRodada(),
  suspeito: v => { const r = S.r; v = +v; if (r.votos.includes(v)) r.votos = r.votos.filter(x => x !== v); else r.votos = [...r.votos, v].slice(-r.imp.length); mostra('voto', false) },
  revela: () => S.r.votos.every(v => S.r.imp.includes(v)) ? mostra('chance') : termina('imp'),
  fecha: v => termina(v),
  muda: () => { S.r = null; mostra('preparo') },
  sair: () => abreCaixa(`<div class="c"><h2>Sair da partida?</h2><p>A rodada fica guardada e você pode continuar depois.</p><button class="ir" data-a="fechacaixa">Continuar jogando</button><button class="claro" data-a="saiu">Sair</button></div>`),
  saiu: () => { caixa.close(); if (S.r?.fim) { S.r.resta = resta(); S.r.fim = 0 } if (S.r?.venceu) S.r = null; mostra('inicio') },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v) });
document.addEventListener('input', e => { const id = e.target.dataset?.nome; if (id) { S.jogadores.find(j => j.id === +id).nome = e.target.value; salva() } });

// Botão voltar do Android: volta de tela em vez de fechar o app
if (self === top) {
  const segura = () => { try { history.pushState(1, '') } catch {} };
  segura();
  addEventListener('popstate', () => {
    if (caixa.open) caixa.close(); else if (onde === 'inicio') return history.back(); else if (onde === 'preparo') mostra('inicio'); else A.sair();
    segura();
  });
}
if ('serviceWorker' in navigator && self === top && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
mostra('inicio');
}
