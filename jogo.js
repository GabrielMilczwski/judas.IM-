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
  modo: 'varios', fora: [], um: 'biblia', meus: [], usadas: {}, r: null });
let S = padrao();
try { S = { ...S, ...JSON.parse(localStorage.getItem(CHAVE) || '{}') } } catch {}
if (S.r?.v !== 2) S.r = null; // rodada guardada por uma versão antiga
const salva = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)) } catch {} };

let onde = 'inicio', relogio = 0, som, trava;
const temas = () => [...S.meus.map(t => ({ ...t, meu: true, icone: 'pencil', palavras: t.palavras.map(p => ({ p })) })), ...TEMAS];
const escolhidos = () => temas().filter(t => S.modo === 'um' ? t.id === S.um : !S.fora.includes(t.id));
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
${S.modo === 'varios' ? `<p>${n === temas().length ? 'Todos os temas entram. Toque nos que você não quer.' : `${n} de ${temas().length} temas na mistura. Toque para tirar ou devolver.`}</p><div class="linha"><button class="leve" data-a="todos">Incluir todos</button><button class="leve" data-a="limpa">Tirar todos</button></div>` : ''}
<div class="temas"><div><button class="tema novo" data-a="cria">${ic('plus')}<span>Criar tema<br><small>Digite suas palavras</small></span></button></div>${temas().map(t => `<div><button class="tema" data-a="tema" data-v="${esc(t.id)}" aria-pressed="${escolhidos().some(e => e.id === t.id)}">${ic(t.icone)}<span>${esc(t.nome)}<br><small>${S.modo === 'varios' && S.fora.includes(t.id) ? 'Fora' : t.palavras.length + ' palavras'}</small></span></button>${t.meu ? `<button class="ic edita" data-a="edita" data-v="${esc(t.id)}" aria-label="Editar ${esc(t.nome)}">${ic('settings-2')}</button>` : ''}</div>`).join('')}</div>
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
<div class="meio"><h1>${esc(nome(r.primeiro))} começa</h1><p>Cada um diz uma palavra ligada ao segredo, seguindo a roda. O impostor só pode chutar a palavra agora, antes da votação. ${r.imp.length > 1 ? `Há ${r.imp.length} impostores.` : 'Há 1 impostor.'}</p>
${S.tempo ? `<div class="tempo" id="tempo" role="timer">${relogioTxt()}</div><button class="claro" data-a="pausa">${r.fim ? 'Pausar' : 'Continuar'}</button>` : ''}</div>
<div class="pe"><button class="ir" data-a="votar">Ir para a votação</button><button class="claro" data-a="chutar">Impostor quer chutar</button><button class="leve" data-a="novapalavra">Sortear outra palavra</button></div></section>` },

chute: () => { const c = S.r.chute; return c == null ? `<section class="tela">${topo('Chute do impostor')}
<div><h1>Quem vai chutar?</h1><p style="margin-top:8px">O impostor se revela e tem uma única chance. Errou, o grupo vence.</p></div>${grade('chuta', S.jogadores.map((_, i) => i))}
<div class="pe"><button class="claro" data-a="volta">Voltar para a roda</button></div></section>`
: `<section class="tela">${topo('Chute do impostor')}<div class="meio"><h1>${esc(nome(c))} é impostor!</h1>${fila([c])}<p>Diga a palavra em voz alta. O grupo confirma: acertou?</p></div>
<div class="pe"><button class="ir" data-a="julga" data-v="chutou">Acertou</button><button class="claro" data-a="julga" data-v="errou">Errou</button></div></section>` },

voto: () => { const r = S.r, i = r.votos.length, n = r.ordem; return `<section class="tela">${topo(`Voto ${i + 1} de ${n}`)}
<div><h1>${esc(nome(i))}, quem é o impostor?</h1><p style="margin-top:8px">Vote em segredo e passe o celular.</p></div>
${grade('marca', S.jogadores.map((_, k) => k).filter(k => k !== i), r.marca)}
<div class="pe"><button class="ir" data-a="confirma" ${r.marca == null ? 'disabled' : ''}>${i + 1 < n ? `Votar e passar para ${esc(nome(i + 1))}` : 'Votar e revelar'}</button></div></section>` },

empate: () => { const r = S.r; return `<section class="tela">${topo('Empate')}
<div><h1>Deu empate</h1><p style="margin-top:8px">Conversem e escolham juntos quem acusar.</p></div>${grade('marca', r.empate, r.marca)}
<div class="pe"><button class="ir" data-a="acusa" ${r.marca == null ? 'disabled' : ''}>Acusar</button><button class="claro" data-a="semacordo">Sem acordo, o impostor escapa</button></div></section>` },

fim: () => { const r = S.r, v = r.imp.length > 1, g = r.venceu === 'pego' || r.venceu === 'errou';
  const como = { pego: () => `${nome(r.acusado)} foi acusado e era impostor.`, livre: () => r.acusado == null ? 'O grupo não chegou a um acordo.' : `O grupo acusou ${nome(r.acusado)}, que era inocente.`,
    chutou: () => `${nome(r.chute)} acertou a palavra durante a roda.`, errou: () => `${nome(r.chute)} tentou adivinhar e errou.` }[r.venceu]();
  return `<section class="tela">${topo('Resultado')}
