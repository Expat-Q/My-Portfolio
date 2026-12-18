(()=>{
 const root=document.documentElement, header=document.querySelector('header'), nav=header.querySelector('nav');
 const menu=document.getElementById('drawer'), key=document.getElementById('menuKey');
 const small=matchMedia('(max-width:1200px)'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const contact=header.querySelector('.primary').cloneNode(true);
 contact.removeAttribute('class');contact.style.setProperty('--i',7);
 const links=[...nav.children], sections=links.map(a=>document.getElementById(a.hash.slice(1)));
 links.forEach((a,i)=>a.style.setProperty('--i',i));
 function layout(){
   menu.close();
   if(small.matches){nav.append(contact);menu.append(nav)}
   else {contact.remove();header.insertBefore(nav,key.parentElement)}
 }
 layout();small.addEventListener('change',layout);
 key.onclick=()=>{menu.showModal();key.setAttribute('aria-expanded','true')};
 menu.querySelector('button').onclick=()=>menu.close();
 menu.onclick=e=>{if(e.target===menu&&e.clientY>menu.getBoundingClientRect().bottom)menu.close()};
 menu.onclose=()=>key.setAttribute('aria-expanded','false');
 let frame,paused=false;
 const moving=()=>!paused&&!reduced.matches;
 const stop=()=>cancelAnimationFrame(frame);
 for(const type of ['wheel','touchstart','pointerdown','keydown','popstate'])window.addEventListener(type,stop,{passive:true});
 addEventListener('motionchange',e=>{paused=e.detail;root.classList.toggle('paused',paused);if(paused)stop()});
 reduced.addEventListener('change',stop);
 function enter(el,delay=0,distance=18){
   if(el&&moving())el.animate([{opacity:.2,translate:'0 '+distance+'px'},{opacity:1,translate:'0 0'}],{delay,duration:530,easing:'cubic-bezier(.18,.8,.24,1)',fill:'backwards'});
 }
 if(!location.hash)document.querySelectorAll('.by,h1,.intro p,.intro .links,.machine').forEach((el,i)=>enter(el,i*65));
 const reveal=new IntersectionObserver(items=>{
   for(const item of items)if(item.isIntersecting){reveal.unobserve(item.target);enter(item.target)}
 },{rootMargin:'0px 0px -4%'});
 document.querySelectorAll('section h2,.project,.entry,#gallery button,footer h2').forEach(el=>reveal.observe(el));
 window.navigateToSection=id=>{
   const target=document.getElementById(id);if(!target)return;
   stop();menu.close();
   if(location.hash!=='#'+id)history.pushState(null,'','#'+id);
   const start=scrollY, time=performance.now();
   const end=()=>id==='top'?0:Math.max(0,Math.min(root.scrollHeight-innerHeight,scrollY+target.getBoundingClientRect().top-header.offsetHeight-8));
   const duration=Math.min(980,400+Math.sqrt(Math.abs(end()-start))*6);
   function step(now){
     const t=moving()?Math.max(0,Math.min(1,(now-time)/duration)):1;
     const ease=t<.5?4*t*t*t:1-4*(1-t)**3;
     scrollTo(0,start+(end()-start)*ease);
     if(t<1)frame=requestAnimationFrame(step);
     else{
       const title=target.querySelector('h2,h3')||target;
       title.tabIndex=-1;title.focus({preventScroll:true});
       if(id!=='top'&&moving())title.animate([{translate:'0 8px',color:'var(--accent)'},{translate:'0 0',color:'var(--ink)'}],{duration:620,easing:'ease-out'});
     }
   }
   frame=requestAnimationFrame(step)
 };
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');
   if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||!document.getElementById(a.hash.slice(1)))return;
   e.preventDefault();navigateToSection(a.hash.slice(1))
 });
 function progress(){
   header.style.setProperty('--read',Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight)));
   const current=sections.findIndex(s=>{const r=s.getBoundingClientRect();return r.top<=innerHeight*.3&&r.bottom>innerHeight*.3});
   links.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 }
 addEventListener('scroll',progress,{passive:true});progress();
})();
