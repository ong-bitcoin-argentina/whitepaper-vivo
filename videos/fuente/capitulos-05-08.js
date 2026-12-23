/* Capítulos 5 a 8 */
/* 5 · Red */
const N5=[[150,420],[330,330],[320,560],[150,690],[520,430],[500,700],[700,320],[720,570],[900,430],[890,700],[1060,570]];
const E5=[];N5.forEach((p,i)=>N5.forEach((q,j)=>{if(j>i&&Math.hypot(p[0]-q[0],p[1]-q[1])<262)E5.push([i,j])}));
const bfs=s=>{const d=N5.map(()=>99);d[s]=0;const q=[s];while(q.length){const u=q.shift();for(const [a,b] of E5){const v=a===u?b:b===u?a:-1;if(v>=0&&d[v]>d[u]+1){d[v]=d[u]+1;q.push(v)}}}return d};
const d0=bfs(3),dO=bfs(0),dB=bfs(10);
SC.push({t:'Red',end:28.6,bg:C.bluesoft,caps:[
[2.75,6.3,'Miles de nodos, *ningún jefe*.\nCada uno valida y les avisa a sus vecinos.'],
[6.5,10,'A veces dos mineros encuentran\nun bloque *casi a la vez*.'],
[10.2,13.7,'Cada nodo sigue el que vio primero\ny *guarda el otro* por las dudas.'],
[13.9,17.6,'Alguien suma un bloque al azul:\nesa rama ahora tiene *más trabajo*.'],
[17.8,21.3,'Todos se pasan a la rama\ncon *más trabajo acumulado*.'],
[21.5,25.1,'Los pagos que quedaron afuera *vuelven\na la fila* para entrar en otro bloque.'],
[25.3,28.5,'Nadie dio la orden: alcanzó con que\ntodos sigan *la misma regla*.']],
draw(t){rect(0,0,W,H,C.bluesoft);
  E5.forEach(([a,b],i)=>{const q=E.out(cl((t-.5-i*.03)/.4));if(q>0)line(partial(N5[a],N5[b],q),'#9fcbe4',8)});
  // un pago que se difunde
  E5.forEach(([a,b])=>{for(const [d,s,c] of [[d0,3.1,C.green],[dO,8,C.o],[dB,8,C.blue],[dB,17.9,C.blue]]){if(d===dO||d===dB&&s===8){const ow=n=>dO[n]<dB[n]||dO[n]===dB[n]&&n<6?dO:dB;const [u,v]=d[a]<d[b]?[a,b]:[b,a];if(ow(v)!==d)continue}
    if(d[a]===d[b])continue;const [u,v]=d[a]<d[b]?[a,b]:[b,a],q=(t-s-d[u]*.42)/.42;if(q>0&&q<1)circ(mix(N5[u][0],N5[v][0],q),mix(N5[u][1],N5[v][1],q),15,c)}});
  const own=n=>dO[n]<dB[n]||dO[n]===dB[n]&&n<6?'o':'b';
  N5.forEach((p,n)=>{let c=C.ink2;if(t>3.1+d0[n]*.42&&t<4.4+d0[n]*.42)c=C.green;const w=own(n);const seen=8+(w==='o'?dO:dB)[n]*.42;if(t>seen)c=w==='o'?C.o:C.blue;const sw=17.9+dB[n]*.42;if(t>sw)c=C.blue;
    const bump=t>sw&&t<sw+.3&&w==='o'?1+.18*Math.sin((t-sw)/.3*Math.PI):1;
    node(p[0],p[1],.95*bump,c,{k:pop(t,.3+n*.07),happy:t>20.5});
    const mine=(n===0||n===10)&&t>6.9&&t<8.6;if(mine)circ(p[0],p[1],70+(t-6.9)*70,null,n?C.blue:C.o,10*(1-(t-6.9)/1.7));
    if(t>10.6+n*.05&&t<sw)rr(p[0]+34,p[1]-62,36,36,[12,0,0,0],w==='o'?C.blue:C.o,C.white,5)});
  // la cadena, a la derecha
  const y0=720,xL=1260,xR=1470,xm=1365,S=130;block(xm,y0+0,S*pop(t,.9),C.ink,()=>glyph(0,3,70,'n0',C.ink,C.cream));
  if(t>7.4){const k=pop(t,7.4),k2=pop(t,7.6),fade=t>18.8;const off=tw(t,21.5,22.2,0,1);
    line([[xm-20,y0-S/2-2],[xL,y0-170+S/2+2]],fade?'#b9c6cc':C.ink,12);line([[xm+20,y0-S/2-2],[xR,y0-170+S/2+2]],C.ink,12);
    block(xL,y0-170,S*k,fade?'#b9c6cc':C.o,()=>{const o=t>21.8;if(!o){slip(-26,0,.42*k,'P',C.o,{ghost:false});slip(26,0,.42*k,'Q',C.o)}},{rot:off*-.1});
    block(xR,y0-170,S*k2,C.blue,()=>glyph(0,3,70*k2,'nb',C.ink,C.cream))}
  if(t>14.2){const y=mix(-150,y0-332,E.bounce(cl((t-14.2)/.6)));line([[xR,y0-170-S/2],[xR,y0-332+S/2]],C.ink,t>14.7?12:.01);block(xR,y,S,C.blue,()=>glyph(0,3,70,'nc',C.ink,C.cream))}
  if(t>23.5){const y=mix(-150,y0-494,E.bounce(cl((t-23.5)/.6)));}
  if(t>21.8){const nb=t>23.2;if(nb){const k=pop(t,23.2);line([[xR-S/2,y0-332],[xR-210+S/2,y0-332]],C.ink,12);block(xR-210,y0-332,S*k,C.blue)}
    [['P',-26],['Q',26]].forEach(([l,dx],i)=>{const p=path(t,[[21.8+i*.15,xL+dx,y0-170],[22.5+i*.15,xL-60+i*90,y0-425],[23.5+i*.2,xL-60+i*90,y0-425],[24.1+i*.2,xR-210+dx,y0-332]]);const s=t<22.5+i*.15?tw(t,21.8,22.5,.42,.7):tw(t,23.5+i*.2,24.1+i*.2,.7,.42);slip(p[0],p[1],s,l,C.o)})}
}});

