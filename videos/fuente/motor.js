/* Motor de dibujo 2D de los videos del Whitepaper Vivo.
   Todo es función del tiempo (t en segundos): dibujar el mismo t da siempre el mismo cuadro.
   Espacio de diseño: 1600x900. */
const C={o:'#ff7900',od:'#c45d00',ink:'#141c1c',ink2:'#2b3737',cream:'#fbf4ea',white:'#fffdf9',blue:'#13a1e8',bluesoft:'#dcf0fb',green:'#2f9e6b',red:'#d0451b',soft:'#ffe6cf',grey:'#b9b3a8',night:'#0a5c82',nightG:'#084a69'};
const W=1600,H=900,GY=800;
let g=null,T=0;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const E={lin:x=>x,io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out:x=>1-Math.pow(1-x,3),in:x=>x*x*x,
 back:x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},
 bounce:x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375}};
// tw: va de "from" a "to" entre los segundos a y b
const tw=(t,a,b,from=0,to=1,e=E.io)=>from+(to-from)*e(cl((t-a)/(b-a)));
const pop=(t,a,d=.45)=>t<a?0:E.back(cl((t-a)/d));
const vis=(t,a,b,f=.25)=>Math.min(cl((t-a)/f),cl((b-t)/f));
const mix=(a,b,k)=>a+(b-a)*k;
const arc=(t,a,b,p,q,h=0,e=E.io)=>{const k=e(cl((t-a)/(b-a)));return [mix(p[0],q[0],k),mix(p[1],q[1],k)-h*4*k*(1-k)]};
// recorrido por varios puntos: [[t,x,y],...]
const path=(t,ks,e=E.io)=>{if(t<=ks[0][0])return ks[0].slice(1);for(let i=1;i<ks.length;i++)if(t<=ks[i][0]){const k=e((t-ks[i-1][0])/(ks[i][0]-ks[i-1][0]));return ks[i].slice(1).map((v,j)=>mix(ks[i-1][j+1],v,k))}return ks[ks.length-1].slice(1)};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const lerpC=(a,b,k)=>{const x=rgb(a),y=rgb(b);k=cl(k);return '#'+x.map((v,i)=>Math.round(mix(v,y[i],k)).toString(16).padStart(2,'0')).join('')};
const at=(x,y,s,r,f)=>{if(s===0)return;g.save();g.translate(x,y);if(r)g.rotate(r);if(Array.isArray(s))g.scale(s[0],s[1]);else if(s!==1)g.scale(s,s);f();g.restore()};
const al=(a,f)=>{if(a<=0)return;g.save();g.globalAlpha*=cl(a);f();g.restore()};
const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const rr=(x,y,w,h,r,c,st,lw)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw||6;g.stroke()}};
const circ=(x,y,r,c,st,lw)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(c){g.fillStyle=c;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw||6;g.stroke()}};
const line=(ps,c,w=6,dash)=>{g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap=dash?'butt':'round';g.lineJoin='round';if(dash)g.setLineDash(dash);g.stroke();g.setLineDash([])};
const poly=(ps,c)=>{g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=c;g.fill()};
const txt=(s,x,y,size,c,{a='center',w=700,f='SG',ls=0}={})=>{g.font=`${w} ${size}px ${f}, Inter, sans-serif`;g.textAlign=a;g.textBaseline='alphabetic';g.letterSpacing=ls+'px';g.fillStyle=c;g.fillText(s,x,y);const m=g.measureText(s).width;g.letterSpacing='0px';return m};
const partial=(p,q,k)=>[p,[mix(p[0],q[0],k),mix(p[1],q[1],k)]];

