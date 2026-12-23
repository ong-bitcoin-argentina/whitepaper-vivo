/* Capítulos 1 a 4 */
const wipe=(t,a,d,c,x,y)=>{if(t>a)circ(x,y,1900*E.io(cl((t-a)/d)),c)};
const ruffle=(t,a,d=.5)=>t>a&&t<a+d?Math.sin((t-a)*40)*(1-(t-a)/d):0;
/* 1 · Introducción */
function bank(x,y,s,arm){at(x,y,s,0,()=>{poly([[-190,-300],[0,-400],[190,-300]],C.ink);rect(-190,-300,380,34,C.ink);circ(0,-338,20,C.o);
  for(const i of [-150,-60,30,120])rect(i,-266,34,206,C.ink);rect(-170,-266,340,206,'rgba(20,28,28,.18)');rect(-200,-60,400,60,C.ink);
  const bl=((T)%3.3)<.13?.1:1;for(const e of [-34,34]){g.save();g.translate(e,-172);g.scale(1,bl);circ(0,0,22,C.white);circ(0,0,10,C.ink);g.restore()}
  rr(-40,-124,80,14,7,C.ink)})}
function drawing(x,y,s,rot=0){at(x,y,s,rot,()=>{rect(-62,-46,124,92,C.white);rect(-52,-36,104,72,C.bluesoft);circ(24,-12,14,C.o);poly([[-52,36],[-18,-16],[14,36]],C.green);poly([[-6,36],[22,4],[52,36]],C.ink)})}
SC.push({t:'Introducción',end:28.6,bg:t=>t>14.6?C.o:C.cream,caps:[
[2.75,6.2,'Antes, todo pago por internet\npasaba por un *intermediario*.'],
[6.4,10,'Cobra comisión, pide tus datos\ny puede *revertir* el pago.'],
[10.2,13.6,'Si lo revierte, Lucía se queda\nsin plata y *sin su dibujo*.'],
[14.7,17.3,'Satoshi propuso otra cosa:\npagar *directo*, de persona a persona.'],
[17.5,21,'Cada pago queda en un *bloque*,\ny los bloques se apilan uno sobre otro.'],
[21.2,24.9,'Revertirlo exigiría más cómputo\nque *toda la red honesta* junta.'],
[25.1,28.5,'No hace falta confiar:\ncualquiera puede *verificar*.']],
draw(t){rect(0,0,W,H,C.cream);ground('#f0e2cc');
  if(t>14)wipe(t,14,.8,C.o,800,800);if(t>14.5)al(cl((t-14.5)/.2),()=>ground('#e56c00'));
  const b=tw(t,13.7,14.5,0,1,E.in);if(b<1){g.save();g.beginPath();g.rect(0,0,W,GY);g.clip();bank(800,GY+430*b,pop(t,.35,.6)||.001);g.restore()}
  const got=t>7.8&&t<10.9,sadL=t>11&&t<14.4,x1=tw(t,21,22,250,590),x2=1350;
  const push=t>22&&t<25,give=t>2.9&&t<3.9,cx=[x1-250,0];
  const c1=person(-200+E.out(cl(t/.8))*200+x1,GY,1,'ana',{look:.8,mood:push?'flat':t>10.9&&t<14.4?'smile':'smile',walk:t>21&&t<22?t*14:null,lean:push?.16:0,
     R:push?[735,560+ruffle(t%1,0,.4)*5]:t<3.4?[x1+125,540]:t>14.8&&t<15.9?[x1+130,560]:null,L:push?[735,625]:t>8.3&&t<14.5?[x1-90,690]:null});
  const l1=person(x2+200-E.out(cl((t-.15)/.8))*200,GY,1,'lucia',{look:-.8,mood:sadL?'sad':t>7.6?'smile':'flat',hop:t>16.7&&t<17.1?Math.sin((t-16.7)/.4*Math.PI)*36:0,
     L:t<7.2?[x2-110,565]:(got||t>16&&t<18)?[x2-120,520]:null});
  // primer pago, con comisión y reversa
  if(t<14.3){let p,r=50,bite=0,spin=0;
    if(t<3.4)p=[c1.r[0]+18,c1.r[1]-56];else if(t<4.4){p=arc(t,3.4,4.4,[393,484],[800,640],150);spin=t*7}else if(t<6.7)p=null;
    else if(t<7.8){p=arc(t,6.7,7.8,[800,640],[1212,464],150);spin=t*7;bite=1}else if(t<10.7){p=[l1.l[0]-10,l1.l[1]-56];bite=1}
    else if(t<12.1){p=arc(t,10.7,12.1,[1220,464],[340,460],-20);spin=t*9;bite=1}else{p=[x1+92,GY-118-58];bite=1}
    if(p)al(t<.6?0:cl(14.2-t,0,1)*5,()=>coin(p[0],p[1],r*pop(t,.6),{bite,spin}));
    // la comisión y los datos se quedan en el banco
    if(t>5.3&&t<14.3){const q=arc(t,6.5,7.1,[800,560],[800,515],0);al(cl((t-6.5)*4)*(1-b),()=>{at(q[0],GY-90+430*b,1,0,()=>{poly([[0,20],[-26,-40],[26,-40]],C.o);txt('comisión',0,72,42,C.o)})})}
    if(t>7.3&&t<8.6){const q=arc(t,7.3,8.4,[330,600],[720,640],110);al(cl((8.6-t)*5),()=>at(q[0],q[1],tw(t,7.8,8.5,1,.6),.1*Math.sin(t*6),()=>{rect(-66,-46,132,92,C.white);circ(-34,-8,16,C.ink);rr(-56,14,44,22,[16,16,0,0],C.ink);rect(4,-22,48,10,C.blue);rect(4,-2,48,10,C.blue);rect(4,18,30,10,C.blue)}))}
    // el dibujo entregado no vuelve
    if(t<7.2)drawing(l1.l[0]-8,l1.l[1]-44,pop(t,.9));else{const q=arc(t,7.2,8.4,[1222,520],[250,655],-160);drawing(q[0],q[1],1,Math.sin(t*5)*.06*cl(8.4-t))}
      }else{// pago directo
    if(t<14.6)drawing(250,655,tw(t,14.3,14.6,1,0));
    if(t>14.9){const spin=t>15.8&&t<17?t*7:0;const p=t<15.8?[x1+138,GY-300]:t<17?arc(t,15.8,17,[388,500],[1212,464],-60):[l1.l[0]-8,l1.l[1]-56];
      al(cl((18.2-t)*3),()=>coin(p[0],p[1],50*pop(t,14.9),{spin,c:C.ink,b:C.o,edge:'#000'}))}
    const wig=push?Math.sin(t*22)*3*cl((25-t)*2)*cl((t-22)*2):0;
    for(let i=0;i<4;i++){const a=17.7+i*.75;if(t<a)continue;const y=GY-66-i*134,yy=mix(-120,y,E.bounce(cl((t-a)/.6)));
      block(820+wig*(4-i)*.35,yy,130,i===0?C.ink:C.ink2,()=>{if(i===0)coin(0,2,40);else glyph(0,4,72,'b1'+i,C.ink,C.cream);});
      if(t>25.3+i*.25)check(890,yy-46,25,pop(t,25.3+i*.25))}
    if(t>25)satoHop(t,25,25.7,[1750,GY],[1070,GY],160,250,{flip:true});
  }}});

