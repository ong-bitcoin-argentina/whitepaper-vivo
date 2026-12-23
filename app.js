const glossary={
  'Sats':['La unidad más chica de bitcoin: 1 BTC son 100.000.000 sats.',[2,6,9,11]],
  'Intermediario de confianza':['Alguien, como un banco o un procesador de pagos, en quien tenés que confiar para que registre bien tu pago.',[1,2,12]],
  'Contracargo':['Cuando el banco revierte un pago con tarjeta a pedido de quien compró, después de hecho.',[1]],
  'Firma digital':['Prueba matemática de que quien autoriza un gasto tiene la clave privada. Cualquiera la puede verificar con la clave pública, sin conocer la privada.',[2,10,12]],
  'Doble gasto':['Intentar usar la misma plata dos veces. Con dinero digital es el problema central, porque los datos se copian.',[1,2,5,11]],
  'Mempool':['La sala de espera de cada nodo: transacciones válidas que todavía no entraron en un bloque.',[2,5]],
  'Hash':['Una huella digital de tamaño fijo de cualquier dato. Si cambiás una sola letra, la huella cambia por completo, y no se puede volver atrás.',[3,4,7,8]],
  'Sello de tiempo':['Prueba de que ciertos datos existían antes de un momento, por ejemplo publicando su hash.',[3]],
  'Bloque':['Un paquete de transacciones con un encabezado que incluye el hash del bloque anterior. Sale uno cada 10 minutos en promedio.',[3,4,5,6]],
  'Nonce':['El número que el minero va cambiando para buscar un hash por debajo del objetivo.',[4]],
  'Dificultad':['Qué tan bajo tiene que ser el hash para que el bloque valga. Se ajusta cada 2.016 bloques.',[4]],
  'Nodo':['Una computadora que guarda la cadena, valida cada regla y retransmite transacciones y bloques.',[5,8,12]],
  'Bifurcación':['Cuando dos bloques válidos compiten por el mismo lugar. Se resuelve sola cuando una rama acumula más trabajo.',[5]],
  'Minería':['Probar nonces a fuerza bruta para ganar el derecho a agregar el próximo bloque y cobrar la recompensa.',[4,6]],
  'Coinbase':['La primera transacción de cada bloque: crea las monedas nuevas y cobra las comisiones para el minero. (No confundir con la empresa del mismo nombre.)',[6]],
  'Halving':['El momento, cada 210.000 bloques, en que el subsidio por bloque se reduce a la mitad.',[6]],
  'UTXO':['Salida no gastada: como un billete que todavía podés usar. Se gasta entera, una sola vez.',[2,9]],
  'Árbol de Merkle':['Una forma de resumir muchas transacciones en un solo hash combinándolas de a pares.',[7,8]],
  'Vuelto':['La salida que devuelve a quien paga lo que sobra de sus entradas.',[9]],
  'Comisión':['La diferencia entre lo que entra y lo que sale de una transacción. Se la lleva el minero.',[6,9]],
  'Confirmación':['Cada bloque que se apila encima del que contiene tu transacción. Más confirmaciones, menos riesgo.',[2,5,11]],
  'Seudónimo':['Tus pagos no llevan tu nombre, pero sí direcciones que se pueden observar y vincular.',[10]]
};
const icon={
  explain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg>',
  steps:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  story:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  why:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/></svg>',
  original:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
  lab:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2h6M10 2v6L4 19a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 19L14 8V2"/><path d="M7 15h10"/></svg>',
  hist:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v4H4zM5 8v12h14V8M10 12h4"/></svg>',
  today:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  words:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/></svg>',
  warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/></svg>',
  quiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>'
};
const $=s=>document.querySelector(s),pdf='https://bitcoin.org/bitcoin.pdf';
let active=-1,epoch=0;
const layers={explain:true,lab:true,history:true,words:true,today:true,paper:true};
const layerNames={explain:'Explicación',lab:'Laboratorio',history:'Lo que discutió Satoshi',words:'Palabras nuevas',today:'De 2008 a hoy',paper:'Original'};
const fmt=n=>n.toLocaleString('es-AR');
const pcs=x=>x>=0.999995?'100%':x<0.00001?'<0,001%':(x*100).toLocaleString('es-AR',{maximumSignificantDigits:2})+'%';
const pct=x=>x>=0.999995?'100%':x<0.00001?'menos de 0,001%':(x*100).toLocaleString('es-AR',{maximumSignificantDigits:3})+'%';
let seen=new Set();
try{seen=new Set(JSON.parse(localStorage.getItem('wv-seen')||'[]'))}catch(e){}
function saveSeen(){try{localStorage.setItem('wv-seen',JSON.stringify([...seen]))}catch(e){}}
const fakeHash=i=>{let h=2166136261^(i*7919);let s='';for(let k=0;k<6;k++){h=Math.imul(h^(h>>>13),16777619)>>>0;s+=(h%256).toString(16).padStart(2,'0')}return '00'+s.slice(2)};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Probabilidad de éxito del atacante: traducción directa del código en C de la sección 11 del paper */
function attackerSuccess(q,z){const p=1-q;if(q>=p)return 1;const lambda=z*(q/p);let sum=1;for(let k=0;k<=z;k++){let poisson=Math.exp(-lambda);for(let i=1;i<=k;i++)poisson*=lambda/i;sum-=poisson*(1-Math.pow(q/p,z-k))}return Math.max(0,sum)}

function drawProgress(){
  const n=seen.size;$('#progTxt').textContent=n+' de 12 capítulos';$('#progBar').style.width=(n/12*100)+'%';
  $('#blocks').innerHTML=chapters.map((c,j)=>`<button class="blk ${j===active?'now':seen.has(j)?'seen':''}" data-go="${j}" aria-label="Capítulo ${j+1}: ${c.t}"><span class="n">${String(j+1).padStart(2,'0')}</span><span class="h">${fakeHash(j)}…</span><span class="t">${c.t}</span></button>`).join('');
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{location.hash='capitulo-'+(+b.dataset.go+1);$('#lectura').scrollIntoView()});
  $('#nav').innerHTML='<div class="eyebrow">Índice</div>'+chapters.map((x,j)=>`<a class="${j===active?'active':''} ${seen.has(j)?'seen':''}" href="#capitulo-${j+1}"><i>${seen.has(j)&&j!==active?'✓':j+1}</i>${x.t}</a>`).join('')+'<p class="archive"><button class="btn ghost small" id="archive">Archivo de Satoshi</button></p><p class="archive reflink"><a href="#referencias">Las 8 referencias del paper</a></p>';
  $('#archive').onclick=()=>{location.hash='archivo'};
  const act=$('#nav a.active');if(act&&matchMedia('(max-width:880px)').matches){const nv=$('#nav');nv.scrollLeft=act.offsetLeft-nv.clientWidth/2+act.clientWidth/2}
  $('#startBtn').textContent=n&&n<12?'Seguir leyendo →':n===12?'Volver al capítulo 1 →':'Empezar por el capítulo 1 →';
  if(n&&n<12){const nx=chapters.findIndex((_,j)=>!seen.has(j));$('#startBtn').href='#capitulo-'+(nx+1)}
}