<div class="meio" style="justify-content:start"><h1>${g ? 'O grupo venceu!' : v ? 'Os impostores venceram!' : 'O impostor venceu!'}</h1><p>${esc(como)}</p>${fila(r.imp)}
<div class="painel"><p>A palavra era</p><div class="palavra">${esc(r.palavra)}</div><p class="nota">${esc(r.tema)}</p></div>
<div class="painel"><h2>Placar</h2><ol class="placar">${ranking().map(x => linhaPlacar(x, r.ganhos[x.i])).join('')}</ol></div>
${r.votos.length ? `<div class="painel"><h2>Quem votou em quem</h2><ol class="placar votou">${r.votos.map((v, i) => `<li><span>${esc(nome(i))}</span><span>${esc(nome(v))}${r.imp.includes(v) ? '<small>impostor</small>' : ''}</span></li>`).join('')}</ol></div>` : ''}</div>
<div class="pe"><button class="ir" data-a="comeca">Próxima rodada</button><button class="claro" data-a="podio">Encerrar e ver o pódio</button><button class="leve" data-a="muda">Mudar tema ou jogadores</button></div></section>` },

podio: () => { const l = ranking(), tres = l.slice(0, 3); return `<section class="tela">${topo('Pódio')}
<div class="meio" style="justify-content:start"><h1>${l.filter(x => x.lugar === 1).length > 1 ? 'Empate no topo!' : `${esc(nome(l[0].i))} venceu!`}</h1>
<div class="podio">${[1, 0, 2].map(k => tres[k]).map(x => `<div class="l${x.lugar}">${boneco(x.i)}<b>${esc(nome(x.i))}</b><span><strong>${x.lugar}º</strong>${pts(x.pontos)}</span></div>`).join('')}</div>
${l.length > 3 ? `<div class="painel"><ol class="placar">${l.slice(3).map(x => linhaPlacar(x)).join('')}</ol></div>` : ''}</div>
<div class="pe"><button class="ir" data-a="denovo">Novo jogo, placar zerado</button><button class="leve" data-a="saiu">Voltar ao início</button></div></section>` },
};
const topo = t => `<div class="topo"><h2>${esc(t)}</h2><button class="ic" data-a="sair" aria-label="Sair da partida">${ic('x')}</button></div>`;
const pts = n => `${n} ${n === 1 ? 'ponto' : 'pontos'}`;
const ranking = () => S.jogadores.map((j, i) => ({ i, pontos: j.pontos, lugar: 1 + S.jogadores.filter(o => o.pontos > j.pontos).length })).sort((a, b) => b.pontos - a.pontos || a.i - b.i);
const linhaPlacar = (x, mais) => `<li><span>${x.lugar}º ${esc(nome(x.i))}</span><span>${mais ? `<em>+${mais}</em> ` : ''}${x.pontos}</span></li>`;
const grade = (acao, quem, marcado) => `<div class="votos">${quem.map(i => `<button data-a="${acao}" data-v="${i}" aria-pressed="${marcado === i}">${boneco(i)}${esc(nome(i))}</button>`).join('')}</div>`;
const fila = l => `<div class="fila">${l.map(i => `<div>${boneco(i, true)}${esc(nome(i))}</div>`).join('')}</div>`;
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
  S.r = { v: 2, palavra: w.p, dica: w.d || '', tema: t.nome, imp: embaralha([...Array(n).keys()]).slice(0, Math.min(S.impostores, maxImp())).sort((a, b) => a - b),
    primeiro: sorteia(n), ordem: n, vez: 0, votos: [], marca: null, chute: null, acusado: null, empate: [], ganhos: [], fim: 0, resta: S.tempo * 60000, venceu: '' };
  mostra('passa');
}
// Pontos: impostor pego = 1 para cada um do grupo, mais 1 para quem votou em um impostor.
// Impostor escapou = 3 para ele, e 1 para quem do grupo votou certo.
// Impostor acertou a palavra na roda = 3 para ele. Errou o chute = 1 para cada um do grupo.
function termina(v) { // v: pego, livre, chutou ou errou
  const r = S.r; if (r.venceu) return;
  r.venceu = v;
  r.ganhos = S.jogadores.map((_, i) => {
    if (r.imp.includes(i)) return v === 'livre' || v === 'chutou' ? 3 : 0;
    return (v === 'pego' || v === 'errou' ? 1 : 0) + (r.imp.includes(r.votos[i]) ? 1 : 0);
  });
  S.jogadores.forEach((j, i) => j.pontos += r.ganhos[i]);
  mostra('fim');
}
function acusa(i) { S.r.acusado = i; termina(S.r.imp.includes(i) ? 'pego' : 'livre') }
const zera = () => { S.r = null; S.jogadores.forEach(j => j.pontos = 0) };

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
  else { const novo = 'meu-' + Date.now(); S.meus.unshift({ id: novo, nome: n, palavras }); S.um = novo }
  caixa.close(); mostra('preparo', false);
});

// ---------- ações ----------
const A = {
  inicio: () => mostra('inicio'), preparo: () => { zera(); mostra('preparo') }, continua: () => mostra(S.r.tela || 'passa'),
  regras: () => abreCaixa(`<div class="c"><h2>Como jogar</h2><ol><li>Escolha os jogadores e os temas.</li><li>Passe o celular. Cada um segura a carta para ver a palavra em segredo. O impostor não recebe a palavra.</li><li>Em roda, cada um diz uma palavra ligada ao segredo. Nem óbvia demais, para não ajudar o impostor, nem estranha demais, para não virar suspeito.</li><li>Enquanto a roda estiver rolando, o impostor pode se revelar e chutar a palavra, uma única vez. Acertou, venceu. Errou, perdeu.</li><li>Na votação, cada um vota em segredo. O mais votado é acusado. Se for impostor, o grupo vence na hora. Com mais de um impostor, basta pegar um.</li></ol><h2>Pontos</h2><ol><li>Impostor pego: 1 ponto para cada um do grupo, e mais 1 para quem votou nele.</li><li>Impostor escapou: 3 pontos para ele, e 1 para quem votou certo.</li><li>Impostor acertou a palavra: 3 pontos para ele.</li><li>Impostor errou o chute: 1 ponto para cada um do grupo.</li></ol><button class="ir" data-a="fechacaixa">Entendi</button></div>`),
  fechacaixa: () => caixa.close(),
  mais: () => { const id = Math.max(...S.jogadores.map(j => j.id)) + 1; S.r = null; S.jogadores.push({ id, nome: '', pontos: 0 }); mostra('preparo', false); $(`#nome-${id}`).focus() },
  tira: v => { S.r = null; S.jogadores = S.jogadores.filter(j => j.id !== +v); mostra('preparo', false) },
  modo: v => { S.modo = v; mostra('preparo', false) },
  todos: () => { S.fora = []; mostra('preparo', false) },
  limpa: () => { S.fora = temas().map(t => t.id); mostra('preparo', false) },
  tema: v => { if (S.modo === 'um') S.um = v; else S.fora = S.fora.includes(v) ? S.fora.filter(x => x !== v) : [...S.fora, v]; mostra('preparo', false) },
  cria: () => editor(), edita: v => editor(S.meus.find(t => t.id === v)),
  apaga: v => { S.meus = S.meus.filter(t => t.id !== v); S.fora = S.fora.filter(x => x !== v); if (S.um === v) S.um = 'biblia'; delete S.usadas[v]; caixa.close(); mostra('preparo', false) },
  imp: v => { S.impostores = +v; mostra('preparo', false) }, dica: v => { S.dica = v; mostra('preparo', false) }, tempo: v => { S.tempo = +v; mostra('preparo', false) },
  comeca: () => { try { som ??= new AudioContext(); som.resume() } catch {} novaRodada() },
  proximo: () => { const r = S.r; if (++r.vez < r.ordem) mostra('passa'); else { r.vez = r.ordem - 1; r.fim = S.tempo ? Date.now() + r.resta : 0; mostra('conversa') } },
  pausa: () => { const r = S.r; if (r.fim) { r.resta = resta(); r.fim = 0 } else r.fim = Date.now() + r.resta; mostra('conversa', false) },
  votar: () => { const r = S.r; r.resta = resta(); r.fim = 0; mostra('voto') },
  novapalavra: () => novaRodada(),
  chutar: () => { const r = S.r; r.resta = resta(); r.fim = 0; r.chute = null; mostra('chute') },
  volta: () => { const r = S.r; r.fim = S.tempo ? Date.now() + r.resta : 0; mostra('conversa') },
  chuta: v => { v = +v; abreCaixa(`<div class="c"><h2>${esc(nome(v))} é o impostor?</h2><p>Confirme só se ${esc(nome(v))} quer mesmo se revelar e chutar a palavra.</p><button class="ir" data-a="chutaja" data-v="${v}">Sim, vou chutar</button><button class="claro" data-a="fechacaixa">Cancelar</button></div>`) },
  chutaja: v => { v = +v; if (S.r.imp.includes(v)) { caixa.close(); S.r.chute = v; mostra('chute') } else abreCaixa(`<div class="c"><h2>${esc(nome(v))} não é impostor</h2><p>O chute não vale. A roda continua.</p><button class="ir" data-a="naovale">Voltar para a roda</button></div>`) },
  naovale: () => { caixa.close(); A.volta() },
  julga: v => termina(v),
  marca: v => { const r = S.r; r.marca = r.marca === +v ? null : +v; mostra(onde, false) },
  confirma: () => { const r = S.r; r.votos.push(r.marca); r.marca = null;
    if (r.votos.length < r.ordem) return mostra('voto');
    const c = S.jogadores.map((_, i) => r.votos.filter(x => x === i).length), m = Math.max(...c);
    r.empate = c.flatMap((x, i) => x === m ? [i] : []);
    r.empate.length > 1 ? mostra('empate') : acusa(r.empate[0]) },
  acusa: () => acusa(S.r.marca), semacordo: () => termina('livre'),
  podio: () => mostra('podio'), denovo: () => { zera(); mostra('preparo') },
  muda: () => { S.r = null; mostra('preparo') },
  sair: () => abreCaixa(`<div class="c"><h2>Sair da partida?</h2><p>A rodada fica guardada e você pode continuar depois.</p><button class="ir" data-a="fechacaixa">Continuar jogando</button><button class="claro" data-a="saiu">Sair</button></div>`),
  saiu: () => { caixa.close(); if (S.r?.fim) { S.r.resta = resta(); S.r.fim = 0 } if (onde === 'podio') zera(); mostra('inicio') },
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