/* 2 · Transacciones */
SC.push({t:'Transacciones',end:28.2,bg:C.soft,caps:[
[2.75,6,'María tiene *una sola moneda*\ny quiere gastarla dos veces.'],
[6.2,9.8,'Firma un pago para Bruno.\nY otro, con la *misma moneda*, para Carla.'],
[10,13,'Las dos firmas son *válidas*.\nLa firma sola no alcanza.'],
[13.3,16.8,'Hace falta un orden público:\nlos pagos se anuncian *a toda la red*.'],
[17,20.4,'Un bloque incluye el pago A.\nEsa moneda *ya se gastó*.'],
[20.6,24.1,'El pago B intenta gastarla de nuevo:\n*ningún nodo honesto* lo acepta.'],
[24.3,28.1,'Por eso Carla no mira la firma.\nMira *la cadena*, y espera.']],
draw(t){rect(0,0,W,H,C.soft);ground('#fbd2a8');
  const down=tw(t,13.2,14,0,1,E.in);
  const b=person(230-(1-E.out(cl(t/.7)))*400,GY,1,'bruno',{look:.8,mood:t>18.6?'smile':'flat',hop:t>19.4&&t<19.8?Math.sin((t-19.4)/.4*Math.PI)*40:0,R:t>19?[340,500]:null});
  const cA=person(1370+(1-E.out(cl((t-.1)/.7)))*400,GY,1,'carla',{look:t>24.3?-.9:-.8,mood:t>21.8?'flat':'smile',L:[1278,640],R:[1330,640]});
  // paquete de Carla
  rect(1250,600,110,90,'#c58a4d');rect(1296,600,18,90,C.o);
  if(down<1){g.save();g.beginPath();g.rect(0,0,W,GY);g.clip();const sign=t>6.4&&t<9.4;
    const m=person(800,GY+480*down,1.12,'maria',{look:t<6?0:t<7.9?-.8:t<9.6?.8:Math.sin(t*3),mood:'smile',L:t<6.2?null:t<7.9?[690+Math.sin(t*20)*14,575]:[670,600],R:t<6.2?[990,460]:t>7.9&&t<9.5?[910+Math.sin(t*20)*14,575]:[930,600]});
    if(t<6.6)coin(962,420-Math.sin(t*2.6)*6,62*pop(t,.7)*tw(t,6.1,6.5,1,0,E.in),{spin:t<1.6?t*4:0});g.restore()}
  const nx=[440,620,800,980,1160];
  if(t>13.6)nx.forEach((x,i)=>{const k=pop(t,13.7+i*.1);const A=[0,1,3].includes(i);let c=C.ink2;if(t>15.3+i*.12)c=A?C.o:C.blue;if(t>18.6+Math.abs(i-2)*.14)c=C.o;
    node(x,700+(t>21.5&&t<22.2?ruffle(t,21.5,.7)*4:0),1.05,c,{k,happy:t>24.5})});
  if(t>13.9)for(let i=0;i<4;i++){const q=E.out(cl((t-14.1-i*.1)/.3));if(q>0)line(partial([nx[i]+74,696],[nx[i+1]-74,696],q),C.ink,8)}
  // papelitos firmados
  const sA=t<6.3?0:1,sB=t<7.9?0:1;
  if(sA){let p=arc(t,6.3,6.9,[720,600],[500,500],60),s=pop(t,6.3),r=-.06;if(t>13.9)p=arc(t,13.9,14.8,[500,500],[620,400],40);if(t>17.5){p=arc(t,17.5,18.2,[620,400],[800,470],60);s=tw(t,17.7,18.2,1,.55)}
    if(t<18.25)slip(p[0],p[1],s*1.15,'A',C.o,{rot:r,sign:cl((t-6.7)/1)});check(p[0]+66,p[1]-88,30,t<17.5?pop(t,10.2):0)}
  if(sB){let p=arc(t,7.9,8.5,[880,600],[1100,500],60),r=.06,gh=false;if(t>13.9)p=arc(t,13.9,14.8,[1100,500],[980,400],40);
    if(t>20.8){p=arc(t,20.8,21.4,[980,400],[890,440],20,E.in);if(t>21.4){gh=true;p=path(t,[[21.4,890,440],[21.9,1040,380],[23,1130,1050]]);r=.06+tw(t,21.4,23,0,1.6)}}
    slip(p[0],p[1],1.15*pop(t,7.9),'B',C.blue,{rot:r,sign:cl((t-8.3)/1),ghost:gh});check(p[0]+66,p[1]-88,30,t<20.8?pop(t,10.5):0);if(gh)cross(p[0]+50,p[1]-70,34,pop(t,21.4))}
  // anuncio a la red
  if(t>14.7&&t<16.2)nx.forEach((x,i)=>{const A=[0,1,3].includes(i),q=arc(t,14.75+i*.12,15.3+i*.12,A?[620,430]:[980,430],[x,690],0);if(t<15.32+i*.12)al(cl((t-14.75-i*.12)*8),()=>circ(q[0],q[1],15,A?C.o:C.blue))});
  // cadena
  if(t>17){const y=mix(-200,460,E.bounce(cl((t-17)/.6)));
    for(let i=1;i<3;i++){const a=25+(i-1)*.9;if(t>a){const k=pop(t,a);link(800+(i-1)*190+80,800+i*190-60,460,C.ink);block(800+i*190,460,150*k,C.ink2,()=>glyph(0,4,80*k,'c2'+i,C.ink,C.cream))}}
    block(800+(t>21.4&&t<21.8?ruffle(t,21.4,.4)*6:0),y,180,C.ink,()=>{if(t>18.2){const k=pop(t,18.15);slip(0,4,.78*k,'A',C.o,{sign:1})}});if(t>24.3)txt(['1 confirmación','2 confirmaciones','3 confirmaciones'][(t>25)+(t>25.9)],700,590,44,C.ink,{a:'left'})}
  if(t>18.7){const p=arc(t,18.7,19.4,[800,470],[348,440],120);coin(p[0],t>19.4?b.r[1]-58:p[1],46,{spin:t<19.4?t*8:0})}
}});