function srcCard(s,showChapters){
  const kind=s.kind==='mail'?'Correo':'Foro';
  return `<article class="src-card">
    <div class="src-meta"><span class="pill">${kind} · ${s.where}</span><span>${s.date}</span>${s.with?`<span>con ${s.with}</span>`:''}</div>
    <h4>${s.title}</h4>
    <p><b>Qué se discute.</b> ${s.about}</p>
    <p><b>Por qué importa acá.</b> ${s.why}</p>
    ${s.quote?`<blockquote lang="en">“${esc(s.quote)}”<span lang="es">${s.es}</span></blockquote>`:''}
    <div class="src-links"><a href="${s.url}" target="_blank" rel="noopener">Leer el ${s.kind==='mail'?'correo':'mensaje'} completo ↗</a>${s.orig?`<a href="${s.orig}" target="_blank" rel="noopener">Archivo original ↗</a>`:''}</div>
    ${showChapters?`<div class="chips">${s.ch.map(n=>`<a class="chip" href="#capitulo-${n}">Cap. ${n} · ${chapters[n-1].t}</a>`).join('')}</div>`:''}
  </article>`;
}

const satoSvg=vb=>`<svg class="sato-svg" viewBox="${vb}" aria-hidden="true" focusable="false">${SATO.art}</svg>`;
const satoAv=()=>`<span class="sato-av" aria-hidden="true">${satoSvg('300 110 560 560')}</span>`;
// Sato habla: el globo es una sola forma con Sato. Su contorno arranca en la nariz (806,184.6),
// sube, rodea el texto, baja y apoya sobre la raya negra del lomo (y=427.3). El borde de abajo
// es la silueta de Sato: lomo, y la hendidura entre cabeza y cuerpo (691.7,427.2) queda como piquito.
const satoTalk=(title,html,alt)=>`<figure class="sato-talk${alt?' alt':''}" role="note" aria-label="Sato dice"><div class="sato-stage"><svg class="sato-draw" aria-hidden="true" focusable="false"></svg><div class="sato-text"><b>${title}</b>${html}</div></div></figure>`;
const satoRO=typeof ResizeObserver!=='undefined'?new ResizeObserver(es=>es.forEach(e=>drawSato(e.target))):null;
function drawSato(st){
  const fig=st.closest('.sato-talk'),W=parseFloat(getComputedStyle(fig).getPropertyValue('--w'))||240,k=W/1273,Wc=st.clientWidth,H=st.clientHeight,oy=H-813*k;
  const P=(x,y)=>`${((x-324)*k).toFixed(1)} ${(oy+(y-133)*k).toFixed(1)}`,X=x=>(x-324)*k,Y=y=>oy+(y-133)*k,r=22,t=1.5,R=Wc-1.5,bot=Y(427.3);
  const d=`M ${P(806,184.6)} L ${X(806).toFixed(1)} ${t+r} Q ${X(806).toFixed(1)} ${t} ${(X(806)+r).toFixed(1)} ${t} L ${R-r} ${t} Q ${R} ${t} ${R} ${t+r} L ${R} ${(bot-r).toFixed(1)} Q ${R} ${bot.toFixed(1)} ${R-r} ${bot.toFixed(1)} L ${P(691.7,427.2)} C ${P(763.5,366.9)} ${P(805.2,278.2)} ${P(806,184.6)} Z`;
  const svg=st.querySelector('.sato-draw');svg.setAttribute('viewBox',`0 0 ${Wc} ${H}`);
  svg.innerHTML=`<path class="sato-globo" d="${d}"/><g class="sato-svg" transform="translate(0 ${oy.toFixed(1)}) scale(${k}) translate(-324 -133)">${SATO.art}</g>`;
}
function initSato(root){(root||document).querySelectorAll('.sato-stage').forEach(st=>{drawSato(st);if(satoRO)satoRO.observe(st)})}
const satoPrompt=(i,q)=>`Estoy leyendo el capítulo ${i+1} ("${chapters[i].t}") del white paper de Bitcoin en el Whitepaper Vivo de Bitcoin.ar. ${q}`;
function satoAsk(i){
  if(!SATO.gpt)return '';
  const qs=SATO.chapters[i].preguntas;
  return `<section class="card sato-ask"><div class="label">${satoAv()}Profundizá con Sato</div><p>¿Te quedó una duda? Sato, el honey badger de Bitcoin.ar, responde en ChatGPT. Elegí una pregunta o escribí la tuya.</p><div class="sato-qs">${qs.map((q,k)=>`<a class="sato-q" target="_blank" rel="noopener" data-k="${k}" href="${SATO.gpt}?q=${encodeURIComponent(satoPrompt(i,q))}">${q}<span aria-hidden="true">↗</span></a>`).join('')}<a class="sato-q free" target="_blank" rel="noopener" href="${SATO.gpt}">Hacerle mi propia pregunta<span aria-hidden="true">↗</span></a></div><p class="muted" id="satoNote">Al elegir una pregunta también la copiamos: si no aparece escrita en el chat, pegala. Sato es una IA y puede equivocarse; ante la duda, volvé al texto original.</p></section>`;
}
(function(){const h=$('#satoHello');if(h)h.innerHTML=satoTalk('¡Hola! Soy Sato 👋',`El honey badger de Bitcoin.ar (no confundir con Satoshi). Te acompaño en los 12 capítulos con datos y consejos${SATO.gpt?`, y si te quedan dudas, <a href="${SATO.gpt}" target="_blank" rel="noopener">preguntame en ChatGPT ↗</a>`:''}.`);initSato(h);const f=$('#satoFoot');if(f&&SATO.gpt){f.href=SATO.gpt;f.hidden=false}})();
// El video animado del capítulo: narrado, con el texto en pantalla y también escrito abajo.
// El crédito de la voz va dentro del título: lo exige el plan gratuito de ElevenLabs (11.ai).
function videoCard(i){
  const v=videos[i];if(!v)return '';
  const f=`videos/capitulo-${String(i+1).padStart(2,'0')}`;
  return `<section class="ch-video"><h3>Capítulo ${i+1}: ${chapters[i].t} <em>Voz gracias a 11.ai</em></h3><video controls playsinline preload="none" width="1920" height="1080" poster="${f}.jpg" src="${f}.mp4?v=1.8" aria-label="Video narrado del capítulo ${i+1}: ${chapters[i].t}"></video><div class="ch-video-foot"><span>El capítulo en ${v.seg} segundos, con voz</span><a href="${f}.mp4?v=1.8" download="Capítulo ${i+1} - ${chapters[i].t} - Voz gracias a 11.ai.mp4">Descargar para compartir</a></div><details><summary>Leer lo que dice el video</summary><p>${v.texto.join(' ')}</p></details></section>`;
}
function render(i){
  epoch++;active=i;seen.add(i);saveSeen();drawProgress();
  const c=chapters[i];
  const words=Object.entries(glossary).filter(([,v])=>v[1].includes(i+1));
  const toggles=Object.entries(layerNames).map(([k,v])=>`<label class="toggle"><input type="checkbox" id="layer-${k}" data-layer="${k}" ${layers[k]?'checked':''}><span>${v}</span></label>`).join('');
  const srcs=sources.filter(s=>s.ch.includes(i+1)).sort((a,b)=>a.sort-b.sort);let main=srcs.filter(s=>s.ch[0]===i+1),more=srcs.filter(s=>s.ch[0]!==i+1);if(!main.length){main=srcs;more=[]}if(main.length>4){const k=[...main].sort((a,b)=>(b.key||0)-(a.key||0)).slice(0,4);more=[...main.filter(s=>!k.includes(s)),...more].sort((a,b)=>a.sort-b.sort);main=k.sort((a,b)=>a.sort-b.sort)}
  $('#article').innerHTML=`
  <div class="ch-head">
    <div class="eyebrow">Capítulo ${i+1} de 12</div>
    <h2>${c.t}</h2>
    <p class="idea">${c.idea}</p>
    <div class="chips"><a class="chip" target="_blank" rel="noopener" href="${pdf}#page=${c.p}">Página ${c.p} del original ↗</a>${refs.filter(r=>r.ch.includes(i+1)).length?`<a class="chip" href="#referencias">El paper cita ${refs.filter(r=>r.ch.includes(i+1)).map(r=>'['+r.n+']').join('')}</a>`:''}${srcs.length?`<a class="chip" href="#fuentes">${srcs.length} fuente${srcs.length===1?'':'s'} de Satoshi</a>`:''}${words.length?`<span class="chip">${words.length} palabra${words.length===1?'':'s'} nueva${words.length===1?'':'s'}</span>`:''}</div>
  </div>
  ${satoTalk('Sato dice',SATO.chapters[i].dice,i%2===1)}
  ${videoCard(i)}
  <div class="layers"><span>Mostrar:</span>${toggles}</div>
  ${layers.explain?`
  <section class="card explain"><div class="label">${icon.explain}El problema</div><div class="prose">${c.problema}</div></section>
  <section class="card howto"><div class="label">${icon.steps}Cómo funciona, paso a paso</div><ol class="steplist">${c.pasos.map(x=>`<li><span>${x}</span></li>`).join('')}</ol></section>
  <section class="card story"><div class="label">${icon.story}Un caso de punta a punta</div><div class="prose">${c.ejemplo}</div></section>`:''}
  ${layers.lab?`<section class="card lab"><div class="label">${icon.lab}Probalo vos</div><div id="lab" style="display:grid;gap:12px"></div></section>`:''}
  ${layers.explain?`
  <section class="card why"><div class="label">${icon.why}¿Por qué funciona?</div><div class="prose">${c.porque}</div><p class="muted">Explicación editorial, no es una cita de Satoshi.</p></section>
  <section class="card warnc"><div class="label">${satoAv()}Sato te avisa: ojo con esto</div><ul class="oj">${c.ojo.map(x=>`<li>${x}</li>`).join('')}</ul></section>`:''}
  ${layers.history&&srcs.length?`<section class="card hist" id="fuentes"><div class="label">${icon.hist}Lo que discutió Satoshi</div><p class="muted">Elegimos los mensajes en los que Satoshi trata este tema de verdad. Cada uno está leído, enlazado directo y resumido. Las citas son textuales del original en inglés; la traducción es nuestra.</p>${main.map(s=>srcCard(s,false)).join('')}${more.length?`<details class="more"><summary>Otros ${more.length} mensajes que también tocan este tema</summary><div style="display:grid;gap:12px;margin-top:12px">${more.map(s=>srcCard(s,true)).join('')}</div></details>`:''}<p><a href="#archivo">Ver el archivo completo, con buscador ↗</a></p></section>`:''}
  ${layers.words&&words.length?`<section class="card words"><div class="label">${icon.words}Palabras nuevas</div><dl>${words.map(([k,v])=>`<div><dt>${k}</dt><dd>${v[0]}</dd></div>`).join('')}</dl></section>`:''}
  ${layers.today?`<section class="card today"><div class="label">${icon.today}De 2008 a hoy</div><p>${c.hoy}</p></section>`:''}
  ${satoAsk(i)}
  <section class="card quiz"><div class="label">${icon.quiz}Pensalo un minuto</div><p><b>${c.q[0]}</b></p><details><summary>Ver una respuesta posible</summary><p style="margin-top:8px">${c.q[1]}</p></details></section>
  ${layers.paper?`<section class="card original"><div class="label">${icon.original}Documento original</div><p>¿Querés leerlo con las palabras de Satoshi? <a target="_blank" rel="noopener" href="${pdf}#page=${c.p}">Abrí la página ${c.p} del PDF original ↗</a></p></section>`:''}
  <nav class="pager">${i?`<a href="#capitulo-${i}"><span class="eyebrow">← Anterior</span><b>${chapters[i-1].t}</b></a>`:''}${i<11?`<a class="next" href="#capitulo-${i+2}"><span class="eyebrow">Siguiente →</span><b>${chapters[i+1].t}</b></a>`:`<a class="next" href="#archivo"><span class="eyebrow">¡Terminaste! →</span><b>Explorar el archivo de Satoshi</b></a>`}</nav>${i===11?puzzle():''}`;
  document.querySelectorAll('[data-layer]').forEach(x=>x.onchange=()=>{layers[x.dataset.layer]=x.checked;render(i)});
  const f=$('.chips a[href="#fuentes"]');if(f)f.onclick=e=>{e.preventDefault();$('#fuentes').scrollIntoView({behavior:'smooth'})};
  document.querySelectorAll('.sato-q[data-k]').forEach(a=>a.onclick=()=>{const t=satoPrompt(i,SATO.chapters[i].preguntas[+a.dataset.k]);try{navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{const n=$('#satoNote');if(n)n.textContent='Listo: copiamos la pregunta. Si no aparece escrita en el chat de Sato, pegala y enviala.'}).catch(()=>{})}catch(e){}});
  initSato($('#article'));
  if(layers.lab)(labs[i]||(()=>{}))($('#lab'),epoch);
}