/* 6 · Incentivo */
const SUB=[[2009,50,'50'],[2012,25,'25'],[2016,12.5,'12,5'],[2020,6.25,'6,25'],[2024,3.125,'3,125']];
SC.push({t:'Incentivo',end:28.4,bg:C.cream,caps:[
[2.75,6,'Minar cuesta *energía y equipos*.\n¿Por qué alguien lo haría?'],
[6.2,9.6,'Porque cada bloque crea *monedas nuevas*\npara quien lo encontró.'],
[9.9,15.6,'Empezó en 50 BTC por bloque\ny se parte a la mitad *cada 4 años*, más o menos.'],
[15.8,19.1,'Además cobra las *comisiones*\nde los pagos que incluye.'],
[19.4,23.3,'¿Y si alguien junta muchísimo cómputo?\nPuede atacar, o *seguir minando*.'],
[23.5,28.3,'Satoshi apuesta a que le conviene minar:\natacar *hunde* lo que él mismo cobra.']],
draw(t){rect(0,0,W,H,C.cream);ground('#f0e2cc');
  if(t<10.2){const ox=-tw(t,9.6,10.2,0,1700,E.in);g.save();g.translate(ox,0);const found=t>6.6;
    const on=t>.9&&!found;
    // enchufe y rayos
    line([[1600,640],[1420,640],[1380,700],[1230,700]],C.ink,14);if(on)for(let i=0;i<4;i++){const k=((t*.8+i/4)%1),p=k<.45?[mix(1600,1420,k/.45),640]:k<.65?[mix(1420,1380,(k-.45)/.2),mix(640,700,(k-.45)/.2)]:[mix(1380,1230,(k-.65)/.35),700];at(p[0],p[1],1,0,()=>poly([[6,-40],[-24,6],[-4,6],[-8,40],[24,-8],[4,-8]],C.o))}
    at(980+(on?Math.sin(t*50)*2:0),GY,pop(t,.3)||.001,0,()=>{rr(-250,-420,500,420,[110,0,0,0],C.ink);for(let i=0;i<3;i++){const y=-330+i*105;rr(-190,y,380,76,[22,0,0,0],'#2b3838');for(let j=0;j<5;j++)circ(-150+j*46,y+38,11,on&&Math.floor(t*9+i*3)%5===j?C.o:'#4a5a5a');at(130,y+38,1,on?t*12:0,()=>{for(let a=0;a<4;a++){g.rotate(Math.PI/2);rr(-7,0,14,28,7,'#8fa09e')}circ(0,0,8,'#8fa09e')})}});
    const m=person(380,GY,1,'miner',{look:.8,top:C.blue,mood:t<6.2&&t>2.8?'flat':'smile',R:t>7.7?[520,480]:t<6.2&&t>3?[470,450+Math.sin(t*9)*8]:null,L:t<6.2&&t>3?[250,560]:null,hop:t>7.8&&t<9.6?Math.abs(Math.sin((t-7.8)*6))*26:0});
    if(t<6.4&&t>3)for(let i=0;i<2;i++){const k=(t*.9+i*.5)%1;al(1-k,()=>{g.beginPath();g.ellipse(320-i*20,430+k*60,8,13,0,0,7);g.fillStyle=C.blue;g.fill()})}
    if(found){const p=arc(t,6.6,7,[980,380],[980,310],0);const s=pop(t,6.6);if(t<9.8)block(700,GY-75,150*pop(t,6.6),C.o,()=>glyph(0,4,84,'i1',C.ink,C.white));
      const c=arc(t,7,7.8,[700,680],[m.r[0]+10,m.r[1]-66],150);if(t>7)coin(c[0],t>7.8?m.r[1]-66:c[1],64,{spin:t<7.8?t*8:0})}
    g.restore()}
  if(t>9.9&&t<19.6){const ox=tw(t,9.9,10.4,1700,0,E.out)-tw(t,18.95,19.35,0,1700,E.in);g.save();g.translate(ox,0);
    SUB.forEach(([y,v,l],i)=>{const a=10.5+i*.95;if(t<a)return;const x=230+i*285,hh=v*8.4,h0=i?v*2*8.4:0;
      // la pila anterior se copia, se corta y cae la mitad
      const mv=i?tw(t,a,a+.35):1,cut=tw(t,a+.35,a+.75,0,1,E.in),hn=i?hh:hh*E.out(cl((t-a)/.5));const xx=i?mix(x-285,x,mv):x;
      const top=(X,yb,h,c)=>{rect(X-85,yb-h,170,h,c);for(let q=yb-21;q>yb-h+4;q-=21)rect(X-85,q-2,170,4,'rgba(20,28,28,.16)');if(h>12){}};
      top(xx,GY,hn,C.o);if(i&&cut<1){g.save();g.beginPath();g.rect(0,0,W,GY);g.clip();at(xx+cut*60,GY-hh-hh/2+cut*cut*700,1,cut*.7,()=>rect(-85,-hh/2,170,hh,'#ffb36b'));g.restore()}
      al(cl((t-a-.5)*4),()=>{txt(l,x,GY-hh-26-(i===4&&t>16?tw(t,16,18,0,68):0),62,C.ink);txt(String(y),x,GY+66,48,C.ink)})});
    if(t>16)for(let i=0;i<12;i++){const a=16+i*.15,cx=1370-60+(i%4)*40,cy=GY-26-15-Math.floor(i/4)*20;if(t<a)continue;const p=arc(t,a,a+.5,[1370+(rnd(i)-.5)*500,230],[cx,cy],0,E.in);coin(p[0],p[1],17,{c:C.blue,b:C.white,edge:'#006a9e'})}
    g.restore()}
  if(t>19.35){const k=E.out(cl((t-19.35)/.6)),go=tw(t,21.6,22.8);
    const sink=tw(t,24,26.4,0,1);
    // izquierda: atacar. derecha: minar
    at(330,GY+30*sink,k||.001,0,()=>{g.save();rr(-150,-150,300,150,[60,0,0,0],C.red);txt('Atacar',0,-54,76,C.white);g.restore()});
    at(1270,GY,k||.001,0,()=>{rr(-150,-150,300,150,[60,0,0,0],C.ink);txt('Minar',0,-54,76,C.o)});
    if(k>0){const y=GY-150-78+sink*0;const cr=tw(t,24,24.5);g.save();g.beginPath();g.rect(0,0,W,GY-150+30*sink);g.clip();const dy=tw(t,24.7,26.2,0,240,E.in);
      if(cr<=0)coin(330,y,78*k);else for(const s of [-1,1]){g.save();g.translate(330,y+dy);g.rotate(s*cr*.16);g.translate(s*cr*16,0);g.beginPath();g.moveTo(0,-110);g.lineTo(14,-40);g.lineTo(-14,0);g.lineTo(12,40);g.lineTo(0,120);g.lineTo(s*130,120);g.lineTo(s*130,-110);g.closePath();g.clip();coin(0,0,78);g.restore()}g.restore()}
    for(let i=0;i<8;i++){const a=i<1?19.5:23.8+i*.4;if(t<a)continue;const cx=1270+[-0,-88,88,-44,44,-88,88,0][i]*1,cy=GY-150-44-[0,0,0,76,76,152,152,152][i]*1;const yy=mix(180,cy,E.bounce(cl((t-a)/.5)));if(i>=5){if(i===7)coin(1270,mix(180,GY-150-44-152,E.bounce(cl((t-a)/.5))),44)}else coin(cx,i<1?cy:yy,44*(i<1?k:1))}
    const px=path(t,[[21.7,800],[22.3,800],[23.9,800],[24.7,1010]])[0];
    person(px,GY,1,'ana',{top:C.green,look:t<20.6?-.9:t<21.8?.9:t<24?Math.sin(t*3):.9,mood:t>24.5?'smile':'flat',walk:t>23.9&&t<24.7?t*14:null,L:t>19.6&&t<21.7?[690,470]:null,R:t>20.6&&t<22.6?[910,470]:t>25?[1140,640]:null})}
}});

