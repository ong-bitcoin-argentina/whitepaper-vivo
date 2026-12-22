/* Capítulos 9 a 12 */
/* 9 · Combinando y dividiendo valor. El área de cada moneda es proporcional a su monto. */
const RAD=v=>Math.sqrt(v/50000)*92, MIL=v=>v.toString().replace(/\B(?=(\d{3})+$)/g,'.');
SC.push({t:'Combinando y dividiendo valor',end:28,bg:C.blue,caps:[
[2.75,6,'Tu billetera tiene tres monedas\ny querés pagar *70.000 sats*.'],
[6.2,9.4,'Ninguna alcanza sola,\nasí que *juntás dos*.'],
[9.6,12.7,'Se gastan *enteras*:\nno se les puede cortar un pedacito.'],
[12.9,16.6,'Salen dos nuevas: una para el comercio\ny otra para vos, que es *el vuelto*.'],
[16.8,20,'Faltan 500 sats. No es un error:\nes *la comisión* del minero.'],
[20.2,23.8,'Todo lo que entra tiene que salir:\n*pago + vuelto + comisión*.'],
[24,27.9,'Si te olvidás del vuelto, lo que sobra\nse va *entero* como comisión.']],
draw(t){rect(0,0,W,H,C.blue);ground('#0f8fd0');
  if(t<20.4){const ox=-tw(t,19.9,20.4,0,1700,E.in);g.save();g.translate(ox,0);
  const cm=[30000,50000,15000],hx=[250,500,730],pot=[1015,GY];
  // monedas de la billetera
  const lab=(v,x,y,r)=>txt(MIL(v),x,y+r+52,46,C.ink);
  const fill=tw(t,7.6,9.2,0,.45)+tw(t,8.6,9.4,0,.4)-tw(t,13.2,14,0,.62,E.io)-tw(t,14.1,14.7,0,.17,E.io)-tw(t,17,17.6,0,.06,E.io);
  // olla
  const wob=t>9.6&&t<13?Math.sin(t*22)*3:0,pk=pop(t,.5)||.001,mv=tw(t,6.1,6.8,300,0)-tw(t,12.7,13.3,0,260);const PX=pot[0]+mv+wob;
  const drop=(i,a)=>{const v=cm[i],r=RAD(v),y0=GY-r-70;if(t<a){const k=pop(t,.5+i*.15);coin(hx[i],y0-(t>5.7&&t<6.1?0:0)+Math.sin(t*2+i)*5,r*k);if(k>.9)lab(v,hx[i],y0,r)}else{const p=arc(t,a,a+.9,[hx[i],y0],[PX,GY-190],260,E.lin);if(t<a+.9)coin(p[0],p[1],r*tw(t,a+.6,a+.9,1,.6),{spin:t*4})}};
  g.save();if(t<20.4){drop(0,6.8);drop(1,7.7);
    const go=tw(t,8.8,9.5);al(1-go*.0,()=>{const x=mix(hx[2],150,tw(t,9.2,9.9)),r=RAD(cm[2]);const k=pop(t,.8);coin(x,GY-r-70+Math.sin(t*2+2)*5,r*k,{});if(k>.9)lab(cm[2],x,GY-r-70,r)})}g.restore();
  at(PX,GY,pk,0,()=>{g.beginPath();g.moveTo(-170,-330);g.lineTo(170,-330);g.lineTo(170,-110);g.quadraticCurveTo(170,-20,80,-20);g.lineTo(-80,-20);g.quadraticCurveTo(-170,-20,-170,-110);g.closePath();g.fillStyle=C.ink;g.fill();
    g.save();g.beginPath();g.roundRect(-140,-310,280,260,[10,10,80,80]);g.clip();rect(-140,-310,280,260,'#2b3838');const h=260*cl(fill);if(h>1){g.beginPath();g.moveTo(-140,-50);for(let x=-140;x<=140;x+=10)g.lineTo(x,-50-h+Math.sin(x*.05+t*7)*7);g.lineTo(140,-50);g.closePath();g.fillStyle=C.o;g.fill()}g.restore();
    rect(-190,-346,380,26,C.ink);for(const x of [-110,70])rect(x,-30,40,30,C.ink);
    if(t>9.4&&t<13)al(vis(t,9.5,13),()=>txt('80.000',0,-140,78,C.white))});
  if(t>13.2){const out=(v,a,x,name,r0)=>{if(t<a)return;const r=r0||RAD(v),y=GY-r-70;const p=arc(t,a,a+.8,[PX,GY-260],[x,y],170,E.lin);coin(p[0],p[1],r*tw(t,a,a+.3,.4,1),{spin:t<a+.8?t*6:0});if(t>a+.8)al(cl((t-a-.8)*5),()=>{txt(MIL(v),x,y+r+52,46,C.ink)});if(name&&t>a+1)al(cl((t-a-1)*5),()=>txt(name,x,y-r-26,46,C.white))};
    out(70000,13.4,1100,'pago');out(9500,14.3,1380,'vuelto');
    if(t>17){const a=17;const p=arc(t,a,a+.9,[PX,GY-260],[465,GY-330],110,E.lin);coin(p[0],p[1],t<a+.9?14:14,{});}
    if(t>16.9){const w=path(t,[[16.9,-150],[17.6,370]])[0];person(w,GY,.9,'miner',{look:.8,R:[465,GY-306],walk:t<17.6?t*14:null,top:C.green});al(cl((t-18)*4),()=>txt('500',465,GY-362,60,C.white))}}
  g.restore()}
  if(t>20.3){const x0=100,w=1400,y=465,h=170,k=E.out(cl((t-20.4)/.7)),u=w/80000,sp=tw(t,21.2,21.8),f=tw(t,24.6,25.6);
    al(k,()=>{txt('entran',x0,y-150,46,C.white,{a:'left'});txt('80.000',x0+185,y-150,60,C.ink,{a:'left'})});rect(x0,y-125,w*k,54,C.ink);
    if(sp>0){const gp=10*sp,p=70000*u,v=9500*u,fe=Math.max(12,500*u);const ff=mix(fe,v+fe+gp,f);
      al(sp,()=>{rr(x0,y,p-gp,h,[54,0,0,0],C.o);txt('70.000 pago',x0+p/2,y+h/2+22,64,C.ink);
        if(f<1){rect(x0+p,y,Math.max(0,(v-gp)*(1-f)),h,C.white)}rect(x0+p+(v)*(1-f),y,ff-0,h,f>0?lerpC(C.ink,C.red,f):C.ink);
        const cx=x0+p+v/2;if(f<.5)al(1-f*2,()=>{txt('9.500',cx,y+h/2+16,48,C.ink);txt('vuelto',cx-20,y+h+62,46,C.white);line([[1500,y+h+10],[1500,y+h+96]],C.ink,6);txt('500 comisión',1510,y+h+142,46,C.ink,{a:'right'})});
        if(f>.5)al(f*2-1,()=>{txt('10.000',cx+4,y+h/2+16,46,C.white);txt('comisión',1510,y+h+62,46,C.ink,{a:'right'})})})}
    if(t>25.2)satoHop(t,25.3,26,[-250,GY],[330,GY],140,240)}
}});