async function sha(s){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('')}
const short=h=>h.slice(0,8)+'…'+h.slice(-4);
const noCrypto='Tu navegador no permite calcular SHA-256 acá (hace falta HTTPS).';

const labs={
/* 1 · Introducción */
0(e){e.innerHTML=`<h3>Tres formas de pagar, comparadas</h3><p class="muted">Tocá cada fila para ver por qué importa.</p><div class="cmp" role="table">
<div class="cmp-row head" role="row"><span></span><span>Efectivo</span><span>Tarjeta / banco</span><span>Bitcoin</span></div>
${[['¿Sirve a distancia, por internet?','No','Sí','Sí','El efectivo es directo pero solo en persona. Ese es el hueco que el paper quiere llenar.'],
['¿Hay un tercero que registra y puede revertir?','No','Sí','No','Si alguien puede revertir, alguien tiene que mediar, y eso cuesta.'],
['¿Cuándo es definitivo?','Al entregarlo','Puede revertirse semanas después','Cada vez más difícil de revertir con cada bloque','Bitcoin no es instantáneo: la irreversibilidad crece con las confirmaciones (cap. 11).'],
['¿Quien vende necesita tus datos?','No','Suele pedirlos para cubrirse del fraude','No','Menos riesgo de reversión, menos necesidad de pedir datos.'],
['¿En qué tenés que confiar?','En que el billete no sea falso','En el banco y el procesador','En las matemáticas y en que la mayoría del cómputo sea honesta','La confianza no desaparece: cambia de lugar y se vuelve verificable.']].map(r=>`<button class="cmp-row" role="row" aria-expanded="false"><span>${r[0]}</span><span>${r[1]}</span><span>${r[2]}</span><span>${r[3]}</span><em>${r[4]}</em></button>`).join('')}</div>`;
e.querySelectorAll('button.cmp-row').forEach(b=>b.onclick=()=>{b.classList.toggle('open');b.setAttribute('aria-expanded',b.classList.contains('open'))})},

/* 2 · Transacciones: doble gasto en la red */
1(e){const nodes=['Nodo 1','Nodo 2','Nodo 3','Nodo 4','Nodo 5','Nodo 6'];let st={step:0,winner:null,conf:0};
function draw(){let narr='',nodesHtml='',chain='',btns='';
 const tx={A:'<span class="tx a">A · 50.000 → Bruno</span>',B:'<span class="tx b">B · 50.000 → Carla</span>'};
 if(st.step===0){narr='<b>Paso 1.</b> María tiene una única salida de 50.000 sats. Firma dos transacciones que la gastan entera: <b>A</b> para Bruno y <b>B</b> para Carla. Las dos firmas son válidas. Todavía nadie las vio.';btns='<button id="go">Difundir las dos a la red</button>';nodesHtml=nodes.map(n=>`<div class="node"><b>${n}</b><small>mempool vacía</small></div>`).join('')}
 if(st.step===1){narr='<b>Paso 2.</b> María manda A a unos nodos y B a otros. Cada nodo guarda <b>la primera que le llega</b> y rechaza la que choca con ella. La red está dividida y nadie puede saber todavía cuál "gana". <b>Elegí qué nodo encuentra el próximo bloque</b> tocándolo.';nodesHtml=nodes.map((n,k)=>`<button class="node pick" data-k="${k}"><b>${n}</b>${k<3?tx.A:tx.B}<small>rechazó ${k<3?'B':'A'} por conflicto</small></button>`).join('')}
 if(st.step>=2){const w=st.winner,l=w==='A'?'B':'A',who=w==='A'?'Bruno':'Carla',loser=w==='A'?'Carla':'Bruno';
  narr=`<b>Paso 3.</b> El nodo minero incluyó <b>${w}</b> en un bloque y lo difundió. Todos los nodos lo validaron y lo aceptaron. Ahora <b>${l}</b> intenta gastar una salida que en la cadena ya figura como gastada: es inválida para todos y desaparece de las mempools. ${who} tiene ${st.conf} ${st.conf===1?'confirmación':'confirmaciones'}; ${loser} no recibió nada.`;
  nodesHtml=nodes.map(n=>`<div class="node ok"><b>${n}</b><small>cadena con ${w} ✓</small><span class="tx dead">${l} · inválida</span></div>`).join('');
  chain='<div class="chainrow"><span class="b old">bloque anterior<br><small>salida de María: 50.000</small></span>'+Array.from({length:st.conf},(_,k)=>`<span class="b ${k===0?'hit':''}">${k===0?'bloque con '+w:'+'+(k)}</span>`).join('')+'</div>';
  const risk=attackerSuccess(0.1,st.conf),risk3=attackerSuccess(0.3,st.conf);
  narr+=`<br><br>¿Puede María dar vuelta esto? Tendría que minar en secreto una cadena alternativa con <b>${l}</b> que supere a la honesta. Según el cálculo del capítulo 11, con <b>${st.conf}</b> ${st.conf===1?'confirmación':'confirmaciones'}: si María controla el 10% del minado, su chance es <b>${pct(risk)}</b>; si controla el 30%, <b>${pct(risk3)}</b>.`;
  btns=st.conf<10?'<button id="more">Minar otro bloque encima</button>':'';}
 e.innerHTML=`<h3>Doble gasto: qué pasa en la red</h3><p class="narr">${narr}</p><div class="nodes">${nodesHtml}</div>${chain}<div class="row">${btns}<button class="secondary" id="reset">Reiniciar</button></div>`;
 if($('#go'))$('#go').onclick=()=>{st.step=1;draw()};
 e.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{st.step=2;st.winner=+b.dataset.k<3?'A':'B';st.conf=1;draw()});
 if($('#more'))$('#more').onclick=()=>{st.conf++;draw()};
 $('#reset').onclick=()=>{st={step:0,winner:null,conf:0};draw()};}
draw()},

