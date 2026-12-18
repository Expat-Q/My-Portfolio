const projects=[
['Web3Central','web3central','web3central.pro','web3','A directory for discovering and comparing Web3 apps.','I founded Web3Central to help people evaluate unfamiliar protocols. The directory brings app discovery, on-chain activity and educational resources into one interface.','Next.js • Tailwind CSS • Web3'],
['LocalStock','LocalStock','local-stock.vercel.app','LocalStock','US stock returns measured in your own currency.','I built parallel price charts to separate changes in the price of a stock from changes in the exchange rate. The statement view makes the underlying price data inspectable.','Solana • CoinGecko • TypeScript','2131739596434411968'],
['CapDesk','capdesk','capdesk.expatq.lol','capdesk','An agent for recurring stock purchases with spending limits.','The challenge was giving an agent enough permission to automate a purchase while keeping the user in control. The dashboard pairs trading rules with a scoped vault and execution limits.','Solana • Jupiter • CoinGecko'],
['LateGuard','lateguard','lateguard.vercel.app','lateguard','Invoice payments with escrow and dispute handling.','LateGuard tracks the journey from invoice to settlement. The payment flow handles overdue invoices, escrow and a dispute window so both parties can see what happens next.','Solana • USDC • Escrow'],
['ThesisLens','ThesisLens','thesislens.expatq.lol','','A second check for AI math and academic citations.','I built a workflow that compares two independent solutions, flags missing steps and checks calculations and units with Math.js. For citations, it checks the claim against available abstract text.','Next.js • Math.js • OpenAlex','2133830967924076884'],
['The Beaks Puzzle','thebeaks','thebeaks-puzzle.vercel.app','','An interactive browser puzzle for an NFT community.','I turned community artwork into a sequence of puzzles with increasing difficulty. Players reconstruct the artwork as they progress through the game.','JavaScript • Browser games']
];
const $=s=>document.querySelector(s), gh='https://github.com/Expat-Q/', modal=$('#detail');
$('#close').onclick=()=>modal.close();
$('#year').textContent=new Date().getFullYear();
let copyTimeout;
$('#copy').onclick=async ()=>{
 const email=$('#email'), status=$('#copied');
 clearTimeout(copyTimeout);
 try{await navigator.clipboard.writeText(email.textContent);status.textContent='Copied!'}
 catch{const range=document.createRange();range.selectNodeContents(email);getSelection().removeAllRanges();getSelection().addRange(range);status.textContent='Email selected · Copy manually'}
 copyTimeout=setTimeout(()=>status.textContent='',3200)
};
projects.push(
['VeilX','VeilX','veilxapp.onrender.com','','Private payments for creators and merchants.','I founded VeilX to let people send tips, collect payment requests and share PayLinks using Zcash. The goal is to keep the relationship between sender and recipient private.','Founder · Zcash · Rust · WebAssembly'],
['Veil Agent','VeilX-Agent-','veilx-agent.onrender.com','','A social finance copilot for cross-chain tasks.','An agent interface for financial actions across networks. The walkthrough shows how natural-language requests connect to protocol integrations.','Agents · Web3'],
['NexPlay','NexPlay','','','Competitive games for Web3 communities.','An arena for multiplayer competition with tournament prize escrow and verifiable game logic.','Gaming · X Layer'],
['Attestra','Attestra','attestra-pi.vercel.app','','An AI verification agent on Celo.','Attestra compares independent AI assessments and records verification results on Celo.','Celo · AI'],
['Equilibria','equlibria','','','A shared vault for couples.','A way to plan joint savings while keeping individual finances private.','Web3 · Privacy'],
['Billions Agent','Billions-Agent','','','An automated content planner for Web3Central.','Generates a seven-day publishing schedule using on-chain data.','AI · Automation'],
['AUF','Adepoju-Umar-Faruk-AUF-Organisation','auforg.vercel.app','','A public website for a client organization.','A client build bringing together a public profile, updates and campaign materials.','Client work · Frontend'],
['ExpatQ','My-Portfolio','www.expatq.lol','','My interactive developer portfolio.','I built a 3D project selector, animated skyline and live GitHub activity feed with keyboard controls and reduced-motion support.','JavaScript • CSS • Canvas'],
['Avail Light','avail-light','','','Light client for the Avail blockchain.','A copy of the Avail project in my GitHub account. Original project by the Avail team.','Upstream project'],
['ChatGPT','chatgpt','','','My learning repository for working with ChatGPT.','A collection for exploring ChatGPT and developing project ideas.','Learning']
);
const posts=[
['ThesisLens','ExpatQ3','2133830967924076884','Zura Hack · Academic verification'],
['LocalStock','ExpatQ3','2131739596434411968','CoinGecko · Local currency returns'],
['VeilX','VeilXapp','2114684393386094652','Private payments on Zcash'],
['VeilX-Agent-','VeilXapp','2121181684192174228','Social finance agent walkthrough'],
['Attestra','attestra_','2126877160677810490','AI verification on Celo'],
['capdesk','Zanny_Q','2132117113825300552','Trading automation and spending limits'],
['lateguard','aia_mascot55','2132852277941518459','Invoice escrow demonstration']
];
const recognition={
 VeilX:[['zkSNARKs announcement','https://x.com/zksnarks_/status/2127450421719654694'],['VeilX team post','https://x.com/VeilXapp/status/2127498697151778856']],
 thebeaks:[['My puzzle entry','https://x.com/ExpatQ3/status/2056048595199987823'],['Whitelist announcement','https://x.com/ExpatQ3/status/2058826464653389996']]
};
function recognitionLinks(repo,container){
 for(const [label,url] of recognition[repo]||[])container.append(link(label,url))
}
const original=projects.slice(),logos={},fallback={chatgpt:'CG','avail-light':'AV','Billions-Agent':'BA'};
for(const [,repo] of original)if(!fallback[repo])logos[repo]='logos-'+repo+(['LocalStock','equlibria','My-Portfolio'].includes(repo)?'.svg':'.png');
function make(tag,txt='',cls=''){const el=document.createElement(tag);el.textContent=txt;el.className=cls;return el}
function link(txt,url,cls=''){const el=make('a',txt,cls);el.href=url;return el}
function brand(repo){
 const mark=make('span',fallback[repo]||repo.slice(0,2).toUpperCase(),'mark');
 mark.dataset.repo=repo;
 if(Object.hasOwn(logos,repo)){const img=new Image();img.alt='';img.onerror=()=>{mark.textContent=repo.slice(0,2).toUpperCase()};img.src=logos[repo];mark.replaceChildren(img)}
 return mark
}
function detail([name,repo,url,img,summary,body,stack]){
 const title=make('h2',name);title.prepend(brand(repo));
 const area=$('article'),links=make('div','','links');area.replaceChildren(title);
 if(img){const pic=new Image();pic.src=img+'.webp';pic.alt=name+' interface';area.append(pic)}
 area.append(make('p',body),make('em',stack),links);
 if(url)links.append(link('Open app','https://'+url,'primary'));
 links.append(link('Source code',gh+encodeURIComponent(repo)));
 const post=posts.find(p=>p[0]===repo);if(post)links.append(link(events[repo]+' · @'+post[1],'https://x.com/'+post[1]+'/status/'+post[2]));
 if(recognition[repo]){
 const sources=make('div','','actions');
 recognitionLinks(repo,sources);
 area.append(make('h3',repo==='VeilX'?'Zecathon winner':'Beaks whitelist spot','awardTitle'),sources)
 }
 if(repo==='LocalStock'){const a=link('Try simulator','#demo');a.onclick=()=>modal.close();links.append(a)}
 const hire=link('Discuss a similar project →','#contact');hire.onclick=()=>modal.close();links.append(hire);modal.showModal();modal.scrollTop=0
}
function library(){
 $('#projects').replaceChildren(...projects.map(p=>{
 const [name,repo,url,img,summary,,stack]=p,b=make('button','','project'),title=make('h3',name);
 title.prepend(brand(repo));
 if(img){const frame=make('div','','frame'),pic=new Image();pic.src=img+'.webp';pic.alt=name+' interface';pic.loading='lazy';frame.append(pic);b.append(frame)}
 b.append(title,make('p',summary),make('em',stack),make('b','View project'));b.onclick=()=>detail(p);return b
 }))
}
library();
const events={
 ThesisLens:'Zura Hack',LocalStock:'CoinGecko Long Tail',capdesk:'CoinGecko Long Tail',lateguard:'CoinGecko Long Tail',
 VeilX:'Zecathon','VeilX-Agent-':'NEAR Hackathon',Attestra:'Celo Agents Open for Business'
};
const cards=posts.map(([repo,user,id,summary])=>{
 const project=original.find(p=>p[1]===repo);
 const card=make('div','','post'),info=make('div'),actions=make('div','','actions');
 const open=make('button',project[0]);open.onclick=()=>detail(project);
 actions.append(link('Post on X','https://x.com/'+user+'/status/'+id),link('Source code',gh+encodeURIComponent(repo)));
 recognitionLinks(repo,actions);
 info.append(make('small',repo==='VeilX'?'Zecathon · Winner':events[repo]),open,make('p',summary.replace(/^Zura Hack · |^CoinGecko · /,'')),make('small','@'+user),actions);
 card.append(brand(repo),info);$(user==='ExpatQ3'?'#mine':'#team').append(card);
 return {card,event:events[repo]}
});
function filterPosts(value){
 let count=0;
 for(const item of cards){item.card.hidden=value!=='All'&&item.event!==value;if(!item.card.hidden)count++}
 for(const grid of [$('#mine'),$('#team')]){
 const empty=Array.from(grid.children).every(c=>c.hidden);
 grid.hidden=grid.previousElementSibling.hidden=empty
 }
 for(const b of $('.eventFilters').children)b.setAttribute('aria-pressed',String(b.textContent===value));
 $('#count').textContent=count+(count===1?' project':' projects')+(value==='All'?' across '+new Set(Object.values(events)).size+' hackathons':'')
}
for(const event of ['All',...new Set(Object.values(events))]){
 const b=make('button',event);b.onclick=()=>filterPosts(event);$('.eventFilters').append(b)
}
filterPosts('All');
;(()=>{
const work=[
 ['handle','VeilX','Receive ZEC with your X handle','Social payments for tips, invoices and requests'],
 ['nexplay','NexPlay','Go touch grass','NexPlay character relaxing on the grass with a skateboard'],
 ['veloura','Veloura','December sale','Five-day countdown for Veloura Aesthetic Mall'],
 ['privacy','VeilX','10 years of privacy','Zcash anniversary artwork with a gold ten over a desert landscape'],
 ['ibe','Sports','Saint FC · Ibe Paul','Black and gold player signing announcement'],
 ['invoice','VeilX','Get paid in ZEC','Illustrated Zcash character with a paid invoice'],
 ['elite','Sports','Elite Summer Cup','Blue fixture poster for the third-place match and final'],
 ['weekend','VeilX','Weekend tips','A wrapped gift and lock for private tipping'],
 ['duo','Sports','Saint FC · Pelumi & Timothy','Paired player announcements in Saint FC colours'],
 ...['City under a shield','Tech Pharaoh','Ethereum colour study','Eid Mubarak','Crypto community safety'].map((name,i)=>[i,'Illustrations',name,name])
];
const gallery=$('#gallery'),filters=$('.artFilters'),area=$('#detail article');
let list,index;
function picture([id,group,title,alt],lazy){
 const img=new Image();img.loading=lazy?'lazy':'eager';img.alt=alt;
 img.src=(typeof id==='number'?'art-':'design-')+id+'.webp';return img
}
function show(i){
 const backward=i<index;index=(i+list.length)%list.length;
 const item=list[index],controls=make('div','','artControls'),prev=make('button','← Previous'),next=make('button','Next →');
 prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);
 controls.append(prev,make('small',(index+1)+' / '+list.length),next);
 const title=make('h2',item[2]);title.setAttribute('aria-live','polite');
 const linkFull=link('Open full size ↗',picture(item,false).src);linkFull.target='_blank';linkFull.rel='noopener';
 area.replaceChildren(title,picture(item,false),controls,linkFull);
 if(!modal.open)modal.showModal();else (backward?prev:next).focus({preventScroll:true});
 modal.scrollTop=0
}
modal.addEventListener('keydown',e=>{
 if(!area.querySelector('.artControls')||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1))
});
function select(group){
 list=work.filter(item=>group==='Featured'?item[1]!=='Illustrations':item[1]===group);
 for(const b of filters.children)b.setAttribute('aria-pressed',String(b.textContent===group));
 gallery.replaceChildren(...list.map((item,i)=>{
 const b=make('button','','piece');b.append(picture(item,true),make('small',item[1]),make('strong',item[2]));b.onclick=()=>show(i);return b
 }))
}
for(const group of ['Featured',...new Set(work.map(item=>item[1]))]){
 const b=make('button',group);b.onclick=()=>select(group);filters.append(b)
}
select('Featured')
})();