/* 10 · Privacidad */
SC.push({t:'Privacidad',end:29,bg:C.night,caps:[
[2.75,6.2,'Un banco oculta tus pagos.\nBitcoin necesita que sean *públicos*.'],
[6.4,9.8,'Cualquiera ve cuánto y cuándo.\nLo que no figura es *quién*.'],
[10,13.5,'Sofía cobra siempre\nen *la misma dirección*.'],
[13.7,17.2,'Si alguien descubre que es suya,\nve *todos sus cobros*.'],
[17.4,21.1,'Por eso conviene usar una dirección\n*nueva* para cada pago.'],
[21.3,25.1,'Ojo: si gasta dos juntas, se deduce\nque son *de la misma persona*.'],
[25.3,28.9,'Bitcoin es *seudónimo*, no anónimo.\nLa privacidad se cuida.']],
draw(t){rect(0,0,W,H,C.night);ground(C.nightG);
  if(t<10.1){const o=-tw(t,9.6,10.1,0,1700,E.in);g.save();g.translate(o,0);const rows=[['12:04','0,05 BTC'],['12:09','1,20 BTC'],['12:15','0,31 BTC'],['12:22','0,08 BTC']];
    const k=pop(t,.2)||.001;if(t>2.6)at(800,520,k,0,()=>{rr(-430,-270,860,520,[80,0,0,0],C.white);
      rows.forEach((r,i)=>{const y=-180+i*122,s=t>3.8+i*.3?1:0;al(1,()=>{const hi=t>6.5&&Math.floor((t-6.5)*2.2)%4===i&&t<8.2;rr(-390,y-46,780,100,[26,0,0,0],hi?C.soft:C.cream);txt(r[0],-355,y+20,54,C.ink,{a:'left'});txt(r[1],-150,y+20,54,C.ink,{a:'left'});
        const q=t>7.6+i*.15?1.0+.18*Math.exp(-(t-7.6-i*.15)*5)*Math.sin((t-7.6)*20):1;at(310,y+4,q,0,()=>{rr(-40,-36,80,72,[22,0,0,0],C.ink);txt('?',0,20,56,C.o)})})})});
    // cortina del banco
    const c=tw(t,4,5.4);g.save();g.beginPath();g.rect(350,235,900,570);g.clip();for(const s of [-1,1])for(let j=0;j<4;j++){const w=117*(1-c*.86),x=800+s*(450-j*w);rect(s<0?x:x-w,235,w+1,570,j%2?'#a93613':C.red)}g.restore();if(c<1)rect(335,225,930,26,C.ink);else al(1-tw(t,5.4,5.8),()=>rect(335,225,930,26,C.ink));
    if(t<5.4&&c<.4)al(1-c*2.5,()=>{at(800,520,pop(t,.7),0,()=>{circ(0,0,74,C.ink);circ(0,-14,17,C.o);poly([[-10,-6],[10,-6],[18,36],[-18,36]],C.o)})});
    g.restore()}
  if(t>9.9){const o=tw(t,9.9,10.4,1700,0,E.out);g.save();g.translate(o,0);
    const two=t>17.5,pay=[380,520,660,800-0];const ys=[300,430,560,690],px=1330,ax=720;const names=['X','Y','Z','W'];
    const sx=230;const known=t>14.6&&!two,join=tw(t,21.7,22.5);
    const so=person(sx,GY,1,'sofia',{look:.8,mood:known||t>23&&t<25.2?'o':'smile',R:[sx+120,540]});
    const addr=i=>two?[ax,ys[i]]:[ax,495];
    const col=i=>{if(!two)return known?C.red:C.ink;if(t>24.0&&(i===1||i===2))return C.red;if(i===1&&t>23.2)return C.red;if(i===0&&t>19.7&&t<21.3)return C.red;return C.ink};
    // vínculos secretos (punteados): solo Sofía los conoce
    const m=two?tw(t,17.5,18.1,0,1):0;
    for(let i=0;i<4;i++){const y=two?mix(495,ys[i],m):495;const jy=i===1||i===2?mix(y,495,join*.2):y;
      const c1=col(i);line([[sx+150,540],[ax-60,jy]],c1===C.red&&(known||two)?'#ff9a7a':'#8fc0d6',7,c1===C.red?null:[4,16]);
      const kk=E.out(cl((t-10.6-i*.4)/.4));if(kk>0){const p=[px-150,ys[i]],q=[ax+60,jy];line(partial(p,q,kk),known&&t>15+i*.25||two&&c1===C.red?'#ff9a7a':'#cfe3ec',8);}
      const pk=pop(t,10.4+i*.4);if(pk)at(px,ys[i],pk,0,()=>{const hot=known&&t>15+i*.25||two&&c1===C.red;rr(-150,-46,300,92,[26,0,0,0],hot?C.red:C.white);txt(['0,02','0,15','0,40','0,07'][i]+' BTC',0,18,52,hot?C.white:C.ink)})}
    for(let i=3;i>=0;i--){const y=two?mix(495,ys[i],m):495;const jy=i===1||i===2?mix(y,495,join*.2):y;const kk=two?1:pop(t,10.2);if(kk)bubbleTag(ax,jy,1.35,two?names[i]:'X',col(i)===C.ink?C.o:C.red,col(i)===C.ink?C.ink:C.white,kk)}
    if(join>0)al(join,()=>{rr(ax-88,382,176,226,[40,0,0,0],null,C.white,9)});
    // lupa de quien observa
    if(t>13.8){const p=path(t,[[13.8,1000,1000],[14.5,ax,495],[15,ax,495],[17.3,ax,495],[17.9,1000,1000],[18.9,1000,1000],[19.6,ax,300],[21.2,ax,300],[21.8,1000,640],[22.8,1000,640],[23.2,ax,440],[23.7,ax,440],[24.1,ax,550],[25.1,ax,550],[25.7,1050,1050]]);magnifier(p[0],p[1],1.4,C.ink)}
    g.restore();
    if(t>25.2){const q=E.out(cl((t-25.2)/.6));}}
}});