/* 3 · Sellado de tiempo: cadena de hashes */
2(e,ep){const data=['Ana paga 5 a Beto','Beto paga 2 a Carla','Carla paga 1 a Dani','Dani paga 3 a Eva'];let stored=[];
e.innerHTML=`<h3>Tocá el pasado y mirá qué se rompe</h3><p class="muted">Cada bloque guarda el hash del anterior. Su propio hash se calcula con ese dato más su contenido. Cambiá una letra del bloque 1.</p><div class="hchain" id="hc"></div><div class="row"><button id="forge">Hacer trampa: recalcular toda la cadena</button><button class="secondary" id="reset">Reiniciar</button></div><p id="result" class="muted"></p>`;
const hc=$('#hc');hc.innerHTML=data.map((d,k)=>`<div class="hb" id="hb${k}"><small>Bloque ${k+1}</small><label class="sr">Contenido del bloque ${k+1}</label><input type="text" value="${d}" data-k="${k}"><div class="kv"><span>anterior</span><code id="pv${k}"></code></div><div class="kv"><span>hash</span><code id="hh${k}"></code></div></div>`).join('');
async function compute(forge){try{let prev='0'.repeat(64),hs=[];for(let k=0;k<4;k++){const sp=forge||!stored.length?prev:stored[k];const h=await sha(sp+'|'+e.querySelector(`input[data-k="${k}"]`).value);if(ep!==epoch)return;hs.push({sp,h,ok:sp===prev});prev=h}
 if(!stored.length||forge)stored=hs.map(x=>x.sp);let broken=0;
 hs.forEach((x,k)=>{$('#pv'+k).textContent=short(x.sp);$('#hh'+k).textContent=short(x.h);$('#hb'+k).classList.toggle('bad',!x.ok);if(!x.ok)broken++});
 $('#result').innerHTML=forge?'<b>Listo: la cadena volvió a cerrar, y te llevó milisegundos.</b> Un falsificador podría hacer lo mismo. Por eso falta una pieza: que rehacer cada bloque cueste trabajo real (capítulo 4).':broken?`<b>${broken} bloque${broken>1?'s':''} ya no coincide${broken>1?'n':''}</b> con el hash guardado. Cambiar el pasado delata el cambio en todo lo que vino después.`:'La cadena está íntegra: cada bloque apunta al hash real del anterior.'}catch{$('#result').textContent=noCrypto}}
e.querySelectorAll('.hb input').forEach(x=>x.oninput=()=>compute(false));$('#forge').onclick=()=>compute(true);$('#reset').onclick=()=>labs[2](e,ep);compute(false)},

