// Uso: node render.js 1 2 ... 12  -> out/capitulo-NN.mp4 y .jpg. Necesita Playwright (Chromium) y ffmpeg.
const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{fs.mkdirSync('out',{recursive:true});const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/page.html');await p.evaluate(()=>ready);
for(const ch of process.argv.slice(2)){const i=+ch-1,n=String(ch).padStart(2,'0');const N=Math.round(await p.evaluate(i=>DUR(i),i)*30);
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-threads','1','-c:v','libx264','-preset','medium','-tune','animation','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart','out/capitulo-'+n+'.mp4'],{stdio:['pipe','inherit','inherit']});
for(let k=0;k<N;k+=6){const us=await p.evaluate(([i,k,m])=>{const o=[];for(let j=k;j<m;j++)o.push(frame(i,j/30,.95).slice(23));return o},[i,k,Math.min(N,k+6)]);for(const u of us)if(!f.stdin.write(Buffer.from(u,'base64')))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r));
fs.writeFileSync('out/capitulo-'+n+'.jpg',Buffer.from((await p.evaluate(i=>{drawFrame(ctx,i,1.8);const d=document.createElement('canvas');d.width=1280;d.height=720;const x=d.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,1280,720);return d.toDataURL('image/jpeg',.88)},i)).split(',')[1],'base64'));console.log(ch,N)}
await b.close()})()
