(()=>{
let loader;
function widgets(){
 if(window.twttr?.widgets?.createTweet)return Promise.resolve(window.twttr.widgets);
 if(!loader)loader=new Promise((resolve,reject)=>{
 const s=document.createElement('script');s.src='https://platform.twitter.com/widgets.js';s.async=true;
 s.onload=()=>{if(window.twttr?.ready)window.twttr.ready(t=>resolve(t.widgets));else reject()};
 s.onerror=()=>reject();document.head.append(s)
 }).catch(e=>{loader=null;throw e});
 return loader
}
const theme=()=>document.documentElement.dataset.theme==='dark'?'dark':'light';
const visible=new Set();
const observer=new IntersectionObserver(entries=>{
 for(const e of entries){
 if(e.isIntersecting){visible.add(e.target);render(e.target)}
 else visible.delete(e.target)
 }
},{rootMargin:'300px 0px'});
async function render(box){
 if(!box.isConnected||!box.offsetWidth||box.dataset.rendered===theme())return;
 const color=theme(),slot=make('div','','slot'),msg=make('small','Loading X post…');
 msg.setAttribute('role','status');box.dataset.rendered=color;box.replaceChildren(slot,msg);
 let timer;
 try{
 const task=async()=>{
 const api=await widgets();
 if(!slot.isConnected)return;
 const tweet=await api.createTweet(box.dataset.id,slot,{theme:color,conversation:'none',cards:'visible',align:'center',dnt:true,width:Math.min(550,box.clientWidth)});
 if(!tweet)throw Error();
 };
 await Promise.race([task(),new Promise((_,reject)=>timer=setTimeout(reject,18000))]);
 msg.remove()
 }catch{
 if(!slot.isConnected)return;
 slot.remove();msg.textContent='X couldn’t load this post.';
 const retry=make('button','Retry');retry.onclick=()=>{delete box.dataset.rendered;render(box)};msg.append(' ',retry)
 }finally{clearTimeout(timer)}
}
function embed(parent,url,title){
 const figure=make('figure','','xmedia'),box=make('div','','tweet'),caption=make('figcaption');
 box.dataset.id=url.split('/').pop();caption.append(Object.assign(link(title+' · Open on X',url),{target:'_blank',rel:'noopener noreferrer'}));figure.append(box,caption);parent.append(figure);observer.observe(box)
}
for(const {card} of cards){
 const anchor=card.querySelector('.actions a');embed(card,anchor.href,'Original post');anchor.remove();
 for(const a of card.querySelectorAll('.actions a[href*="/status/"]')){a.href='#veilx-win';a.textContent='See announcements';break}
 const box=card.querySelector('.tweet');
 new MutationObserver(()=>{
  if(card.hidden){observer.unobserve(box);visible.delete(box);box.replaceChildren();delete box.dataset.rendered}
  else observer.observe(box)
 }).observe(card,{attributes:true,attributeFilter:['hidden']});
 const actions=card.querySelector('.actions');for(const a of actions.querySelectorAll('a[href*="/status/"]'))a.remove()
}
for(const entry of document.querySelectorAll('#achievements .entry')){
 for(const a of entry.querySelectorAll('a[href*="/status/"]')){
 const id=a.href.split('/').pop();
 if(posts.some(p=>p[2]===id)){a.href='#post-'+id;a.textContent='See embedded demo';continue}
 embed(entry,a.href,a.textContent);a.remove()
 }
}
for(const {card} of cards)card.id='post-'+card.querySelector('.tweet').dataset.id;
document.querySelector('#achievements').addEventListener('click',e=>{if(e.target.hash?.startsWith('#post-'))filterPosts('All')});
const article=document.querySelector('article');
new MutationObserver(changes=>{
 for(const change of changes)for(const n of change.removedNodes)for(const b of n.querySelectorAll?.('.tweet')||[]){observer.unobserve(b);visible.delete(b)}
 if(!modal.open)return;
 for(const a of article.querySelectorAll('.actions a[href*="/status/"],.links a[href*="/status/"]')){
 embed(article,a.href,a.textContent);a.remove()
 }
}).observe(article,{childList:true});
modal.addEventListener('close',()=>article.replaceChildren());
new MutationObserver(()=>{for(const b of visible)render(b)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
document.querySelector('#cases').addEventListener('click',e=>{if(e.target.hash?.startsWith('#post-'))filterPosts('All')});