/* 11 · Cálculos: probabilidades de la sección 11 del paper */
const PA=(q,z)=>{const p=1-q;if(q>=p)return 1;const l=z*q/p;let s=1;for(let k=0;k<=z;k++){let po=Math.exp(-l);for(let i=1;i<=k;i++)po*=l/i;s-=po*(1-Math.pow(q/p,z-k))}return s};
const PCT=v=>v>=.9995?'100%':(v*100).toFixed(v<.01?2:v<.1?1:1).replace('.',',')+'%';
SC.push({t:'Cálculos',end:29.6,bg:C.cream,caps:[
[2.75,6.3,'María pagó y quiere borrar ese pago.\nTiene el *10%* del poder de minado.'],
[6.5,10,'Mina en secreto otra cadena, y tiene que\n*alcanzar* a la honesta.'],
[10.2,13.2,'Si Bruno entrega con 1 bloque encima,\nMaría lo logra el *20,5%* de las veces.'],
[13.4,16.2,'Con 3 bloques encima,\nel *1,3%*.'],
[16.4,19.8,'Con 6, el *0,02%*.\nCada bloque más *multiplica* la seguridad.'],
[20,24.2,'Si María tuviera el *30%*, con 6\ntodavía lo lograría el 13,2%.'],
[24.4,29.5,'Y con la mitad o más, *no hay espera\nque alcance*: hace falta mayoría honesta.']],
draw(t){rect(0,0,W,H,C.cream);ground('#f0e2cc');
  const q=t<20.3?.1:t<24.6?tw(t,20.3,21.2,.1,.3):tw(t,24.6,25.8,.3,.5);
  if(t<10.1){const o=-tw(t,9.7,10.1,0,1700,E.in);g.save();g.translate(o,0);
    // barra de poder de minado
    if(t<6.5){const out=tw(t,6.1,6.5,0,-1700,E.in);g.save();g.translate(out,0);
      const mm=person(250,GY,1,'maria',{look:.8,mood:'smile',R:t>3?[375,560]:null});person(1390,GY,1,'bruno',{look:-.8,mood:'smile'});rect(1330,610,110,90,'#c58a4d');rect(1376,610,18,90,C.o);
      for(let i=0;i<10;i++){const k=pop(t,.5+i*.07);const x=520+(i%5)*150,y=400+Math.floor(i/5)*190;const me=i===5;node(x,y+(me&&t>3?-Math.abs(Math.sin(t*5))*12:0),1,me&&t>3?C.red:C.o,{k})}
      g.restore()}
    else{const S=130,D=175,y1=370,y2=640;const nh=Math.min(8,1+Math.floor((t-6.6)/.36));for(let i=0;i<nh;i++){const x=170+i*D,k=pop(t,6.6+i*.36);if(i)line([[x-D+S/2,y1],[x-S/2,y1]],C.ink,12);block(x,y1,S*k,i===1?C.ink:C.o,()=>{if(i===1)coin(0,2,40*k);else glyph(0,3,68*k,'f'+i,C.ink,C.white)})}
      if(t>7.1){line([[200,y1+S/2+6],[170+D-S/2-4,y2]],C.red,12);const k=pop(t,7.2);block(170+D,y2,S*k,C.red,()=>glyph(0,3,68*k,'s1',C.ink,C.white));
        if(t>8.6)line([[170+D+S/2,y2],[170+2*D-S/2,y2]],C.red,12);const wk=cl((t-8.6)/2.5);if(t>8.6){rr(170+2*D-S/2,y2-S/2,S,S,[41,0,0,0],'#f5d3c6',C.red,6);rect(170+2*D-S/2,y2+S/2-S*wk,S,S*wk,C.red)}
        person(170+2*D+(t<8.6?0:150),GY,.8,'maria',{look:-.6,mood:t>8.4?'flat':'smile',L:[170+(t<8.6?1:2)*D+80,660+Math.sin(t*24)*24]})}}
    g.restore()}
  else{const o=tw(t,10.1,10.6,1700,0,E.out);g.save();g.translate(o,0);
    const z=t<13.4?1:t<16.4?Math.min(3,1+Math.floor((t-13.4)/.45)+1):t<16.41?3:Math.min(6,3+Math.floor((t-16.4)/.45)+1);
    // bloques = confirmaciones
    const big=t>=24.6?1+Math.min(7,6+Math.floor((t-25.6)/.5)):z+1;const S=118,D=150;for(let i=0;i<Math.max(z+1,big);i++){const a=i===0?10.4:i===1?10.7:i<4?13.4+(i-2)*.45:i<7?16.4+(i-4)*.45:25.6+(i-7)*.5;const k=pop(t,a);if(!k)continue;const x=160+i*D;if(i)line([[x-D+S/2,710],[x-S/2,710]],C.ink,12);block(x,710,S*k,i?C.ink2:C.ink,()=>{if(i===0)coin(0,2,36*k);else glyph(0,3,62*k,'g'+i,C.ink,C.cream)})}
    // probabilidad grande y barra
    let P;if(t<13.4)P=PA(.1,1);else if(t<20.3)P=t<16.4?mix(PA(.1,Math.max(1,z-1)),PA(.1,z),E.out(cl(((t-13.4)%.45+(t-13.4>.9?1:0))/.4))):mix(PA(.1,Math.max(3,z-1)),PA(.1,z),E.out(cl(((t-16.4)%.45+(t-16.4>1.35?1:0))/.4)));else P=PA(q,6);
    if(t>24.6)P=q>=.4999?1:PA(q,6);
    const c=P>.1?C.red:P>.01?C.od:C.green;al(cl((t-10.5)*3),()=>{txt(PCT(P),84,440,190,c,{a:'left',ls:-8})});
    const bw=1400;rr(100,500,bw,64,[32,0,0,0],'#eadfcf');g.save();g.beginPath();g.roundRect(100,500,bw,64,[32,0,0,0]);g.clip();rect(100,500,Math.max(5,bw*P)*E.out(cl((t-10.7)/.6)),64,c);g.restore();
    al(cl((t-10.8)*3),()=>{txt('poder de minado de María: '+Math.round(q*100)+'%',1500,400,44,C.ink,{a:'right'});txt('chance de borrar el pago',1500,460,44,'#6b6257',{a:'right',w:600})});
    if(t>25)person(1500,GY+0,.55,'maria',{look:-.6,mood:'smile',hop:Math.abs(Math.sin(t*5))*24,R:[1556,612]});else if(t>16.8&&t<20)person(1500,GY,.55,'maria',{look:-.6,mood:'sad'});else if(t>21)person(1500,GY,.55,'maria',{look:-.6,mood:'flat'});
    g.restore()}
}});