/* 4 · Prueba de trabajo */
3(e,ep){e.innerHTML='<h3>Encontrá una prueba de trabajo</h3><p class="muted">La computadora prueba números (nonce) hasta que el hash empiece con la cantidad de ceros pedida. Cada cero extra multiplica por 16 el trabajo promedio.</p><label for="msg">Contenido del bloque</label><input type="text" id="msg" value="Bitcoin"><pre id="hash"></pre><div class="row"><label for="diff">Ceros iniciales</label><select id="diff"><option>1</option><option selected>2</option><option>3</option><option>4</option></select><button id="mine">Minar</button><button id="stop" class="secondary">Detener</button></div><p id="exp" class="muted"></p><p id="result"></p><p class="muted">SHA-256 real, calculado en tu navegador. Es un modelo didáctico: un encabezado real tiene otro formato y se compara con un objetivo numérico.</p>';
let token=0;const exp=()=>{$('#exp').textContent='Intentos esperados en promedio: '+fmt(16**+$('#diff').value)+'. Verificar el resultado: 1 solo hash.'};$('#diff').onchange=exp;exp();
async function refresh(){let t=++token;try{let h=await sha($('#msg').value);if(t===token&&ep===epoch)$('#hash').textContent=h}catch{$('#hash').textContent=noCrypto}}$('#msg').oninput=refresh;refresh();
$('#stop').onclick=()=>{token++;$('#result').textContent='Detenido.'};
$('#mine').onclick=async()=>{let t=++token,m=$('#msg').value,d=+$('#diff').value,t0=performance.now();try{for(let n=0;n<3000000;n++){if(t!==token||ep!==epoch)return;let h=await sha(m+'|'+n);if(t!==token||ep!==epoch)return;if(n%200===0||h.startsWith('0'.repeat(d))){$('#hash').textContent=h;$('#result').textContent='Nonce: '+fmt(n)+' · Intentos: '+fmt(n+1)}if(h.startsWith('0'.repeat(d))){$('#result').textContent+=` · ¡Encontrado en ${((performance.now()-t0)/1000).toLocaleString('es-AR',{maximumFractionDigits:2})} s! Ahora cualquiera lo verifica con un hash: "${m}|${n}".`;return}}}catch{if(ep===epoch)$('#result').textContent=noCrypto}}},

/* 5 · Red: bifurcación */
4(e){let st=0,side=null;
function draw(){let narr,net,btns='';
 const P='<span class="b p">900.000 P</span>',T='<span class="b t">900.000 T</span>';
 if(st===0){narr='Dos mineros, uno en Paraguay (<b>P</b>) y otro en Texas (<b>T</b>), encuentran el bloque 900.000 casi al mismo tiempo. Los nodos cercanos a cada uno reciben primero ese bloque.';net=[0,1,2,3,4,5].map(k=>`<div class="node"><b>Nodo ${k+1}</b><div class="chainrow mini"><span class="b old">899.999</span>${k<3?P:T}</div><small>trabaja sobre ${k<3?'P':'T'} · guarda ${k<3?'T':'P'} por las dudas</small></div>`).join('');btns='<button data-s="P">El próximo bloque sale encima de P</button><button data-s="T">El próximo bloque sale encima de T</button>'}
 else{const w=side,l=side==='P'?'T':'P';narr=`El bloque 900.001 aparece encima de <b>${w}</b>. Esa rama tiene ahora más trabajo acumulado, así que <b>todos los nodos se cambian a ella</b>, incluso los que estaban trabajando sobre ${l}. El bloque ${l} queda huérfano: su minero no cobra, y las transacciones que estaban solo en ${l} vuelven a la mempool para entrar en un bloque próximo. Nadie votó ni coordinó: cada nodo aplicó la misma regla.`;net=[0,1,2,3,4,5].map(k=>`<div class="node ok"><b>Nodo ${k+1}</b><div class="chainrow mini"><span class="b old">899.999</span><span class="b ${w.toLowerCase()}">900.000 ${w}</span><span class="b hit">900.001</span></div><small>${(k<3)===(w==='P')?'siguió igual':'se cambió de rama'}</small></div>`).join('')}
 e.innerHTML=`<h3>Dos bloques al mismo tiempo</h3><p class="narr">${narr}</p><div class="nodes">${net}</div><div class="row">${btns}<button class="secondary" id="reset">Reiniciar</button></div>`;
 e.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{side=b.dataset.s;st=1;draw()});$('#reset').onclick=()=>{st=0;draw()}}
draw()},

