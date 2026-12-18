(()=>{
const canvas=document.querySelector('.model canvas'),ctx=canvas.getContext('2d'),badge=document.querySelector('.pfp img'),pause=document.querySelector('#pause');
const motion=matchMedia('(prefers-reduced-motion:reduce)'),{cos,sin,PI,sqrt,max,min}=Math;
let stopped=motion.matches,visible=true,t=0,px=0,py=0,x=0,y=0,last=0,frame;
const N=400,layer=document.createElement('canvas');layer.width=layer.height=N;
const g=layer.getContext('2d',{willReadFrequently:true}),buffer=g.createImageData(N,N),dest=new Uint32Array(buffer.data.buffer),depth=new Float32Array(N*N);
let portrait,mesh=[],custom=false,accent='#7694ff',raw;
const clamp=v=>max(0,min(v,1));
function build(img){
 g.drawImage(img,0,0,N,N);
 const data=g.getImageData(0,0,N,N);portrait=new Uint32Array(data.data.buffer);
 const lime=(u,v)=>{const k=4*(u+v*N);return data.data[k+1]>180&&data.data[k+2]<140};
 custom=lime(68,237)&&lime(330,160)&&data.data[4*(194+149*N)]>90;
 accent=custom?'#c4fb3f':'#7694ff';mesh=[];
 // The portrait is a relief sculpt. Ellipsoids define the skull, curls, face,
 // jaw, ear, neck and shoulders. Different photos get a neutral convex surface.
 for(let j=0;j<=N;j+=5)for(let i=0;i<=N;i+=5){
 const dome=(u,v,w,h,d)=>d*sqrt(max(0,1-((i-u)/w)**2-((j-v)/h)**2));
 const hair=dome(202,128,103,86,65)+3*sin(i*.39)*sin(j*.43);
 const face=max(dome(216,146,78,89,83),dome(225,186,49,39,80),dome(148,171,26,26,70));
 const nose=dome(246,164,16,18,16),lips=dome(235,184,24,9,6);
 const upper=max(hair,face+nose+lips);
 const body=max(dome(193,256,47,84,48),dome(173,400,203,149,74),dome(145,302,103,70,64));
 const z=custom?max(upper,body):dome(200,200,220,220,64);
 const head=custom?clamp((upper-body)/32):0;
 mesh.push({i,j,z,head,torso:custom?clamp(body/50)*(1-head):0,X:0,Y:0,Z:0})
 }
}
// Scan-convert textured triangles with a depth buffer in software, including
// browsers without GPU acceleration.
function triangle(a,b,c){
 const dx=b.X-a.X,dy=b.Y-a.Y,ex=c.X-a.X,ey=c.Y-a.Y,D=dx*ey-dy*ex;
 if(D<.001)return;
 const x0=max(0,Math.ceil(min(a.X,b.X,c.X))),x1=min(399,max(a.X,b.X,c.X));
 const y0=max(0,Math.ceil(min(a.Y,b.Y,c.Y))),y1=min(399,max(a.Y,b.Y,c.Y));
 for(let v=y0;v<=y1;v++)for(let u=x0;u<=x1;u++){
 const m=((u-a.X)*ey-(v-a.Y)*ex)/D,n=((v-a.Y)*dx-(u-a.X)*dy)/D;
 if(m<-.0001||n<-.0001||m+n>1.0001)continue;
 const k=u+v*N,Z=a.Z+m*(b.Z-a.Z)+n*(c.Z-a.Z);
 if(Z<=depth[k])continue;
 depth[k]=Z;
 const U=min(399,(a.i+m*(b.i-a.i)+n*(c.i-a.i)+.5)|0),V=min(399,(a.j+m*(b.j-a.j)+n*(c.j-a.j)+.5)|0);
 dest[k]=portrait[U+V*N]
 }
}
function render(){
 const yaw=x+.09*sin(t*.77),pitch=y+.038*sin(t*1.13);
 const C=cos(yaw),S=sin(yaw),A=cos(pitch),B=sin(pitch);
 for(const p of mesh){
 const X=p.i-200,Y=p.j-200,H=p.head,Z=p.z-22;
 const u=X*C+Z*S,v=Z*C-X*S,w=v*A+Y*B,k=1100/(1100-w+Z);
 p.X=200+u*k+H*3*sin(t*.8);
 p.Y=200+(Y*A-v*B)*k-(H*1.9+p.torso*3.2)*sin(1.8*t);p.Z=w
 }
 depth.fill(-Infinity);dest.fill(0);
 for(let j=0;j<80;j++)for(let i=0;i<80;i++){
 const k=j*81+i;triangle(mesh[k],mesh[k+1],mesh[k+81]);triangle(mesh[k+81],mesh[k+1],mesh[k+82])
 }
 g.putImageData(buffer,0,0)
}
function draw(){
 if(!canvas.width||(!portrait&&!raw))return;
 if(portrait)render();
 const scale=canvas.width/600;ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,600,600);
 ctx.translate(300,280+sin(t*1.6)*4);
 const circle=(radius)=>{ctx.beginPath();ctx.arc(0,0,radius,0,2*PI)};
 const glow=ctx.createRadialGradient(0,0,181,0,0,284);glow.addColorStop(0,accent+'38');glow.addColorStop(1,accent+'00');ctx.fillStyle=glow;circle(284);ctx.fill();
 ctx.save();circle(228);ctx.clip();ctx.fillStyle='#010202';ctx.fillRect(-230,-230,460,460);
 ctx.drawImage(portrait?layer:raw,-236,-236,472,472);ctx.restore();
 circle(229);ctx.strokeStyle=accent+'88';ctx.lineWidth=1.5;ctx.stroke();
 ctx.rotate(-.54+x*.34);
 for(let r of [245,257]){
 circle(r);ctx.strokeStyle=accent+'32';ctx.lineWidth=1;ctx.stroke();
 const a=(r===245?1:-1)*t*.33+r;
 ctx.beginPath();ctx.arc(0,0,r,a,a+.38);ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.stroke();
 ctx.save();ctx.translate(r*cos(a),r*sin(a));ctx.shadowColor=accent;ctx.shadowBlur=15;ctx.fillStyle=accent;circle(4);ctx.fill();ctx.restore()
 }
}
function loop(now){if(now-last>39){t+=Math.min(60,now-last)*.001;last=now;x+=(px-x)*.14;y+=(py-y)*.14;draw()}frame=requestAnimationFrame(loop)}
function update(){cancelAnimationFrame(frame);pause.textContent=stopped?'▷':'Ⅱ';pause.setAttribute('aria-label',stopped?'Play animation':'Pause animation');draw();if(!stopped&&visible&&!document.hidden)frame=requestAnimationFrame(loop)}
pause.onclick=()=>{stopped=!stopped;update();window.dispatchEvent(new CustomEvent('motionchange',{detail:stopped}))};
motion.onchange=()=>{stopped=motion.matches;update()};
canvas.onpointermove=e=>{px=(e.offsetX/canvas.clientWidth-.5)*.48;py=(e.offsetY/canvas.clientHeight-.5)*.28};
canvas.onpointerleave=canvas.onpointerup=()=>{px=py=0};
new ResizeObserver(()=>{canvas.width=canvas.height=Math.min(1080,canvas.clientWidth*devicePixelRatio);draw()}).observe(canvas);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(canvas);
const key='expatq.X.photo.v1',interval=3600000;
let checked=0,busy=false;
async function show(src,cors=true){
 const image=new Image();image.referrerPolicy='no-referrer';if(cors)image.crossOrigin='anonymous';
 let local; if(src.startsWith('https:')){const r=await fetch(src,{cache:'no-cache',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('X image unavailable');local=URL.createObjectURL(await r.blob())} image.src=local||src;try{await image.decode()}finally{if(local)URL.revokeObjectURL(local)}if(image.naturalWidth<48||image.naturalWidth!==image.naturalHeight)throw Error('Invalid portrait');
 if(cors){build(image);if(src.startsWith('https:'))try{localStorage.setItem(key,layer.toDataURL('image/jpeg',.96))}catch{}}
 else{raw=image;portrait=null}
 if(local)badge.src=layer.toDataURL('image/jpeg',.96);else badge.src=src;draw()
}
async function refresh(){
 if(busy||document.hidden||Date.now()-checked<interval)return;
 busy=true;checked=Date.now();
 for(const provider of ['x','twitter']){
 const src='https://unavatar.io/'+provider+'/ExpatQ3?fallback=false';
 try{await show(src);busy=false;return}catch{}
 }
 busy=false;checked=Date.now()-interval+300000
}
(async()=>{try{const prior=localStorage.getItem(key);if(prior?.startsWith('data:image/jpeg;'))await show(prior);else await show('profile.jpg')}catch{await show('profile.jpg',false)}refresh()})();
setInterval(refresh,60000);
document.addEventListener('visibilitychange',()=>{update();refresh()});update()
})();
