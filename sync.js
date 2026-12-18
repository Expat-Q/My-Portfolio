(()=>{
const hour=3600000;
function cache(k,v){try{if(v)localStorage.setItem(k,JSON.stringify({time:Date.now(),data:v}));else return JSON.parse(localStorage.getItem(k))}catch{}}
async function json(url){const r=await fetch(url,{signal:AbortSignal.timeout(13000),cache:'no-cache'});if(!r.ok)throw Error(r.status);return r.json()}
async function repositories(){
 const all=[];
 for(let page=1;;page++){
 const list=await json('https://api.github.com/users/Expat-Q/repos?sort=pushed&per_page=100&page='+page);
 if(!Array.isArray(list))throw Error();
 for(const r of list)if(!r.private&&r.owner.login.toLowerCase()==='expat-q'&&!r.topics?.includes('portfolio-hidden')&&!/football|als[-_ ]?tech|fantasy|sport/i.test(r.name+' '+(r.description||''))){
 all.push({name:r.name,language:r.language,date:r.pushed_at.slice(0,10),description:r.description,fork:r.fork,branch:r.default_branch,archived:r.archived})}
 if(list.length<100)break
 }
 if(!all.length)throw Error();return all
}
function render(rows){
 const extra=rows.filter(r=>!original.some(p=>p[1].toLowerCase()===r.name.toLowerCase()));
 projects.splice(0,Infinity,...original.filter(p=>rows.some(r=>r.name.toLowerCase()===p[1].toLowerCase())),...extra.map(r=>[r.name,r.name,'','',r.description||'Public GitHub project',r.description||'Explore the source and README on GitHub.',r.language||'GitHub']));
 $('#repos').replaceChildren(...rows.map(r=>{
 const a=link('',gh+encodeURIComponent(r.name),'row');
 a.append(brand(r.name),make('strong',r.name),make('small',[r.archived?'Archived':r.fork?'Fork':'',r.language,r.date].filter(Boolean).join(' · ')));return a
 }));
 library();keypad();
 for(const r of extra){
 const img=new Image(),base='https://raw.githubusercontent.com/Expat-Q/'+encodeURIComponent(r.name)+'/'+encodeURIComponent(r.branch)+'/';
 const paths=['public/logo.png','public/logo.jpg','logo.png','public/favicon.ico'];
 img.onload=()=>{logos[r.name]=img.src;document.querySelectorAll('.mark').forEach(el=>{if(el.dataset.repo===r.name)el.replaceWith(brand(r.name))})};
 img.onerror=()=>{if(paths.length)img.src=base+paths.shift()};img.src=base+paths.shift()
 }
}
async function calendar(){
 const data=await json('https://github-contributions-api.jogruber.de/v4/Expat-Q?y=last');
 const days=data.contributions.filter(d=>Number.isInteger(d.count)&&/^\d{4}-\d\d-\d\d$/.test(d.date)).slice(-365);
 if(!days.length)throw Error();return days
}
function graph(days){
 const label=make('strong',days.reduce((s,d)=>s+d.count,0).toLocaleString()+' contributions');
 const grid=make('div','','heat'),scroll=make('div','','scroll'),info=make('p',days[0].date+' — '+days.at(-1).date);
 for(const d of days){const b=make('button');b.tabIndex=-1;b.style.setProperty('--level',d.count?Math.min(100,24+19*d.level)+'%':'0%');b.title=d.date+' · '+d.count+' contributions';b.setAttribute('aria-label',b.title);b.onmouseenter=b.onfocus=b.onclick=()=>info.textContent=b.title;grid.append(b)}
 grid.firstChild.tabIndex=0;grid.onkeydown=e=>{const step={ArrowRight:7,ArrowLeft:-7,ArrowUp:-1,ArrowDown:1}[e.key];if(!step)return;e.preventDefault();const target=grid.children[Array.from(grid.children).indexOf(e.target)+step];if(target){e.target.tabIndex=-1;target.tabIndex=0;target.focus()}};grid.firstChild.style.gridRowStart=1+new Date(days[0].date).getUTCDay();
 scroll.append(grid);$('#calendar').replaceChildren(label,info,scroll);scroll.scrollLeft=scroll.scrollWidth;
}
async function update(key,read,paint,target){
 const old=cache(key),stamp=make('small','','stamp');
 function display(value,time){paint(value);stamp.textContent='Updated '+new Date(time).toLocaleString();target.append(stamp)}
 if(old){display(old.data,old.time);if(Date.now()-old.time<hour)return}
 try{const data=await read();cache(key,data);display(data,Date.now())}
 catch{if(old)stamp.textContent+=' · Cached';else if(key==='eq.repos.v3')$('#repoNote').firstChild.textContent='Saved repository list from ';else{const img=new Image();img.alt='Expat-Q GitHub contribution calendar';img.src='https://ghchart.rshah.org/7651cd/Expat-Q';img.onload=()=>target.prepend(img)}}
}
render(original.map(p=>({name:p[1]})));
function refresh(){update('eq.repos.v3',repositories,render,$('#repoNote'));update('eq.calendar.v3',calendar,graph,$('#calendar'))}
refresh();setInterval(refresh,hour)
})();
