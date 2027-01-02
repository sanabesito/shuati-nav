
(function(){
 const name=location.pathname.includes('italian-voyage-preview')?'italian':'english';
 const key='language-ui-preview-motion-'+name;const root=document.documentElement;
 let reduced=false;try{reduced=localStorage.getItem(key)==='true'}catch(e){}
 const mq=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):null;
 const btn=document.querySelector('.motion-toggle');
 function sync(){root.dataset.reducedMotion=String(reduced||!!mq?.matches);if(btn){btn.setAttribute('aria-pressed',String(reduced||!!mq?.matches));btn.textContent=reduced||mq?.matches?'静态':'动效';btn.title='减少动效；学习功能不受影响'}}
 if(btn)btn.addEventListener('click',()=>{reduced=!reduced;try{localStorage.setItem(key,String(reduced))}catch(e){}sync()});
 if(mq?.addEventListener)mq.addEventListener('change',sync);sync();
 const container=document.querySelector('#app,#main');if(!container)return;
 let lastPage=null,values={},feedback=null,raf=0;
 const actualPage=()=>document.body.dataset.currentView||document.querySelector('.nav button.selected')?.dataset.page||'home';
 const quiet=()=>root.dataset.reducedMotion==='true';
 function decorate(){
  const page=actualPage(),changed=page!==lastPage;lastPage=page;
  if(changed&&!quiet()){const lead=container.querySelector('.island-hero,.travel-hero,.heading,.titleline');if(lead)lead.classList.add('preview-enter')}
  container.querySelectorAll('[data-count][data-value]').forEach(el=>{
   const k=el.dataset.count,goal=Number(el.dataset.value),prior=values[k];values[k]=goal;
   if(!Number.isFinite(goal)||!Number.isFinite(prior)||goal===prior||quiet())return;
   let start=performance.now();const tick=t=>{if(!el.isConnected||quiet()){if(el.isConnected)el.textContent=goal;return}const x=Math.min(1,(t-start)/320);el.textContent=Math.round(prior+(goal-prior)*(1-Math.pow(1-x,3)));if(x<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)
  });
  const result=container.querySelector('.explain.good,.feedback:not(.bad),.result');
  if(result){const token=result.textContent;if(token!==feedback&&!quiet())result.classList.add('preview-pop');feedback=token;result.setAttribute('role','status')}else feedback=null;
  document.querySelectorAll('#nav [data-view],#mobile-nav button,.nav button').forEach(b=>{const active=b.classList.contains('active')||b.classList.contains('selected');if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 }
 decorate();new MutationObserver(()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(decorate)}).observe(container,{childList:true});
})();