/* 7 · Recuperación de espacio de disco */
SC.push({t:'Recuperación de espacio de disco',end:28.4,bg:C.soft,caps:[
[2.75,6,'Guardar todos los pagos para siempre\n*ocupa cada vez más disco*.'],
[6.3,9.9,'Cada pago tiene su huella, y las huellas\nse combinan *de a dos*.'],
[10.1,13.3,'Queda una sola: *la raíz*. Es la única\nque va en el encabezado del bloque.'],
[13.5,17,'¿Pagos viejos, ya gastados?\nSe pueden *borrar*.'],
[17.2,20.9,'Con las huellas que quedan,\nla raíz *sigue dando igual*.'],
[21.1,24.7,'Y un encabezado pesa solo 80 bytes:\nson unos *4,2 MB por año*.'],
[24.9,28.3,'Hoy Bitcoin Core poda distinto: valida todo\ny después borra los *bloques viejos*.']],
draw(t){rect(0,0,W,H,C.soft);ground('#fbd2a8');
  if(t<6.5){const ox=-tw(t,6,6.5,0,1700,E.in);g.save();g.translate(ox,0);// disco que se llena
    const f=tw(t,1.2,5.8,.12,1,E.lin),bul=t>4.6?Math.sin(t*26)*5*cl(t-4.6):0;const dw=430,x=800,yb=GY,h=430;
    for(let i=0;i<16;i++){const a=.6+i*.33,q=(t-a)/.6;if(q>.33&&q<1)slip(x+(rnd(i)-.5)*280,mix(232,yb-h*f-20,q*q),.62,'ABCD'[i%4],i%2?C.o:C.blue,{rot:(rnd(i+5)-.5)*.8,sign:1})}
    g.save();g.translate(x,yb);g.scale(1+f*.08+bul*.002,1);const k=pop(t,.2);g.scale(k||.001,k||.001);
    rr(-dw/2,-h,dw,h,[0,0,0,0],C.ink);rect(-dw/2+24,-24-(h-60)*f,dw-48,(h-60)*f,t>4.6?C.red:C.o);for(let i=1;i<4;i++)rect(-dw/2+24,-24-(h-60)/4*i,dw-48,6,C.ink);
    const bl=((t)%2.9)<.13?.1:1;for(const e of [-60,60]){g.save();g.translate(e,-250);g.scale(1,bl);circ(0,0,32,C.white);circ(0,4+(t>4?6:0),14,C.ink);g.restore()}g.beginPath();if(t>4.4)g.ellipse(0,-160,26,20,0,0,7);else g.rect(-26,-170,52,10);g.fillStyle=t<2.7?C.white:C.ink;g.fill();g.restore();g.restore()}
  if(t>6.2&&t<21.3){const ox=-tw(t,20.9,21.3,0,1700,E.in);g.save();g.translate(ox,0);
    const X=[170,430,690,950],yT=730,yH=560,yM=415,yR=290,mx=[300,820],rx=560,s=92;
    const cut=[15.2,14.9,14.6,99],gone=(i,hash)=>{const a=hash?(i<2?15.7+i*.1:99):cut[i];return t>a?tw(t,a,a+.7,0,1,E.in):0};
    const L=(p,q,a,c=C.ink)=>{const k=E.out(cl((t-a)/.3));if(k>0)line(partial(p,q,k),c,9)};
    const glow=t>17.4&&t<20.8;
    // ramas
    [0,1].forEach(m=>{if(!(m===0&&t>15.7))[0,1].forEach(j=>L([X[m*2+j],yH-46],[mx[m],yM+46],8.3+m*.15));L([mx[m],yM-46],[rx,yR+46],9.3+m*.1)});
    [0,1,2,3].forEach(i=>{const g1=gone(i),g2=gone(i,true);if(!g1)L([X[i],yT-60],[X[i],yH+46],7.3+i*.1);
      const k=pop(t,6.5+i*.15);g.save();g.beginPath();g.rect(-50,0,W,GY);g.clip();if(g1<1)slip(X[i]-0,yT+g1*300,.78*k,'ABCD'[i],[C.o,C.blue,C.green,C.o][i],{rot:g1*.8*(i%2?1:-1),sign:1});if(g2<1&&t>7.5)at(0,g2*400,1,0,()=>glyph(X[i],yH,s*pop(t,7.5+i*.12),'t'+i,g2?C.grey:C.ink));g.restore()});
    mx.forEach((x,m)=>glyph(x,yM,s*pop(t,8.6+m*.15),'m'+m,C.od));
    if(t>9.6)glyph(rx,yR,s*1.08*pop(t,9.6),'raiz',C.white,C.o);
    if(t>14.2&&t<16.6){// tijera
      const p=path(t,[[14.1,1200,900],[14.55,X[2]+60,640],[14.85,X[1]+60,640],[15.15,X[0]+60,640],[15.6,X[0]+60,640],[16.4,-200,640]]);const o=.35*Math.abs(Math.sin(t*12));at(p[0],p[1],1,Math.PI,()=>{for(const q of [-1,1]){g.save();g.rotate(q*o);line([[0,0],[78,0]],'#5d6d6c',16);line([[0,0],[-46,q*22]],C.o,14);circ(-66,q*30,22,null,C.o,13);g.restore()}circ(0,0,8,C.ink)})}
    // recalcular la raíz con lo que queda
    if(glow){const pl=(a,b,s0,d=.7)=>{const q=(t-s0)/d;if(q>0&&q<1)circ(mix(a[0],b[0],E.io(q)),mix(a[1],b[1],E.io(q)),17,C.blue)};pl([X[3],yT],[X[3],yH],17.5);pl([X[3],yH],[mx[1],yM],18.2);pl([X[2],yH],[mx[1],yM],18.2);pl([mx[1],yM],[rx,yR],18.9);pl([mx[0],yM],[rx,yR],18.9);
      for(const [x,y,a] of [[X[2],yH,17.6],[mx[0],yM,17.6]])circ(x,y,70,null,C.blue,8*vis(t,a,a+1.3))}
    // encabezado
    if(t>10.2){const k=pop(t,10.2);at(1350,520,k,0,()=>{rr(-150,-170,300,340,[80,0,0,0],C.ink);txt('encabezado',0,-96,44,C.cream,{w:600});for(let i=0;i<2;i++)rect(-110,92+i*30,i?150:220,14,'#4a5a5a');rr(-62,-62,124,124,14,'rgba(255,255,255,.14)')});
      if(t>11){const p=arc(t,11,11.9,[rx,yR],[1350,520],60);glyph(p[0],p[1],104,'raiz',C.white,C.o)}check(1490,360,44,pop(t,19.8))}
    g.restore()}
  if(t>21.1){if(t<25)for(let z=0;z<1;z++){// tira de encabezados
    const off=(t-21.1)*150+Math.max(0,t-24.5)*900;for(let i=0;i<22;i++){const x=1300+i*120-off*3.1;const xx=t<24.5?x:x;if(xx<-120||xx>1750)continue;block(xx,560,96,C.ink,()=>glyph(0,3,54,'e'+i,C.white,C.o));line([[xx+48,560],[xx+72,560]],C.ink,10)}
    }if(t<24.9){const n=tw(t,21.4,24,0,4.2,E.lin);txt(n.toFixed(1).replace('.',',')+' MB',90,420,120,C.ink,{a:'left',ls:-3});txt('80 bytes por bloque',94,730,48,C.ink,{a:'left'})}
    if(t>24.9){const k=pop(t,24.9);at(0,0,1,0,()=>{});satoHop(t,25,25.7,[-250,GY],[300,GY],150,330);
      for(let i=0;i<5;i++){const x=640+i*190,g1=i<3?tw(t,26+i*.3,26.6+i*.3,0,1,E.in):0;if(g1<1)al(1-g1,()=>block(x,700+g1*60,150*pop(t,24.9+i*.1)*(1-g1*.5),i<3?'#a89b88':C.o,()=>{glyph(0,4,80,'k'+i,C.ink,C.white)},{rot:g1*.4}));if(t<26+i*.3||i>2)check(x+62,640,24,pop(t,25.3+i*.1))}}}
}});