/* 6 · Incentivo */
5(e){e.innerHTML='<h3>¿Cuánto cobra un minero por bloque?</h3><p class="muted">El subsidio arranca en 50 BTC y se parte a la mitad cada 210.000 bloques (unos 4 años). Mové la barra.</p><input id="era" type="range" min="0" max="33" value="4" aria-label="Época"><p id="result" class="num"></p><div class="bar" id="bar" aria-hidden="true"></div><p id="tot" class="muted num"></p>';
function update(){let n=+$('#era').value,sub=Math.floor(5000000000/2**n),tot=0;for(let k=0;k<=n;k++)tot+=210000*Math.floor(5000000000/2**k);const max=2099999997690000;
$('#result').textContent=`Época ${n} · desde el bloque ${fmt(n*210000)} (≈ año ${2009+4*n}) · ${sub>=1e8?fmt(sub/1e8)+' BTC':fmt(sub)+' sats'} por bloque, sin contar comisiones`;
$('#bar').innerHTML=`<div style="width:${tot/max*100}%;background:var(--orange)"></div>`;
$('#tot').textContent=`Al terminar esta época se habrán emitido ${(tot/1e8).toLocaleString('es-AR',{maximumFractionDigits:2})} BTC: el ${(tot/max*100).toLocaleString('es-AR',{maximumFractionDigits:3})}% del total final (20.999.999,9769 BTC).`+(sub===0?' El subsidio ya es cero: los mineros cobran solo comisiones.':'')}
$('#era').oninput=update;update()},

/* 7 · Merkle */
6(e,ep){const init=['Ana → Beto 5','Beto → Carla 2','Carla → Dani 1','Dani → Eva 3'];let root0=null;
e.innerHTML=`<h3>Armá un árbol de Merkle</h3><p class="muted">Cuatro transacciones, combinadas de a pares hasta quedar en una sola raíz. Cambiá cualquier letra y mirá qué hashes cambian.</p><div class="tx4">${init.map((t,k)=>`<input type="text" value="${t}" data-k="${k}" aria-label="Transacción ${'ABCD'[k]}">`).join('')}</div><div id="tree" class="tree"></div><p id="result"></p>`;
let last=null;
async function update(){try{const L=[...e.querySelectorAll('.tx4 input')].map(x=>x.value);const h1=await Promise.all(L.map(sha));const h2=[await sha(h1[0]+h1[1]),await sha(h1[2]+h1[3])];const r=await sha(h2[0]+h2[1]);if(ep!==epoch)return;
 const cur=[[r],h2,h1];if(!root0)root0=r;const prev=last||cur;
 $('#tree').innerHTML=cur.map((lvl,d)=>`<div class="lvl">${lvl.map((h,k)=>`<code class="${h!==prev[d][k]?'chg':''} ${d===0?'root':''}">${['Raíz','h(AB)','h(CD)','h(A)','h(B)','h(C)','h(D)'][d===0?0:d===1?1+k:3+k]}<br>${short(h)}</code>`).join('')}</div>`).join('');
 if(!last)last=cur;$('#result').innerHTML=r===root0?'La raíz es la original. Solo ella va en el encabezado del bloque.':'<b>La raíz cambió.</b> Cambiaron la hoja tocada y todo su camino hasta arriba; la otra mitad del árbol quedó igual.'}catch{$('#result').textContent=noCrypto}}
e.querySelectorAll('.tx4 input').forEach(x=>x.oninput=update);update()},

/* 8 · SPV */
7(e,ep){const tx=['Ana → Beto','Beto → Carla','Carla → Dani','Dani → Eva','Eva → Fede','Fede → Gabi','Gabi → Hugo','Hugo → Ana'];let sel=2,levels=null;
e.innerHTML=`<h3>Probá que tu pago está en el bloque</h3><p class="muted">El bloque tiene 8 transacciones. Elegí la tuya: tu billetera solo necesita los hashes marcados en azul (uno por nivel) para recalcular la raíz.</p><div class="row" id="pick">${tx.map((t,k)=>`<button class="secondary sm" data-k="${k}">${t}</button>`).join('')}</div><div id="tree" class="tree"></div><p id="result"></p>`;
async function build(){const h0=await Promise.all(tx.map(sha));const L=[h0];while(L[L.length-1].length>1){const a=L[L.length-1],n=[];for(let k=0;k<a.length;k+=2)n.push(await sha(a[k]+a[k+1]));L.push(n)}return L}
async function draw(){try{if(!levels)levels=await build();if(ep!==epoch)return;const path=[],sib=[];let k=sel;for(let d=0;d<levels.length;d++){path.push([d,k]);if(d<levels.length-1)sib.push([d,k^1]);k>>=1}
 const isP=(d,k)=>path.some(x=>x[0]===d&&x[1]===k),isS=(d,k)=>sib.some(x=>x[0]===d&&x[1]===k);
 $('#tree').innerHTML=[...levels].reverse().map((lvl,ri)=>{const d=levels.length-1-ri;return `<div class="lvl">${lvl.map((h,k)=>`<code class="${isP(d,k)?'path':isS(d,k)?'sib':'dim'} ${d===levels.length-1?'root':''}">${d===0?tx[k]:d===levels.length-1?'Raíz':'nivel '+d}<br>${short(h)}</code>`).join('')}</div>`}).join('');
 e.querySelectorAll('#pick button').forEach(b=>b.classList.toggle('on',+b.dataset.k===sel));
 $('#result').innerHTML=`Para probar "<b>${tx[sel]}</b>" alcanza con <b>${sib.length} hashes</b> (en azul) más los encabezados. Tu billetera los combina con el hash de tu transacción (en naranja) y llega a la raíz. Con 1.024 transacciones serían 10; con un millón, 20.`}catch{$('#result').textContent=noCrypto}}
e.querySelectorAll('#pick button').forEach(b=>b.onclick=()=>{sel=+b.dataset.k;draw()});draw()},

/* 9 · Combinar y dividir */
8(e){const coins=[30000,50000,15000,8000];let on=[true,true,false,false];
e.innerHTML=`<h3>Armá una transacción</h3><p class="muted">Tu billetera tiene cuatro salidas sin gastar. Elegí cuáles usar como entradas, cuánto pagar y si incluís una salida de vuelto.</p><div class="row" id="coins">${coins.map((c,k)=>`<label class="coin"><input type="checkbox" data-k="${k}" ${on[k]?'checked':''}> ${fmt(c)} sats</label>`).join('')}</div><label for="pay">Pago al comercio: <b id="p" class="num"></b> sats</label><input id="pay" type="range" min="5000" max="100000" step="1000" value="70000"><label for="fee">Comisión que querés dejar: <b id="f" class="num"></b> sats</label><input id="fee" type="range" min="100" max="4000" step="100" value="500"><label class="coin"><input type="checkbox" id="chg" checked> Incluir salida de vuelto</label><div class="bar" id="bar"></div><div class="legend"><span><i style="background:var(--blue)"></i>Pago</span><span><i style="background:var(--orange)"></i>Vuelto</span><span><i style="background:var(--ink)"></i>Comisión</span></div><p id="result" class="num"></p>`;
function update(){on=[...e.querySelectorAll('#coins input')].map(x=>x.checked);const inp=coins.reduce((s,c,k)=>s+(on[k]?c:0),0),p=+$('#pay').value,f0=+$('#fee').value,ch=$('#chg').checked;$('#p').textContent=fmt(p);$('#f').textContent=fmt(f0);
 if(inp<p+f0){$('#bar').innerHTML='';$('#result').innerHTML=`<b>No alcanza.</b> Las entradas suman ${fmt(inp)} sats y necesitás ${fmt(p+f0)}. Sumá otra salida: cada salida se gasta entera.`;return}
 const change=ch?inp-p-f0:0,fee=inp-p-change;const W=v=>v/inp*100;
 $('#bar').innerHTML=`<div style="width:${W(p)}%;background:var(--blue)"></div><div style="width:${W(change)}%;background:var(--orange)"></div><div style="width:${W(fee)}%;background:var(--ink)"></div>`;
 $('#result').innerHTML=`Entradas: ${fmt(inp)} → Pago: ${fmt(p)} · Vuelto: ${fmt(change)} · <b>Comisión: ${fmt(fee)} sats</b>`+(!ch&&fee>f0*3?`<br><b>¡Cuidado!</b> Sin salida de vuelto, todo lo que sobra se va como comisión: le estarías regalando ${fmt(fee-f0)} sats de más al minero.`:'')+(on.filter(Boolean).length>1?'<br><span class="muted">Al juntar varias entradas, un observador puede deducir que son del mismo dueño (cap. 10).</span>':'')}
e.querySelectorAll('input').forEach(x=>x.oninput=x.onchange=update);update()},