/* 3 · Servidor de sellado de tiempo */
SC.push({t:'Servidor de sellado de tiempo',end:28.1,bg:C.cream,caps:[
[2.75,6,'Cada bloque tiene una *huella*\ncalculada a partir de su contenido.'],
[6.2,10,'El bloque siguiente guarda adentro\nla huella *del anterior*.'],
[10.2,13.4,'Así queda fijado el orden:\ncada sello *refuerza* a los de antes.'],
[13.7,17.2,'Si alguien toca un dato viejo,\nsu huella *cambia por completo*.'],
[17.4,20.7,'Ya no coincide con la que guardó\nel siguiente. La trampa *se nota*.'],
[20.9,24.9,'Pero recalcular huellas es rápido:\nun falsificador *rehace todo* en segundos.'],
[25.1,28,'Falta que reescribir *cueste*.\nEso llega en el capítulo 4.']],
draw(t){rect(0,0,W,H,C.cream);ground('#f0e2cc');
  const L=['A','B','C','D'],S=290,xs=[230,610,990,1370],y=GY-S/2;
  const hacked=t>15,fix=i=>t>21.6+i*.45;
  const own=i=>{if(i===0||!hacked)return 'h'+i;if(i===1)return 'hx1';return fix(i)?'hx'+i:'h'+i};
  const prev=i=>{if(i===0)return 'h-';if(i===1)return 'h0';if(i===2)return fix(2)?'hx1':'h1';return fix(3)?'hx2':'h2'};
  for(let i=0;i<4;i++){const k=pop(t,.35+i*.18,.55);if(!k)continue;const broken=hacked&&i>=2&&t>17.5+(i-2)*.35&&!fix(i);
    const fall=i>=2?tw(t,17.7+(i-2)*.35,18.1+(i-2)*.35,0,1,E.bounce)*(1-tw(t,21.4+i*.45,21.75+i*.45)):0;
    if(i<3&&t>7.4+i*.9){const q=E.out(cl((t-7.4-i*.9)/.3)),bk=i===1&&t>17.5&&!fix(2)||i===2&&t>17.9&&!fix(3);if(!bk)line(partial([xs[i]+S/2,y+75],[xs[i+1]-S/2,y+75],q),C.ink,18);else{line([[xs[i]+S/2,y+75],[xs[i]+S/2+22,y+92]],C.red,18)}}
    const col=i===1&&hacked&&!(t>23.5)?C.red:broken?'#7d3a28':C.ink;
    at(xs[i]+S/2*(fall?1:0),GY,1,fall*.1,()=>{g.translate(fall?-S/2:0,-S/2);block(0,0,S,col,()=>{
      const flip=i===1&&t>14.6&&t<15.2?Math.abs(Math.cos((t-14.6)/.6*Math.PI)):1;
      g.save();g.scale(1,flip);txt(i===1&&t>14.9?'Z':L[i],0,-26,140,i===1&&t>14.9?(t>23.5?C.cream:C.cream):C.o);g.restore();
      const shake=i===1&&t>15&&t<15.8;
      if(t>3.2+i*.25){const gk=pop(t,3.2+i*.25);glyph(72,75,104*gk,shake?'r'+Math.floor(t*16):own(i),i===1&&hacked?C.red:i>=2&&fix(i)&&hacked?C.red:C.ink,C.white)}
      if(i>0&&t>7.4+(i-1)*.9)glyph(-72,75,104,prev(i),broken?C.red:i>=2&&hacked&&fix(i)?C.red:C.od,C.white);else if(i>0)rr(-124,23,104,104,12,'rgba(255,255,255,.12)');
    },{k})});
    if(i<3&&t>6.6+i*.9&&t<7.4+i*.9){const p=arc(t,6.6+i*.9,7.4+i*.9,[xs[i]+72,y+75],[xs[i+1]-72,y+75],60);glyph(p[0],p[1],104,'h'+i,C.od,C.white)}
    if(i>=2&&broken)cross(xs[i]-72,y+10,28,pop(t,17.5+(i-2)*.35));
  }
  // el falsificador entra y cambia el dato de un pisotón
  if(t>13.5&&t<=21){const x=path(t,[[13.5,-150],[14.4,610]])[0],hp=t>14.4&&t<14.9?Math.sin((t-14.4)/.5*Math.PI)*60:0;person(x,GY-S,.62,'forger',{look:t>17.5?.8:.2,mood:t>18&&t<20.6?'o':'smile',walk:t<14.4?t*14:null,hop:hp})}
  // Sato camina sobre los bloques
  const top=GY-S;if(t>10&&t<13.95){const st=[[10.1,-200,230],[11,230,610],[11.8,610,990],[12.6,990,1370],[13.4,1370,1850]];let c=st[0];for(const q of st)if(t>=q[0])c=q;const p=arc(t,c[0],c[0]+.55,[c[1],top],[c[2],top],110,E.lin);const l=t-c[0]-.55;sato(p[0],p[1],250,{sq:l>0?.14*Math.exp(-l*9)*Math.cos(l*22):0})}
  if(t>21&&t<25.4){const x=path(t,[[21,610],[22.4,610],[22.8,990],[23.1,990],[23.5,1370],[24.4,1370],[25.1,1800]])[0];person(x,top,.62,'forger',{look:.6,mood:'smile',walk:t*16,hop:Math.abs(Math.sin(t*8))*8,R:[x+70,top-60+Math.sin(t*30)*16]})}
  if(t>25.1){satoHop(t,25.2,25.9,[-250,top],[230,top],140,250);const k=pop(t,26);}
}});