/* 8 · Verificación de pagos simplificada */
function phone(x,y,s,f,shake=0){at(x,y,s,shake,()=>{rr(-120,-230,240,460,[60,26,26,26],C.ink);rr(-104,-200,208,390,[46,10,10,10],C.white);f&&f()})}
SC.push({t:'Verificación de pagos simplificada',end:29,bg:C.cream,caps:[
[2.75,6,'¿Cómo comprobás que te pagaron\nsin bajar *toda la cadena*?'],
[6.2,9.7,'Tu billetera guarda solo\nlos *encabezados* de los bloques.'],
[9.9,13.4,'Después pide unas pocas huellas: las que\nllevan de *tu pago* hasta la raíz.'],
[13.6,17.7,'Las combina una por una\nhasta llegar a *la raíz*.'],
[17.9,21,'¿Coincide con la del encabezado?\nTu pago *está en ese bloque*.'],
[21.2,24.9,'Entre 1.024 pagos,\nalcanzan *10 huellas*.'],
[25.1,28.9,'Prueba que está incluido. Revisar todas\nlas reglas es tarea de un *nodo completo*.']],
draw(t){rect(0,0,W,H,C.cream);ground('#f0e2cc');
  const px=250,py=545;
  if(t<21.3){const ox=-tw(t,20.9,21.3,0,1700,E.in);g.save();g.translate(ox,0);
    // cadena completa que pesa
    if(t<9.9){const sh=tw(t,6.3,7.3);for(let i=0;i<4;i++){const x=640+i*265,k=pop(t,.5+i*.13);if(!k)continue;const hh=mix(300,62,sh),q=t>7.4+i*.35?tw(t,7.4+i*.35,7.95+i*.35):0;if(q>=1)continue;const X=mix(x,px,q),Y=mix(GY-300+31,py-120+i*70,q),w=mix(220,170,q);if(i<3&&sh<.5)line([[x+110,GY-268],[x+155,GY-268]],C.ink,14);
        at(X,Y,k,0,()=>{rr(-w/2,-31,w,hh,[q>0?12:60*(1-sh)+12,0,0,0],C.ink);if(sh<1)al(1-sh*2,()=>{for(let a=0;a<6;a++)slip(-56+(a%3)*56,62+Math.floor(a/3)*110,.42,'ABCDEF'[a],a%2?C.o:C.blue,{sign:1})});glyph(-w/2+42+16*(1-sh),4*(1-sh),46,'H'+i,C.white,C.o);rect(-w/2+80+12*(1-sh),-14,w-110,9,'#6d7c7a');rect(-w/2+80+12*(1-sh),6,(w-100)*.6,9,'#6d7c7a')})}}
    phone(px,py,pop(t,.2)||.001,()=>{if(t<2.9)coin(0,-5,70*pop(t,.6)*tw(t,2.65,2.9,1,0));if(t<6.2){const k=pop(t,2.9);txt('?',0,50,190*k,C.o)}
      for(let i=0;i<4;i++)if(t>7.95+i*.35){const hit=i===2&&t>18.6;const y=-120+i*70;rr(-85,y-28,170,56,[12,0,0,0],hit?C.green:C.ink);glyph(-85+42-4,y,42,'H'+i,C.white,C.o);rect(-10,y-12,80,8,hit?C.white:'#6d7c7a');rect(-10,y+6,50,8,hit?C.white:'#6d7c7a')}
      if(t>18.8)check(120,-215,46,pop(t,18.9))},t<6&&t>3?Math.sin(t*18)*.012:0);
    if(t>9.9){// árbol de 8
      const X=i=>530+i*140,ys=[720,580,440,300],nx=(l,i)=>l===0?X(i):(nx(l-1,i*2)+nx(l-1,i*2+1))/2;const me=5,s=[78,82,86,96];
      for(let l=0;l<3;l++)for(let i=0;i<8>>l;i++){const q=E.out(cl((t-10.3-l*.25)/.3));if(q>0){const on=(me>>l)===i||((me>>l)^1)===i;const lit=on&&t>14.6+l*1;line(partial([nx(l,i),ys[l]-s[l]/2],[nx(l+1,i>>1),ys[l+1]+s[l+1]/2],q),lit?C.o:'#d8cbb5',lit?13:8)}}
      for(let l=0;l<4;l++)for(let i=0;i<8>>l;i++){const k=pop(t,10+l*.25+i*.03),path_=(me>>l)===i,sib=l<3&&((me>>l)^1)===i;const known=path_&&(l===0?t>10.9:t>14.8+(l-1)*1);const sb=sib&&t>12+l*.35;const x=nx(l,i);
        const bump=sb&&t<12.4+l*.35?1.25:path_&&l&&known&&t<15.1+(l-1)?1.25:1;
        if(k)glyph(x,ys[l],s[l]*k*bump,l===3?'H2':'v'+l+'_'+i,known||sb?C.white:'#cfc3ae',known?C.o:sb?C.blue:'#efe4d1');}
      al(cl((t-10.9)*3),()=>txt('tu pago',X(5),ys[0]+134,44,C.ink));
      if(t>12.8&&t<17.8)al(vis(t,12.8,17.7),()=>{txt('3 huellas',1420,330,48,'#006a9e',{a:'center'})});
      if(t>17.6&&t<18.6){const p=arc(t,17.7,18.55,[nx(3,0),ys[3]],[px-47,py+20],60);glyph(p[0],p[1],tw(t,17.7,18.55,96,42),'H2',C.white,C.o)}}
    g.restore()}
  if(t>21.1&&t<25.2){const o=tw(t,24.8,25.2,0,1700,E.in);g.save();g.translate(-o,0);const n=32,u=15.5,x0=110,y0=268;for(let i=0;i<n*n;i++){const r=Math.floor(i/n),c=i%n;const a=21.2+(r+c)*.008;if(t>a){const m=i===564;g.fillStyle=m?C.o:'#d3c5ab';const z=m?1.9+Math.sin(t*8)*.3:1;g.fillRect(x0+c*u-(z-1)*5,y0+r*u-(z-1)*5,10.5*z,10.5*z)}}
    const m=[x0+20*u+5,y0+17*u+5];
    for(let i=0;i<10;i++){const k=pop(t,22.3+i*.16);if(k)glyph(850+(i%5)*140,400+Math.floor(i/5)*140,112*k,'z'+i,C.white,C.blue)}al(cl((t-23.8)*4),()=>txt('Una por cada nivel del árbol',794,690,46,C.ink,{a:'left',ls:-1}));g.restore()}
  if(t>25){phone(330,545,pop(t,25.1)||.001,()=>{txt('incluido',0,90,44,C.ink);check(0,-40,70,pop(t,25.5),C.blue)});
    const k=pop(t,25.7);node(1120,590,2.7,C.green,{k,happy:true});for(let i=0;i<4;i++){const kk=pop(t,26.4+i*.35);if(kk)slip(660+(i%2)*150,440+Math.floor(i/2)*190,.8*kk,'ABCD'[i],C.o,{sign:1});check(705+(i%2)*150,385+Math.floor(i/2)*190,22,pop(t,26.7+i*.35))}
    satoHop(t,26,26.7,[1850,GY],[1440,GY],160,260,{flip:true})}
}});