/* ---------- piezas ---------- */
function ground(c){rect(0,GY,W,H-GY,c)}
function coin(x,y,r,{spin=0,c=C.o,b=C.white,a=1,bite=0,edge=C.od}={}){
  al(a,()=>at(x,y,[Math.max(.12,Math.abs(Math.cos(spin))),1],0,()=>{
    const s=bite?.55:0;
    g.beginPath();if(bite){g.moveTo(0,r*.1);g.arc(0,r*.1,r,-Math.PI/2+s,-Math.PI/2-s+Math.PI*2)}else g.arc(0,r*.1,r,0,7);g.fillStyle=edge;g.fill();
    g.beginPath();if(bite){g.moveTo(0,0);g.arc(0,0,r,-Math.PI/2+s,-Math.PI/2-s+Math.PI*2)}else g.arc(0,0,r,0,7);g.fillStyle=c;g.fill();
    g.rotate(.2);txt('₿',0,r*.47,r*1.3,b);
  }))}
function check(x,y,r,k=1,c=C.green){if(k<=0)return;at(x,y,k,0,()=>{circ(0,0,r,c);line([[-r*.42,r*.04],[-r*.1,r*.36],[r*.45,-r*.32]],C.white,r*.24)})}
function cross(x,y,r,k=1,c=C.red){if(k<=0)return;at(x,y,k,0,()=>{circ(0,0,r,c);line([[-r*.35,-r*.35],[r*.35,r*.35]],C.white,r*.24);line([[r*.35,-r*.35],[-r*.35,r*.35]],C.white,r*.24)})}
// Huella visual: 5x5 simétrica, sale de una semilla
function cells(seed){let h=2166136261;for(const ch of String(seed)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}const o=[];for(let i=0;i<15;i++){h^=h<<13;h^=h>>>17;h^=h<<5;o.push((h>>>3)%100<52)}return o}
function glyph(x,y,s,seed,c=C.ink,bg=C.white){const u=s/7;rr(x-s/2,y-s/2,s,s,s*.12,bg);const q=cells(seed);g.fillStyle=c;let any=false;for(let i=0;i<5;i++)for(let j=0;j<3;j++)if(q[i*3+j]){any=true;for(const jj of j===2?[2]:[j,4-j])g.fillRect(x-s/2+u*(1+jj)-.4,y-s/2+u*(1+i)-.4,u+.8,u+.8)}if(!any)g.fillRect(x-u/2,y-u/2,u,u)}
// Papelito de pago: el borde de abajo repite el zigzag de las patas de Sato
function slip(x,y,s,letter,c,{rot=0,sign=0,sub='',ghost=false}={}){at(x,y,s,rot,()=>{
  g.beginPath();g.moveTo(-60,-80);g.lineTo(60,-80);g.lineTo(60,80);for(let i=0;i<3;i++){g.lineTo(60-40*i-40,56);g.lineTo(60-40*i-40,80)}g.closePath();
  g.fillStyle=ghost?C.grey:C.white;g.fill();rect(-60,-80,120,20,ghost?'#8d877d':c);
  txt(letter,0,18,76,ghost?'#6d675e':C.ink);
  if(sign>0){g.beginPath();const n=40;for(let i=0;i<=n*sign;i++){const k=i/n;const px=-38+76*k,py=40+Math.sin(k*19)*9*(1-k*.4);i?g.lineTo(px,py):g.moveTo(px,py)}g.strokeStyle=C.blue;g.lineWidth=6;g.lineCap='round';g.stroke()}
})}
// Bloque: cuadrado con una esquina de cuarto de círculo, como las formas de Sato
function block(x,y,s,c,f,{rot=0,k=1,sx=1,sy=1}={}){at(x,y,[k*sx,k*sy],rot,()=>{rr(-s/2,-s/2,s,s,[s*.32,0,0,0],c);f&&f()})}
function link(x1,x2,y,c,w=14){line([[x1,y],[x2,y]],c,w)}
function limb(x,y,tx,ty,l1,l2,bend,c,w){let dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy)||1;const m=l1+l2-1;if(d>m){dx*=m/d;dy*=m/d;d=m;tx=x+dx;ty=y+dy}
  const a=Math.atan2(dy,dx),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));const ex=x+Math.cos(a+b*bend)*l1,ey=y+Math.sin(a+b*bend)*l1;line([[x,y],[ex,ey],[tx,ty]],c,w);return [tx,ty]}