/* 4 · Prueba de trabajo. Los hashes son SHA-256 reales de "Whitepaper Vivo, bloque 4, nonce N" */
function heap(n){for(let i=0;i<n;i++){const row=Math.floor(Math.sqrt(i*.9)),a=rnd(i),x=1330+(rnd(i+50)-.5)*(420-Math.min(300,i*1.2)),y=GY-14-Math.min(230,i*.72)*rnd(i+90);at(x,y,1,a*3,()=>{poly([[-26,-14],[0,-26],[24,-12],[28,12],[4,26],[-24,16]],i%3?'#e6dccb':C.white)})}}
SC.push({t:'Prueba de trabajo',end:29.7,bg:C.night,caps:[
[2.75,6.1,'Para sumar un bloque hay que ganar\nun *sorteo* que se juega con cómputo.'],
[6.3,9.9,'Se prueba un número y sale una huella.\nGana si empieza con *suficientes ceros*.'],
[10.1,14,'No hay atajo: probar, probar\ny *volver a probar*.'],
[14.4,17.7,'¡Salió! Encontrarlo llevó\n*2.767 intentos*.'],
[17.9,21,'Comprobarlo lleva *uno solo*,\ny lo puede hacer cualquiera.'],
[21.3,25.3,'Cambiar un bloque viejo obliga a rehacer\nsu trabajo y el de *todos los que siguen*.'],
[25.5,29.6,'Y mientras tanto, la red honesta\n*sigue avanzando*.']],
draw(t){rect(0,0,W,H,C.night);ground(C.nightG);
  if(t<21.4){const ox=-tw(t,20.9,21.4,0,1700,E.in);g.save();g.translate(ox,0);
    // cuántos intentos van
    let n;const slow=[6.4,7.3,8.2,9.1];if(t<6.4)n=0;else if(t<10)n=slow.filter(a=>t>=a).length-1;else if(t<14.2)n=Math.floor(tw(t,10,14.2,4,2766,x=>Math.pow(x,1.7)));else n=2766;
    const won=t>=14.2,h=hashAt(n);
    g.save();g.translate(tw(t,17.2,17.8,0,700,E.in),0);heap(t<7.1?0:t<10?slow.filter(a=>t>a+.7).length:Math.floor(tw(t,10,14.2,4,300,E.lin)));g.restore();
    const jit=t>10&&!won?(rnd(Math.floor(t*30))-.5)*8:0,mk=pop(t,.3,.6)||.001;
    at(730+jit,GY,mk,0,()=>{rr(-370,-470,740,470,[120,0,0,0],C.ink);rect(-370,-60,740,60,'#0c1313');
      rr(-310,-390,620,150,[40,0,0,0],'#2b3838');
      g.font='700 82px JB';const s=h.slice(0,11),cw=g.measureText('0').width,x0=-cw*11/2;for(let j=0;j<11;j++){const z=/^0+/.exec(s);const lead=z&&j<z[0].length;txt(s[j],x0+j*cw+cw/2,-286,82,lead?C.o:won?C.cream:'#9fb0ae',{f:'JB'})}
      txt('número',-300,-170,42,'#9fb0ae',{a:'left'});txt(n.toLocaleString('es-AR').replace(/^(\d)(\d{3})$/,'$1.$2'),300,-160,76,won?C.o:C.cream,{a:'right',f:'JB'});
      // luces
      for(let i=0;i<9;i++)circ(-296+i*74,-105,13,won?(Math.floor(t*8+i)%2?C.o:'#ffb36b'):(Math.floor(t*(t>10?20:4))%9===i&&t>6?C.o:'#3b4a49'));
      // palanca
      const pull=won?0:t<6.3?0:t<10?Math.max(0,Math.sin(((t-6.4)%.9)/.9*Math.PI)):Math.abs(Math.sin(t*13));const a=-1.1+pull*1.2;line([[-370,-200],[-370-Math.cos(a)*110,-200+Math.sin(a)*110]],C.grey,18);circ(-370-Math.cos(a)*110,-200+Math.sin(a)*110,27,C.o);lever=[730+jit-370-Math.cos(a)*110,GY-200+Math.sin(a)*110]});
    if(t>6.3&&t<14.2)for(const a of slow)if(t>a+.35&&t<a+1)cross(1065,GY-405,36,pop(t,a+.35));
    if(t>7&&t<14.2){const f=t<10?.9:.12,k=((t-6.4)%f)/f;const p=arc(k,.3,1,[1080,520],[1330,740],90,E.lin);if(k>.3)at(p[0],p[1],1,k*6,()=>poly([[-26,-14],[0,-26],[24,-12],[28,12],[4,26],[-24,16]],C.white))}
    person(190,GY,1,'miner',{look:.8,mood:won?'smile':t>10?'flat':'smile',R:t<18?lever:null,hop:won&&t<15.6?Math.abs(Math.sin((t-14.2)*7))*34:0,top:C.blue});
    if(won){for(let i=0;i<22;i++){const q=t-14.2,a=rnd(i)*6.28;if(q<1.1)al(1-q/1.1,()=>at(730+Math.cos(a)*q*(400+rnd(i+9)*420),420+Math.sin(a)*q*300+q*q*260,1,q*6+i,()=>rect(-12,-12,24,24,i%2?C.o:C.cream)))}}
    if(t>17.7){satoHop(t,17.8,18.5,[1850,GY],[1320,GY],170,330,{flip:true});check(1070,GY-470,64,pop(t,19));if(t>18.6&&t<19.4){}}
    g.restore()}
  else{const q=t-21.4;// carrera de cadenas
    const cam=tw(t,25.4,29.4,0,400,E.io);g.save();g.translate(-cam,0);const S=120,D=165,y1=430,y2=680;
    const nH=t<25?6:6+Math.floor((t-25)/.8)+1,al2=pop;
    for(let i=0;i<Math.min(nH,11);i++){const a=i<6?21.5+i*.09:25+(i-6)*.8,k=pop(t,a);if(!k)continue;const x=170+i*D;if(i)link(x-D+S/2,x-S/2,y1,C.o,12);block(x,y1,S*k,i===1&&false?C.red:C.o,()=>{glyph(0,3,64*k,'p'+i,C.ink,C.soft)})}
    const nA=[22.3,24,27.2];if(t>22.2){line(partial([170+30,y1+S/2+6],[170+D-S/2-6,y2],E.out(cl((t-22.2)/.4))),C.red,12);
      nA.forEach((a,i)=>{const x=170+(i+1)*D,work=cl((t-a)/(i===0?1.5:i===1?2.8:2.6));if(t<a)return;if(i)link(x-D+S/2,x-S/2,y2,C.red,12);rr(x-S/2,y2-S/2,S,S,[38,0,0,0],'#2b1a16',C.red,6);g.save();g.beginPath();g.rect(x-S/2,y2+S/2-S*work,S,S*work);g.clip();rr(x-S/2,y2-S/2,S,S,[38,0,0,0],C.red);g.restore();if(work>=1)glyph(x,y2+3,64,'q'+i,C.ink,C.soft)});
      const cur=nA.filter(a=>t>=a).length;const x=170+cur*D;const px=path(t,[[22.2,170+D*1],[23.8,170+D],[24.1,170+D*2],[27,170+D*2],[27.3,170+D*3]])[0];
      person(px+125,GY,.62,'forger',{look:-.6,mood:'flat',L:[px+60,GY-130+Math.sin(t*26)*30],R:[px+70,GY-150-Math.sin(t*26)*30]})}
    al(cl((t-21.8)*3),()=>{txt('red honesta',110+cam,y1-86,44,'#ffb066',{a:'left'})});al(cl((t-23)*3),()=>txt('atacante',110+cam,y2+S/2+46,44,'#ffc2ad',{a:'left'}));
    g.restore()}
}});
let lever=[250,520];
