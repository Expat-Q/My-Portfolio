const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d+'"/></svg>';
const pages=[['graphics','Graphics'],['posts','Hackathon posts'],
 ['work','Projects','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['skills','Skills','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18'],
 ['experience','Experience','M3 7h18v14H3z M8 7V3h8v4M3 12q9 4 18 0M12 13v3'],
 ['achievements','Achievements','M6 3h12v5a6 6 0 0 1-12 0zM6 5H2q0 7 5 6M18 5h4q0 7-5 6M12 14v6M7 21h10'],
 ['lab','GitHub','M7 7a2.5 2.5 0 1 0-.1 0M7 7v10M7 22a2.5 2.5 0 1 0-.1 0M17 7a2.5 2.5 0 1 0-.1 0M17 7c0 8-10 3-10 10']
];
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>detail(original[+b.dataset.open]));
const search=$('#search'),query=search.querySelector('input');
function results(){
 const options=[['Case studies','VeilX Web3Central LocalStock ThesisLens',()=>navigateToSection('cases')],['Download résumé','cv resume',()=>document.querySelector('.cv').click()],['LocalStock simulator','demo',()=>navigateToSection('demo')],...pages.map(([id,name])=>[name,$('#'+id).textContent,()=>navigateToSection(id)]),...projects.map(([name,,,,desc,,stack],i)=>[name,desc+stack,()=>$('#projects').children[i].click()]),['Contact','email',()=>navigateToSection('contact')]];
 $('#results').replaceChildren();
 for(const [name,terms,fn] of options.sort(([a],[b])=>Number(b.toLowerCase().includes(query.value.toLowerCase()))-Number(a.toLowerCase().includes(query.value.toLowerCase()))).filter(([n,s])=>(n+' '+s).toLowerCase().includes(query.value.toLowerCase().trim()))){
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>{search.close();fn()};$('#results').append(b)}
 if(!$('#results').children.length)$('#results').textContent='No matches. Try Solana, AI or Web3.'
}
query.oninput=results;query.onkeydown=e=>{if(e.key==='Enter')$('#results button')?.click()};
$('#find').insertAdjacentHTML('afterbegin',icon('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6'));
$('#find').setAttribute('aria-label','Quick find');
$('#find').onclick=()=>{query.value='';results();search.showModal();query.focus()};
$('#dismiss').onclick=()=>search.close();
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!document.querySelector('dialog[open]'))$('#find').click()}});
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Africa/Lagos',hour:'2-digit',minute:'2-digit'});$('#localTime').textContent=$('time').textContent+' WAT'}
clock();setInterval(clock,15000);
const [stock,fx]=document.querySelectorAll('input[type=range]');
const pct=v=>(v>0?'+':'')+Number(v.toFixed(2))+'%';
function calc(){
 const s=+stock.value,f=+fx.value,r=s+f+s*f/100;
 stock.previousElementSibling.textContent=pct(s);fx.previousElementSibling.textContent=pct(f);
 $('#total').textContent=pct(r)+' in NGN';
 for(const [id,v] of [['usd',s],['ngn',r]])$('#'+id).setAttribute('d','M0 38L260 '+(38-34*v/Math.max(20,Math.abs(r),Math.abs(s))))
}
stock.oninput=fx.oninput=calc;$('#reset').onclick=()=>{stock.value=10;fx.value=15;calc()};calc();
const city=$('#city'),g=city.getContext('2d'),root=document.documentElement;
let night=root.dataset.theme==='dark',time=0,stop=matchMedia('(prefers-reduced-motion:reduce)').matches,drift=0;
const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
function line(x,y,u,v,c){let n=Math.max(Math.abs(u-x),Math.abs(v-y));for(let j=0;j<=n;j++)rect(x+(u-x)*j/n,y+(v-y)*j/n,1,1,c)}
const lagoon=$('#lagoon'), reflection=lagoon.getContext('2d');
let inView=false;new IntersectionObserver(([entry])=>inView=entry.isIntersecting).observe(lagoon);
function paint(){
 let seed=411;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const sky=night?['#191952','#51348e','#ed7199']:['#8075ee','#f6b0c4','#ffdf96'],water=night?'#35387f':'#8987df';
 const grad=g.createLinearGradient(0,0,0,110);sky.forEach((c,i)=>grad.addColorStop(i/2,c));rect(0,0,480,150,grad);
 for(let i=0;i<86;i++){const x=rnd()*480,y=rnd()*72;if(night)rect(x,y,1,1,i%4?'#dddafa':'#fff')}
 for(let y=-24;y<=24;y++){let d=Math.round(Math.sqrt(576-y*y));rect(283-d,61+y,2*d,1,night?'#f6f2ff':'#fff7bc')}
 for(let i=0;i<18;i++){
 const x=(rnd()*600+time*.12+drift+600)%600-70,y=rnd()*66+6;
 for(let j=0;j<7;j++){let h=2+Math.floor(rnd()*9);rect(x+j*7,y-h,12,h,night?'#7555a7':'#ffd1d3');rect(x+j*7,y-h,12,2,night?'#a37dce':'#fff0dc')}
 }
 for(let l=0;l<3;l++){
 const col=(night?['#6c518d','#413575','#222657']:['#c881ad','#8966af','#494582'])[l];
 for(let x=-12;x<490;){
 const w=5+Math.floor(rnd()*14),h=8+Math.floor((.35+Math.abs(x-270)/260)*(rnd()*63+8)),y=111-h+l*7;
 const offset=(2-l)*drift*.5;
 rect(x+offset,y,w,112-y,col);rect(x+offset,y,3,112-y,night?'#61498a':'#dc8db4');
 if(rnd()<.5){rect(x+3+offset,y-4,w-5,4,col);rect(x+4+offset,y-10,1,8,col)}
 for(let a=4;a<w-1;a+=4)for(let b=y+4;b<109;b+=5)if(rnd()>.54)rect(x+a+offset,b,2,2,rnd()<.5?'#ffce99':'#a5a8ff');
 x+=w+1
 }}
 rect(0,111,480,39,water);
 for(let i=0;i<405;i++){const x=rnd()*480;rect(x,111+rnd()*39,Math.ceil(rnd()*13),1,Math.abs(x-281)<rnd()*43?'#ffe8a6':rnd()>.5?'#ffafbd':night?'#544891':'#6863b3')}
 const ink=night?'#161943':'#39366f';
 for(const [x,h] of [[116,25],[368,12]]){
 for(let i=-100;i<=100;i+=10)line(x,h+6,x+i,99,night?'#afa7ed':'#fff0da');
 rect(x-2,h,5,124-h,ink);rect(x-2,h,1,108-h,'#ffad98');rect(x-6,118,13,6,ink);rect(x-1,h-2,2,2,'#ff6965')}
 rect(0,99,480,5,ink);rect(0,98,480,1,'#ffeda4');
 for(let i=0;i<10;i++)rect((i*49+time*1.5)%480,96,5,2,i%2?'#fa7868':'#fff9d1');
 for(let i=0;i<5;i++){let x=184+i*10+Math.sin(time*.02)*14,y=39+Math.sin(i)*6;line(x-3,y-2,x,y,ink);line(x,y,x+3,y-2,ink)}
 const boat=475-(time*.44)%520;rect(boat,134,23,3,ink);rect(boat+6,130,11,4,'#ffe5cd');rect(boat+10,126,2,4,ink);rect(boat+22,136,12,1,'#ffddc0');reflection.drawImage(city,0,0)
}
function theme(){
 root.dataset.theme=night?'dark':'light';
 const label=night?'Light mode':'Dark mode';
 $('#theme').innerHTML=icon(night?'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2':'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z');
 $('#theme').setAttribute('aria-label',label);paint()
}
$('#theme').onclick=()=>{night=!night;theme();try{localStorage.setItem('expatq.theme',root.dataset.theme)}catch{}};
theme();window.addEventListener('motionchange',e=>stop=e.detail);
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',e=>stop=e.matches);
city.onpointermove=e=>{if(!stop)drift=6*(e.offsetX/city.clientWidth-.5)};
setInterval(()=>{if(!stop&&!document.hidden&&(inView||city.getBoundingClientRect().bottom>0)){time++;paint()}},85)
let page=0,keys=[];
function keypad(){
 const order=projects.slice();const pos=order.findIndex(p=>p[1]==='VeilX');if(pos>=0)order.unshift(...order.splice(pos,1));
 const count=Math.max(1,Math.ceil(order.length/6));page=(page+count)%count;
 $('#page').textContent=(page+1)+' / '+count;
 $('#prev').disabled=$('#next').disabled=count===1;
 keys=order.slice(page*6,page*6+6).map((p,i)=>{
 const [name,repo]=p,b=make('button','','key'),face=make('div');
 b.setAttribute('aria-label','Open '+name);b.setAttribute('aria-keyshortcuts',String(i+1));
 face.append(make('small',i+1),brand(repo),make('strong',repo==='thebeaks'?'The Beaks':name));b.append(face);
 b.onpointerenter=b.onfocus=()=>$('#status').textContent=name.toUpperCase().slice(0,19);
 b.onpointerleave=b.onblur=()=>$('#status').textContent='PROJECT SELECT';
 b.onclick=()=>{b.classList.add('pressed');setTimeout(()=>{b.classList.remove('pressed');if(!document.querySelector('dialog[open]'))detail(p)},130)};return b
 });
 $('.keys').replaceChildren(...keys);
 while($('.keys').children.length<6){const blank=make('div','','blank');blank.setAttribute('aria-hidden','true');$('.keys').append(blank)}
}
$('#prev').onclick=()=>{page--;keypad()};$('#next').onclick=()=>{page++;keypad()};keypad();
document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog[open]')||e.target.matches('input,textarea'))return;
 if(/^[1-6]$/.test(e.key))keys[+e.key-1]?.click()
});
$('.machine').onpointermove=e=>{
 if(stop||e.pointerType!=='mouse')return;
 const r=e.currentTarget.getBoundingClientRect();
 $('.pad').style.setProperty('--yaw',((e.clientX-r.left)/r.width-.5)*12+'deg');
 $('.pad').style.setProperty('--pitch',13-((e.clientY-r.top)/r.height-.5)*10+'deg')
};
$('.machine').onpointerleave=()=>$('.pad').removeAttribute('style');