/* Persona. R y L son los puntos (en pantalla) que alcanzan sus manos; devuelve dónde quedaron. */
const LOOK={maria:{skin:'#e9b08a',top:C.o,hair:C.ink,st:'bob'},bruno:{skin:'#8d5a3b',top:C.blue,hair:C.ink,st:'short'},carla:{skin:'#f3c9a5',top:C.green,hair:'#a1481c',st:'bun'},lucia:{skin:'#c98a5e',top:C.green,hair:C.ink,st:'curly'},ana:{skin:'#f3c9a5',top:C.blue,hair:'#5a3a22',st:'short'},miner:{skin:'#c98a5e',top:C.ink2,hair:C.o,st:'helmet'},sofia:{skin:'#e9b08a',top:C.o,hair:'#7a3b1c',st:'bun'},forger:{skin:'#e9b08a',top:C.ink,hair:C.ink,st:'hood'}};
function person(x,y,s,who,{R,L,look=0,mood='smile',walk=null,flip=false,lean=0,hop=0,top}={}){
  const p=LOOK[who],bl=((T+who.length*1.37+x*.003)%3.7)<.13?.1:1,br=Math.sin(T*2.2+x)*2.2;let out={};
  const loc=q=>q&&[(q[0]-x)/s*(flip?-1:1),(q[1]-(y-hop))/s];
  g.save();g.translate(x,y-hop);g.scale(s*(flip?-1:1),s);if(lean)g.rotate(lean);
  const sw=walk===null?0:Math.sin(walk)*26;
  line([[-26,-115],[-26-sw,-10]],C.ink,36);line([[26,-115],[26+sw,-10]],C.ink,36);
  rr(-52-sw,-18,56,18,[14,4,0,0],C.ink);rr(0+sw,-18,56,18,[4,14,0,0],C.ink);
  const shirt=top||p.top,arm=lerpC(shirt,'#141c1c',.18);
  const hl=limb(-64,-228+br,...(loc(L)||[-92,-118+br]),66,66,1,arm,32);circ(hl[0],hl[1],17,p.skin);
  rr(-78,-268+br,156,170,[70,70,0,0],shirt);
  rect(-19,-290+br,38,34,lerpC(p.skin,'#7a3b1c',.25));
  const hy=-332+br;
  if(p.st==='bob')rr(-70,hy-66,140,134,[70,70,14,14],p.hair);
  if(p.st==='bun')circ(-6,hy-78,28,p.hair);
  if(p.st==='curly')for(let i=0;i<9;i++){const a=Math.PI*(.86+i*.16);circ(Math.cos(a)*54,hy-4+Math.sin(a)*52,27,p.hair)}
  if(p.st==='hood')rr(-76,hy-76,152,160,[76,76,30,30],p.hair);
  circ(0,hy,56,p.skin);
  g.save();g.beginPath();g.arc(0,hy,56.5,0,7);g.clip();
  if(p.st==='bob'||p.st==='bun'){g.beginPath();g.moveTo(-70,hy-70);g.lineTo(70,hy-70);g.lineTo(70,hy-14);g.quadraticCurveTo(20,hy-18,-6,hy-44);g.quadraticCurveTo(-24,hy-16,-70,hy-8);g.closePath();g.fillStyle=p.hair;g.fill()}
  if(p.st==='short'){rect(-70,hy-70,140,44,p.hair);rect(-70,hy-40,20,34,p.hair);rect(50,hy-40,20,34,p.hair)}
  if(p.st==='curly')rect(-70,hy-70,140,36,p.hair);
  if(p.st==='hood')rect(-70,hy-22,140,30,C.ink);
  g.restore();
  if(p.st==='helmet'){g.beginPath();g.arc(0,hy-14,62,Math.PI,0);g.fillStyle=p.hair;g.fill();rr(-66,hy-20,146,14,7,C.od);circ(26,hy-44,13,C.white)}
  const ex=look*16,ec=p.st==='hood'?C.white:C.ink;for(const e of [-20,20]){g.save();g.translate(e+ex,hy-5);g.scale(1,bl);circ(0,0,7.5,ec);g.restore()}
  g.beginPath();const my=hy+24;if(mood==='smile')g.arc(ex*.8,my-8,15,.25*Math.PI,.75*Math.PI);else if(mood==='sad')g.arc(ex*.8,my+14,15,1.25*Math.PI,1.75*Math.PI);else if(mood==='o'){g.arc(ex*.8,my,8,0,7)}else{g.moveTo(ex*.8-11,my);g.lineTo(ex*.8+11,my)}
  g.strokeStyle=C.ink;g.lineWidth=6;g.lineCap='round';if(mood==='o'){g.fillStyle=C.ink;g.fill()}else g.stroke();
  const hr=limb(64,-228+br,...(loc(R)||[92,-118+br]),66,66,-1,arm,32);circ(hr[0],hr[1],17,p.skin);
  g.restore();const wd=q=>[x+q[0]*s*(flip?-1:1),y-hop+q[1]*s];return {r:wd(hr),l:wd(hl)}}
