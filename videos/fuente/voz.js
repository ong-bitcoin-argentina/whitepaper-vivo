// Uso: node voz.js <cap>  -> out/capitulo-NN.mp4.  re-ritma el dibujo a la narración (voz/NN.mp3 + voz/NN.json con [ini,fin] por línea) y arma el mp4 con voz
const {chromium}=require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');
const V=__dirname+'/';(async()=>{const ch=process.argv[2],n=ch.padStart(2,'0'),i=+ch-1,W=JSON.parse(fs.readFileSync(V+'voz/'+n+'.json'));
const b=await chromium.launch();const mk=async()=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+V+'page.html');await p.evaluate(()=>ready);return p};
const p0=await mk();const caps=await p0.evaluate(i=>SC[i].caps.map(c=>[c[0],c[1]]),i),end=await p0.evaluate(i=>SC[i].end,i),dur=end+2.6;
if(caps.length!==W.length)throw Error('líneas '+W.length+' vs textos '+caps.length);
// Los cortes van en el silencio real del audio, no en los tiempos por palabra de ElevenLabs: esos se pasan
// y el final de una frase arrastra el comienzo de la siguiente (se oye repetido, como un tartamudeo).
W.forEach((w,k)=>{if(k&&w[0]-.08<W[k-1][1]+.12)throw Error('las frases '+k+' y '+(k+1)+' se pisan: cortar en el silencio')});
// K: [tiempo real, tiempo del dibujo]
const K=[[0,0],[caps[0][0],caps[0][0]]],at=[];let r=caps[0][0];
caps.forEach((c,k)=>{const nx=k+1<caps.length?caps[k+1][0]:end,len=nx-c[0],v=W[k][1]-W[k][0];at.push(r+.12);r+=Math.max(len,v+.55);K.push([r,nx])});K.push([r+2.6,dur]);
const map=x=>{for(let k=1;k<K.length;k++)if(x<=K[k][0]){const [a,b]=K[k-1],[c,d]=K[k];return b+(x-a)/(c-a)*(d-b)}return dur};
const N=Math.round((r+2.6)*30),dir='f'+n;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);fs.mkdirSync('out',{recursive:true});
console.log(n,'dura',(N/30).toFixed(1),'estirado',K.slice(1).map((k,j)=>((k[0]-K[j][0])/(k[1]-K[j][1])).toFixed(2)).join(' '));
let nxt=0;await Promise.all([0,1,2,3].map(async w=>{const p=w?await mk():p0;while(nxt<N){const a=nxt;nxt+=8;const ts=[];for(let k=a;k<Math.min(N,a+8);k++)ts.push(map(k/30));const us=await p.evaluate(([i,ts])=>ts.map(t=>frame(i,t,.95).slice(23)),[i,ts]);us.forEach((u,j)=>fs.writeFileSync(`${dir}/${String(a+j).padStart(5,'0')}.jpg`,Buffer.from(u,'base64')))}}));await b.close();
const fc=W.map((w,k)=>`[1:a]atrim=${Math.max(0,w[0]-.08)}:${w[1]+.12},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st=${(w[1]-w[0]+.12).toFixed(3)}:d=0.08,adelay=${Math.round(at[k]*1000-30)}:all=1[a${k}]`).join(';')+';'+W.map((_,k)=>`[a${k}]`).join('')+`amix=inputs=${W.length}:normalize=0,apad=whole_dur=${N/30},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[a]`;
execFileSync('ffmpeg',['-v','error','-y','-r','30','-i',dir+'/%05d.jpg','-i',V+'voz/'+n+'.mp3','-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','libx264','-preset','medium','-tune','animation','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-t',String(N/30),'-movflags','+faststart',`out/capitulo-${n}.mp4`],{stdio:'inherit'});fs.rmSync(dir,{recursive:true})})()