/* 10 · Privacidad */
9(e){const S={reuse:{tx:[['Exchange (con DNI)',['EX'],['S1'],'Compra 100.000'],['Cliente 1',['C1'],['S1'],'Cobro 20.000'],['Cliente 2',['C2'],['S1'],'Cobro 35.000'],['Pago en tienda',['S1','S1'],['TI','S1'],'Paga 110.000, vuelto a S1']],note:'Sofía usa siempre la misma dirección, S1.'},
 fresh:{tx:[['Exchange (con DNI)',['EX'],['S1'],'Compra 100.000'],['Cliente 1',['C1'],['S2'],'Cobro 20.000'],['Cliente 2',['C2'],['S3'],'Cobro 35.000'],['Pago en tienda',['S1','S2'],['TI','S4'],'Paga 110.000, vuelto a S4']],note:'Sofía usa una dirección nueva para cada cobro (S1, S2, S3) y otra para el vuelto (S4).'}};
let mode='reuse',revealed=false;
function linked(sc){const set=new Set(['S1']);let grow=true;while(grow){grow=false;for(const t of sc.tx){if(t[1].some(a=>set.has(a)))for(const a of t[1])if(!set.has(a)){set.add(a);grow=true}}}return set}
function draw(){const sc=S[mode],L=revealed?linked(sc):new Set(),chg=revealed&&mode==='fresh';
 const chip=a=>`<span class="addr ${L.has(a)?'lk':''} ${chg&&a==='S4'?'maybe':''}">${a}</span>`;
 const cobros=sc.tx.slice(1,3).filter(t=>t[2].some(a=>L.has(a))).length;
 e.innerHTML=`<h3>¿Qué puede deducir alguien que mira la cadena?</h3><div class="row"><button class="secondary sm ${mode==='reuse'?'on':''}" data-m="reuse">Reutilizando dirección</button><button class="secondary sm ${mode==='fresh'?'on':''}" data-m="fresh">Dirección nueva por pago</button></div><p class="muted">${sc.note} Nombres reales no hay: solo direcciones.</p>
 <div class="ptx">${sc.tx.map(t=>`<div class="prow"><b>${t[0]}</b><span>${t[1].map(chip).join(' + ')} → ${t[2].map(chip).join(' + ')}</span><small>${t[3]}</small></div>`).join('')}</div>
 <div class="row"><button id="rev">${revealed?'Ocultar':'El exchange revela que S1 es de Sofía'}</button></div>
 <p id="result">${revealed?`El observador puede atribuirle a Sofía <b>${cobros} de 2 cobros</b> de clientes${mode==='reuse'?' y todos sus pagos. Una sola pista alcanzó para ver todo.':'. S2 quedó vinculada porque se gastó junto con S1 en la misma transacción (el paper ya advertía esto). S3 sigue sin vincular. S4 es un "posible vuelto" que el análisis de cadena intentaría adivinar.'}`:''}</p>`;
 e.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;draw()});$('#rev').onclick=()=>{revealed=!revealed;draw()}}
draw()},

/* 11 · Cálculos */
10(e){e.innerHTML=`<h3>La calculadora de Satoshi</h3><p class="muted">Este es el código en C de la sección 11 del paper, traducido línea por línea a JavaScript. Elegí qué porcentaje del minado controla el atacante y cuántas confirmaciones esperás.</p>
<label for="q">Poder de minado del atacante (q): <b id="qv" class="num"></b></label><input id="q" type="range" min="1" max="50" value="10"><label for="z">Confirmaciones que esperás (z): <b id="zv" class="num"></b></label><input id="z" type="range" min="0" max="30" value="6">
<p class="big num" id="result"></p><div class="ztable" id="zt"></div><p id="need" class="muted"></p>
<details><summary>Ver el código</summary><pre>function attackerSuccess(q, z) {
  const p = 1 - q;
  if (q >= p) return 1;
  const lambda = z * (q / p);
  let sum = 1;
  for (let k = 0; k <= z; k++) {
    let poisson = Math.exp(-lambda);
    for (let i = 1; i <= k; i++) poisson *= lambda / i;
    sum -= poisson * (1 - Math.pow(q / p, z - k));
  }
  return sum;
}</pre></details>`;
function update(){const q=+$('#q').value/100,z=+$('#z').value;$('#qv').textContent=Math.round(q*100)+'%';$('#zv').textContent=z;const P=attackerSuccess(q,z);
 $('#result').innerHTML=`Probabilidad de que el atacante revierta el pago: <b>${pct(P)}</b>`+(q>=.5?'<br><span class="muted">Con la mitad o más del poder de minado, el atacante siempre termina alcanzando.</span>':'');
 $('#zt').innerHTML=[0,1,2,3,4,5,6,8,10].map(k=>{const v=attackerSuccess(q,k);return `<div class="${k===z?'on':''}"><small>z=${k}</small><span style="height:${Math.max(2,v*60)}px"></span><b>${pcs(v)}</b></div>`}).join('');
 let need=null;if(q<.5)for(let k=0;k<2000;k++)if(attackerSuccess(q,k)<.001){need=k;break}
 $('#need').textContent=need===null?'No hay cantidad de confirmaciones que baje el riesgo por debajo de 0,1%.':`Para bajar del 0,1% contra este atacante hacen falta ${need} confirmaciones (${need*10>=60?'unas':'unos'} ${need*10>=60?(need*10/60).toLocaleString('es-AR',{maximumFractionDigits:1})+' horas':need*10+' minutos'} en promedio).`}
$('#q').oninput=$('#z').oninput=update;update()},