/* Sato: ilustración oficial (sato.js). w = ancho; apoya las patas en y. */
const SP=[...SATO.art.matchAll(/class="(\w)" d="([^"]+)"/g)].map(m=>({c:m[1]==='k'?C.ink:'#ffffff',d:new Path2D(m[2])}));
const SATO_C=[[925,585],[1470,585],[656,383],[987,452],[692.6,265.6],[472,413],[859,764],[498,383]];
function satoPart(i,blink=1){const p=SP[i];g.fillStyle=p.c;if(i===4&&blink!==1){g.save();g.translate(692.6,265.6);g.scale(1,blink);g.translate(-692.6,-265.6);g.fill(p.d);g.restore()}else{g.fill(p.d)}}
function sato(x,y,w,{flip=false,hop=0,sq=0,rot=0}={}){const s=w/1273,bl=((T+.6)%3.1)<.13?.08:1;const b=Math.sin(T*2.4)*.006;at(x,y-hop,[s*(flip?-1:1)*(1+sq*.5),s*(1-sq+b)],rot,()=>{g.translate(-960,-945.8);[0,1,2,3,6,5,7,4].forEach(i=>satoPart(i,bl))})}
// salto de Sato entre dos puntos, con aplastado al caer
function satoHop(t,a,b,p,q,h,w,o={}){const pos=arc(t,a,b,p,q,h,E.lin);const land=t>b?Math.max(0,.14*Math.exp(-(t-b)*9)*Math.cos((t-b)*22)):t<a?0:0;sato(pos[0],pos[1],w,{...o,sq:land});return pos}
function node(x,y,s,c=C.ink2,{happy=false,k=1,frame=C.ink,sad=false}={}){at(x,y,s*k,0,()=>{rect(-12,34,24,22,frame);rr(-34,52,68,12,4,frame);rr(-62,-46,124,86,[26,4,4,4],frame);rr(-50,-35,100,64,[16,2,2,2],c);const bl=((T+x*.013+y*.007)%4.1)<.13?.1:1;for(const e of [-18,18]){g.save();g.translate(e,-8);g.scale(1,bl);circ(0,0,7,C.white);g.restore()}if(happy){g.beginPath();g.arc(0,2,11,.2*Math.PI,.8*Math.PI);g.strokeStyle=C.white;g.lineWidth=5;g.lineCap='round';g.stroke()}})}
function magnifier(x,y,s,c=C.ink){at(x,y,s,0,()=>{line([[34,34],[84,84]],c,22);circ(0,0,46,'rgba(255,253,249,.35)',c,14)})}
function bubbleTag(x,y,s,letter,c,fg=C.white,k=1){at(x,y,s*k,0,()=>{rr(-46,-34,92,68,[22,4,22,4],c);txt(letter,0,18,50,fg)})}
/* ---------- textos ---------- */
const DARK=c=>{const [r,gg,b]=rgb(c);return (r*3+gg*6+b)/10<100};
// Texto en pantalla: *así* se resalta
function caption(str,a,b,t,bg){if(t<a||t>b)return;const dark=DARK(bg),strong=bg===C.o||bg===C.blue,base=dark?C.cream:C.ink,hl=dark?'#ffb066':'#c45d00';
  const lines=str.split('\n'),out=cl((b-t)/.22);let wi=0,on=false;
  g.font='700 62px SG, Inter';
  lines.forEach((ln,li)=>{let x=90;const y=118+li*76;ln.split(/(\*)/).forEach(seg=>{if(seg==='*'){on=!on;return}if(!seg)return;
    const parts=seg.split(/(\s+)/).filter(p=>p!=='');for(const p of parts){g.font='700 62px SG, Inter';g.letterSpacing='-1px';const wd=g.measureText(p).width;if(p.trim()){const k=E.out(cl((t-a-wi*.045)/.32));wi++;al(k*out,()=>{if(on&&strong)rect(x-4,y+12,(wd+8)*k,9,C.white);txt(p,x,y+(1-k)*22,62,on&&!strong?hl:base,{a:'left',ls:-1})})}else if(on&&strong){const k=E.out(cl((t-a-wi*.045)/.32));al(k*out,()=>rect(x-4,y+12,wd+8,9,C.white))}x+=wd}g.letterSpacing='0px'})})}