/* 12 · Conclusión: ocho piezas arman a Sato */
const PZ=[[6,'*Firmas*: solo gasta\nquien tiene la clave.'],[7,'*Huellas encadenadas*:\nel pasado queda en orden.'],[0,'*Prueba de trabajo*:\nreescribir cuesta caro.'],[1,'*Red*: una sola historia,\nsin coordinador.'],[3,'*Incentivo*: conviene más\ncooperar que atacar.'],[5,'*Merkle*: comprobar\ncon muy pocos datos.'],[2,'*Entradas y salidas*:\njuntar, pagar y dar vuelto.'],[4,'*Claves nuevas*:\ncuidar la privacidad.']];
const ORD=[0,1,2,3,6,5,7,4];
SC.push({t:'Conclusión',end:28.2,bg:C.o,caps:[
[2.75,6,'Firmas, huellas, redes, Hashcash:\n*las piezas ya existían*.'],
...PZ.map((p,i)=>[6.2+i*1.85,6.2+(i+1)*1.85-.08,p[1]]),
[21.1,24.6,'Lo nuevo fue *cómo encajan*: dinero digital\nsin un tercero de confianza.'],
[24.8,28.1,'Son nueve páginas.\nAhora te toca *leerlas a vos*.']],
draw(t){rect(0,0,W,H,C.o);ground('#e56c00');
  const s=.64,OX=800,OY=GY,when=i=>6.3+PZ.findIndex(p=>p[0]===i)*1.85+.35;
  // lugares de espera, sin tocarse
  const HOME=[[610,335,-.05],[1450,350,.5],[1370,610,-.35],[860,755,-.05],[1120,370,0],[150,445,-.15],[830,560,.07],[310,620,.2]];
  const done=t>21.1,hop=done?[21.3,22.0,24.9].reduce((a,b)=>a+(t>b&&t<b+.55?Math.sin((t-b)/.55*Math.PI)*70:0),0):0;
  const land=[21.85,22.55,25.45].reduce((a,b)=>a+(t>b&&t<b+.5?.12*Math.exp(-(t-b)*9)*Math.cos((t-b)*22):0),0);
  const bl=done&&(T%2.6)<.13?.08:1;
  // silueta donde van a ir
  const sh=tw(t,5.9,6.3);if(sh>0&&!done)al(sh*.16,()=>at(OX,OY,s,0,()=>{g.translate(-960,-945.8);g.fillStyle=C.ink;SP.forEach((p,i)=>i!==4&&g.fill(p.d))}));
  const Q=ORD.map(i=>i);const fly=[],still=[];Q.forEach(i=>{const a=when(i);(t<a?still:t<a+.6?fly:[]).push?.(i)});
  // encastradas
  at(OX,OY-hop,[s*(1+land*.5),s*(1-land)],0,()=>{g.translate(-960,-945.8);Q.forEach(i=>{if(t>=when(i)+.6)satoPart(i,bl)})});
  for(const i of [...still,...fly]){const h=HOME[i],c=SATO_C[i],a=when(i),k=E.io(cl((t-a)/.6)),e=pop(t,.2+i*.09,.6);if(!e)continue;const fl=Math.sin(t*1.5+i*1.7)*8*(1-k);
    const sh2=t<2.6?0:0,small=t>6&&k<1?mix(1,1,k):1;let hx=h[0],hy=h[1];
    // cuando empieza el armado, las que esperan se corren a los bordes
    const w=tw(t,5.6,6.3);const EDGE=[[1400,330],[1500,760],[1440,560],[200,770],[1130,330],[150,330],[800,520],[130,560]];hx=mix(hx,EDGE[i][0],w);hy=mix(hy,EDGE[i][1],w);const sc=mix(1,i===4?1:.5,w);
    const ex=OX+(c[0]-960)*s,ey=OY+(c[1]-945.8)*s;const x=mix(hx,ex,k),y=mix(hy,ey,k)+fl-Math.sin(k*Math.PI)*60;const S2=s*mix(sc,1,k)*(i===4?mix(2,1,k):1)*e;
    at(x,y,S2,h[2]*(1-k),()=>{g.translate(-c[0],-c[1]);satoPart(i,1)})}
  // chispa al encajar
  Q.forEach(i=>{const q=(t-when(i)-.6)/.35;if(q>0&&q<1){const c=SATO_C[i],x=OX+(c[0]-960)*s,y=OY+(c[1]-945.8)*s;al(1-q,()=>{for(let a=0;a<8;a++){const r=60+q*90,A=a*Math.PI/4;line([[x+Math.cos(A)*r,y+Math.sin(A)*r],[x+Math.cos(A)*(r+26),y+Math.sin(A)*(r+26)]],C.white,9)}})}});
}});