/* 12 · Conclusión */
11(e){const Q=[['María firma dos pagos con la misma salida. ¿Qué pieza impide que ambos valgan?',['La firma digital','El orden público con prueba de trabajo','El árbol de Merkle'],1,'Las firmas prueban autorización; el orden acordado decide cuál vale (cap. 2 a 4).'],
['Un atacante tiene el 60% del minado. ¿Qué NO puede hacer?',['Revertir sus propios pagos recientes','Gastar monedas de otra persona','Excluir transacciones de sus bloques'],1,'Los nodos rechazan bloques con transacciones sin firma válida, tenga el poder de minado que tenga (cap. 5 y 11).'],
['¿Qué guarda una billetera SPV?',['Todos los bloques','Solo los encabezados','Solo sus propias transacciones'],1,'Encabezados más rutas de Merkle de sus pagos (cap. 8).'],
['¿Qué es la comisión de una transacción?',['Una salida para el minero','Entradas menos salidas','Un porcentaje fijo del pago'],1,'Es lo que sobra; no tiene salida propia (cap. 9).']];
e.innerHTML='<h3>Repaso: ¿cómo encajan las piezas?</h3>'+Q.map((q,k)=>`<div class="mq" data-k="${k}"><p><b>${k+1}. ${q[0]}</b></p><div class="row">${q[1].map((o,j)=>`<button class="secondary sm" data-j="${j}">${o}</button>`).join('')}</div><p class="fb"></p></div>`).join('')+'<p id="result" class="muted"></p>';
let ok=new Set();e.querySelectorAll('.mq').forEach(d=>{const q=Q[+d.dataset.k];d.querySelectorAll('button').forEach(b=>b.onclick=()=>{const good=+b.dataset.j===q[2];d.querySelectorAll('button').forEach(x=>x.classList.remove('on','no'));b.classList.add(good?'on':'no');d.querySelector('.fb').innerHTML=(good?'<b>¡Bien!</b> ':'<b>No exactamente.</b> ')+q[3];if(good)ok.add(d.dataset.k);$('#result').textContent=`${ok.size} de ${Q.length} respondidas bien.`})})}
};

function archive(){
  epoch++;active=-1;drawProgress();
  const kinds=[...new Set(sources.map(s=>s.where))];
  $('#article').innerHTML=`<div class="ch-head"><div class="eyebrow">Para curiosos</div><h2>Archivo de Satoshi, curado</h2><p class="idea">Antes y después de publicar el paper, Satoshi lo defendió y lo explicó en listas de correo y foros. Acá están los mensajes que mejor explican cada capítulo, leídos uno por uno.</p><p class="muted">Cada ficha dice con quién discutía, qué se discute y por qué importa. Las citas son textuales del original en inglés; la traducción es nuestra. Los enlaces van directo al mensaje en el Satoshi Nakamoto Institute y, cuando existe, al archivo original de la lista.</p></div>
  <input class="search" type="text" id="search" placeholder="Buscar: doble gasto, minería, privacidad, Hal Finney..." aria-label="Buscar en el archivo">
  <div class="row" id="filt"><button class="secondary sm on" data-c="0">Todos</button>${chapters.map((c,j)=>`<button class="secondary sm" data-c="${j+1}">${j+1}. ${c.t}</button>`).join('')}</div>
  <div id="results" style="display:grid;gap:14px"></div>`;
  let chf=0;
  function update(){const q=$('#search').value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
    const list=sources.filter(s=>(!chf||s.ch.includes(chf))&&(s.title+' '+s.with+' '+s.about+' '+s.why+' '+s.where+' '+s.date+' '+(s.quote||'')+' '+s.ch.map(n=>chapters[n-1].t).join(' ')).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').includes(q)).sort((a,b)=>a.sort-b.sort);
    $('#results').innerHTML=list.map(s=>srcCard(s,true)).join('')||'<p class="muted">No hay mensajes que coincidan.</p>'}
  $('#search').oninput=update;
  document.querySelectorAll('#filt button').forEach(b=>b.onclick=()=>{chf=+b.dataset.c;document.querySelectorAll('#filt button').forEach(x=>x.classList.toggle('on',x===b));update()});
  update();
}

function puzzle(){return `<aside class="puzzle"><div><b>¿Te gustó el viaje? Armalo con tus manos.</b><span>El white paper de Bitcoin en un rompecabezas de madera de 1000 piezas.</span></div><a class="btn primary small" href="${SHOP}" target="_blank" rel="noopener">Ver el rompecabezas ↗</a><small>En la tienda elegí la opción <b>White Paper</b>.</small></aside>`}

function references(){
  epoch++;active=-1;drawProgress();
  $('#article').innerHTML=`<div class="ch-head"><div class="eyebrow">Para seguir leyendo</div><h2>Las 8 referencias del paper</h2><p class="idea">Satoshi cita ocho trabajos. Ninguno es de Bitcoin, pero cada uno aporta una pieza: el registro público, el sellado de tiempo, la prueba de trabajo, el árbol de Merkle y la matemática de la carrera.</p><p class="muted">El PDF original solo trae enlace para dos de ellas. Buscamos el resto y revisamos cada enlace: que funcione y que sea el trabajo correcto.</p></div>
  ${refs.map(r=>`<section class="card ref" id="ref-${r.n}"><div class="ref-n">[${r.n}]</div><div class="ref-body">
    <div class="src-meta"><span>${r.who}</span><span>${r.year}</span></div>
    <h3>${r.title}</h3><p class="muted">${r.where}</p>
    <p><b>Dónde lo cita el paper.</b> ${r.cite}</p>
    <p><b>De qué trata.</b> ${r.what}</p>
    <p><b>Por qué importa.</b> ${r.why}</p>
    ${r.note?`<p class="muted">${r.note}</p>`:''}
    <div class="src-links">${r.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`).join('')}</div>
    <div class="chips">${r.ch.map(n=>`<a class="chip" href="#capitulo-${n}">Cap. ${n} · ${chapters[n-1].t}</a>`).join('')}</div>
  </div></section>`).join('')}
  ${puzzle()}`;
}

function route(){
  if(location.hash==='#referencias'){references();$('#lectura').scrollIntoView();return}
  if(location.hash==='#archivo'){archive();$('#lectura').scrollIntoView();return}
  const n=Number(location.hash.replace('#capitulo-',''));
  if(n>=1&&n<=12){render(n-1);if(document.readyState==='complete')$('#lectura').scrollIntoView()}
  else{render(0)}
}
window.addEventListener('hashchange',route);
// Al abrir sin capítulo, mostrar el 1 sin marcarlo como leído
if(!location.hash){const before=new Set(seen);render(0);if(!before.has(0)){seen.delete(0);saveSeen();drawProgress()}}else route();