function title(n,s,t,bg){if(t>2.65)return;const c=DARK(bg)?C.cream:C.ink,out=tw(t,2.25,2.6,0,1,E.in);al(1-out,()=>{g.save();g.translate(0,-70*out);
  const k=E.out(cl(t/.4));al(k,()=>txt('Capítulo '+n,90,104,44,bg===C.o||bg===C.blue?C.ink:DARK(bg)?'#ffb066':'#c45d00',{a:'left'}));
  let sz=108;g.letterSpacing='-3px';do{g.font=`700 ${sz}px SG`;sz-=2}while(g.measureText(s).width>1420);sz+=2;g.letterSpacing='0px';
  const k2=E.out(cl((t-.12)/.5));al(k2,()=>txt(s,86,104+sz*1.02,sz,c,{a:'left',ls:-3}));g.restore()})}
// Cierre: un bloque cae y tapa la pantalla, con Sato adentro
function outro(n,t,a){if(t<a)return;const k=E.out(cl((t-a)/.5));g.save();g.translate(0,-H*(1-k));rr(-10,-H,W+20,H*2,0,C.cream);
  const q=t-a-.35;if(q>0){rect(0,690,W,210,C.o);
    const p=arc(q,0,.55,[-260,690],[420,690],150,E.lin);const sq=q>.55?.14*Math.exp(-(q-.55)*9)*Math.cos((q-.55)*22):0;sato(p[0],p[1],520,{sq});
    al(E.out(cl((q-.4)/.35)),()=>{txt('{₿}',800,400,96,C.o,{a:'left',ls:-3});txt('bitcoin.ar',966,400,96,C.ink,{a:'left',ls:-4});txt('El Whitepaper Vivo',804,490,54,C.ink,{a:'left',ls:-1});txt('Capítulo '+n+' de 12',804,562,44,'#c45d00',{a:'left'})})}
  g.restore()}
const SC=[];
function drawFrame(ctx,i,t,scale=1.2){g=ctx;T=t;const s=SC[i];g.setTransform(scale,0,0,scale,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
  let bg=typeof s.bg==='function'?s.bg(t):s.bg;g.save();s.draw(t);g.restore();
  title(i+1,s.t,t,bg);const end=s.end;for(const c of s.caps)caption(c[2],c[0],c[1],t,bg);outro(i+1,t,end)}
const DUR=i=>SC[i].end+2.6;
