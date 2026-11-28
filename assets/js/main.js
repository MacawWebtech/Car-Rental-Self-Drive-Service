(() => {
  const body = document.body;
  const base = body.dataset.base || '';
  const page = body.dataset.page || 'home';
  const area = body.dataset.area || 'public';
  const T = window.ADTemplates;
  const $ = (s, root=document) => root.querySelector(s);

  const getUser=()=>{try{return JSON.parse(localStorage.getItem('ad-demo-user')||'null')}catch(e){return null}};
  const toRoot=(p)=>base+p;

  function render(){
    if((area==='customer' || area==='admin') && !getUser()){location.replace(toRoot('pages/login.html'));return}
    if(area==='customer' || area==='admin'){
      body.innerHTML = T.workspace(page,base,area==='admin');
      body.classList.add('workspace-body');
      T.labelTables?.(body);
      return;
    }
    let content='';
    switch(page){
      case 'home': content=T.home(base); break;
      case 'home2': content=T.home2(base); break;
      case 'fleet': content=T.fleetPage(base); break;
      case 'carDetails': content=T.carDetails(base); break;
      case 'pricing': content=T.pricingPage(base); break;
      case 'about': content=T.aboutPage(base); break;
      case 'blog': content=T.blogPage(base); break;
      case 'article': content=T.articlePage(base); break;
      case 'contact': content=T.contactPage(base); break;
      case 'login': case 'register': case 'forgot': case 'reset': content=T.authPage(base,page); break;
      case 'booking': content=T.bookingPage(base); break;
      case 'notFound': content=T.errorPage(base,false); break;
      case 'coming': content=T.errorPage(base,true); break;
      default: content=T.home(base);
    }
    body.innerHTML = `<div class="scroll-progress" aria-hidden="true"></div>${T.header(base,page)}<main id="main-content">${content}</main>${T.footer(base)}<div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  }

  // Rehydrate shell, theme and persistent reading preferences.
  render();
  const savedTheme = localStorage.getItem('ad-theme');
  const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  body.dataset.theme = savedTheme || (systemDark ? 'dark' : 'light');
  if(localStorage.getItem('ad-rtl')==='true') document.documentElement.dir='rtl';

  function toast(message){
    let node=$('#toast');
    if(!node){node=document.createElement('div');node.id='toast';node.className='toast';node.setAttribute('role','status');node.setAttribute('aria-live','polite');body.appendChild(node)}
    node.textContent=message;node.classList.add('show');
    clearTimeout(window.__adToastTimer);window.__adToastTimer=setTimeout(()=>node.classList.remove('show'),3200);
  }
  window.ADToast=toast;

  document.addEventListener('click',e=>{
    const social=e.target.closest('[data-social-login]');
    if(social){const provider=social.dataset.socialLogin;localStorage.setItem('ad-demo-user',JSON.stringify({email:'',display:provider+' user',provider}));location.href=toRoot('pages/dashboard/index.html');return}
    if(e.target.closest('[data-logout]')){localStorage.removeItem('ad-demo-user')}
    const theme=e.target.closest('[data-theme-toggle]');
    if(theme){body.dataset.theme=body.dataset.theme==='dark'?'light':'dark';localStorage.setItem('ad-theme',body.dataset.theme);toast(`${body.dataset.theme==='dark'?'Dark':'Light'} theme enabled`);syncLabels()}
    const rtl=e.target.closest('[data-rtl-toggle]');
    if(rtl){document.documentElement.dir=document.documentElement.dir==='rtl'?'ltr':'rtl';localStorage.setItem('ad-rtl',document.documentElement.dir==='rtl'?'true':'false');toast(`${document.documentElement.dir.toUpperCase()} layout enabled`)}
    const ddToggle=e.target.closest('[data-dropdown-toggle]');
    document.querySelectorAll('[data-nav-dropdown]').forEach(d=>{const t=d.querySelector('[data-dropdown-toggle]');if(ddToggle&&d.contains(ddToggle)){const o=d.classList.toggle('open');t.setAttribute('aria-expanded',String(o))}else{d.classList.remove('open');t.setAttribute('aria-expanded','false')}});
    const menu=e.target.closest('[data-menu-toggle]');
    if(menu){const drawer=$('[data-mobile-drawer]');const open=drawer.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.innerHTML=open?T.I('close'):T.I('menu')}
    const workspaceToggle=e.target.closest('[data-workspace-toggle]');
    const setWorkspaceMenu=(open)=>{const sb=$('[data-workspace-sidebar]');if(!sb)return;sb.classList.toggle('open',open);body.classList.toggle('ws-menu-open',open);$('.workspace-mobilebar [data-workspace-toggle]')?.setAttribute('aria-expanded',String(open))};
    if(workspaceToggle){setWorkspaceMenu(!$('[data-workspace-sidebar]').classList.contains('open'))}
    else if(e.target.closest('[data-workspace-sidebar] a')){setWorkspaceMenu(false)}
    const toastButton=e.target.closest('[data-toast]');
    if(toastButton)toast(toastButton.dataset.toast);
    const cancel=e.target.closest('[data-cancel-booking]');
    if(cancel){if(confirm('Cancel this booking?')){cancel.disabled=true;cancel.textContent='Booking cancelled';toast('Booking cancelled')}}
    const remove=e.target.closest('[data-remove-vehicle]');
    if(remove){if(confirm('Remove this vehicle from the list?')){remove.closest('tr').remove();toast('Vehicle removed')}}
    const edit=e.target.closest('[data-edit-vehicle]');
    if(edit){toast('Vehicle editor is ready for integration with a vehicle API')}
  });

  // Mobile menu closes after navigation.
  document.addEventListener('click',e=>{if(e.target.closest('[data-mobile-drawer] a')){$('[data-mobile-drawer]')?.classList.remove('open');$('[data-menu-toggle]')?.setAttribute('aria-expanded','false')}});

  // Premium reveal motion is disabled when reduced motion is requested.
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce && 'IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
    document.querySelectorAll('.reveal,.process-step,.vehicle-card,.category-card').forEach(el=>io.observe(el));
  }else document.querySelectorAll('.reveal,.process-step,.vehicle-card,.category-card').forEach(el=>el.classList.add('is-visible'));

  // Scroll progress indicator.
  const progress=$('.scroll-progress');
  if(progress){window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%'},{passive:true})}

  // Global form handling for demo-only contact, newsletter, sign-in and profile forms.
  document.addEventListener('submit',e=>{
    const demo=e.target.closest('[data-demo-form]');
    const generic=e.target.closest('[data-validate-form]');
    if(demo || generic){
      if(e.target.id==='admin-vehicle-form') return;
      if(!e.target.reportValidity()){e.preventDefault();return}
      e.preventDefault();
      const password=e.target.querySelector('[name="password"]');const confirmPassword=e.target.querySelector('[name="confirm"]');if(password&&confirmPassword&&password.value!==confirmPassword.value){confirmPassword.setCustomValidity('Passwords do not match.');confirmPassword.reportValidity();confirmPassword.setCustomValidity('');return;}
      if(e.target.matches('[data-auth-form]')){
        const data=new FormData(e.target);const email=data.get('email');
        if(page==='login'||page==='register'){
          localStorage.setItem('ad-demo-user',JSON.stringify({email,display:email?email.split('@')[0]:'Guest'}));
          location.href=toRoot('pages/dashboard/index.html');
        }else{
          toast(page==='forgot'?'A reset link is on its way to your inbox.':'Your new password has been saved.');
          if(page==='reset')setTimeout(()=>{location.href=toRoot('pages/login.html')},900);
        }
        return;
      }
      if(e.target.id==='admin-vehicle-form'){
        const data=new FormData(e.target);const name=data.get('model');
        localStorage.setItem('ad-last-added-vehicle',JSON.stringify({name,category:data.get('category'),price:data.get('price')}));
        toast(`${name} saved.`);e.target.reset();return;
      }
      toast(demo?'Thank you — we’ve received your message.':'Your changes have been saved.');
    }
  });

  // Booking search dock, shared by both homepages.
  const bookingSearch=$('#booking-search');
  if(bookingSearch){
    const now=new Date();const toLocal=(d)=>{const offset=d.getTimezoneOffset()*60000;return new Date(d-offset).toISOString().slice(0,16)};
    const pickup=bookingSearch.querySelector('[name="pickupDate"]');const ret=bookingSearch.querySelector('[name="returnDate"]');
    if(pickup && !pickup.value){const p=new Date(now.getTime()+24*60*60*1000);p.setHours(10,0,0,0);pickup.min=toLocal(now);pickup.value=toLocal(p);}
    if(ret && !ret.value){const r=new Date(now.getTime()+48*60*60*1000);r.setHours(10,0,0,0);ret.min=pickup?.value||toLocal(now);ret.value=toLocal(r);}
    pickup?.addEventListener('change',()=>{if(ret){ret.min=pickup.value;if(ret.value && ret.value<=pickup.value){const p=new Date(new Date(pickup.value).getTime()+24*60*60*1000);ret.value=toLocal(p)}}});
    bookingSearch.addEventListener('submit',e=>{
      e.preventDefault();if(!bookingSearch.reportValidity())return;
      const data=new FormData(bookingSearch);const p=new Date(data.get('pickupDate'));const r=new Date(data.get('returnDate'));
      if(r<=p){toast('Return date must be after pick-up.');return}
      const url=new URL(pageLink(base,'fleet.html'),location.href);for(const [k,v] of data.entries())url.searchParams.set(k,v);location.href=url.href;
    });
  }

  // Date-aware detail booking CTA.
  const detailForm=$('#detail-book-form');
  if(detailForm){const lastSearch=JSON.parse(localStorage.getItem('ad-last-search')||'{}');['pickup','pickupDate','returnDate'].forEach(name=>{const field=detailForm.elements.namedItem(name);if(field&&lastSearch[name]&&!field.value)field.value=name.includes('Date')?lastSearch[name].slice(0,10):lastSearch[name]});}
  if(detailForm)detailForm.addEventListener('submit',e=>{e.preventDefault();if(!detailForm.reportValidity())return;const data=new FormData(detailForm);const url=new URL(pageLink(base,'booking.html'),location.href);for(const [k,v] of data.entries())url.searchParams.set(k,v);url.searchParams.set('vehicle',data.get('vehicle')||'ad-03');location.href=url.href});

  // Image gallery and content tabs.
  document.addEventListener('click',e=>{
    const thumb=e.target.closest('[data-gallery-src]');if(thumb){const main=$('#gallery-main-image');if(main)main.src=thumb.dataset.gallerySrc;document.querySelectorAll('[data-gallery-src]').forEach(x=>x.classList.toggle('active',x===thumb))}
    const tab=e.target.closest('[data-tab]');if(tab){document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===tab));document.querySelectorAll('[data-tab-panel]').forEach(x=>x.classList.toggle('active',x.dataset.tabPanel===tab.dataset.tab))}
  });

  // Blog search and category filter.
  const blogSearch=$('#blog-search'),blogCategory=$('#blog-category');
  function filterBlog(){const term=(blogSearch?.value||'').toLowerCase();const cat=blogCategory?.value||'all';document.querySelectorAll('#blog-grid .blog-card').forEach(card=>{card.hidden=!(card.dataset.search.includes(term)&&(cat==='all'||card.dataset.category===cat))})}
  blogSearch?.addEventListener('input',filterBlog);blogCategory?.addEventListener('change',filterBlog);

  // Coming-soon countdown placeholder. Starts a local 14-day demo window.
  const launchCountdown=$('[data-launch-countdown]');
  if(launchCountdown){const deadline=Date.now()+14*24*60*60*1000;const updateLaunch=()=>{const left=Math.max(0,deadline-Date.now());const days=Math.floor(left/86400000);const hours=Math.floor(left%86400000/3600000);const mins=Math.floor(left%3600000/60000);const d=launchCountdown.querySelector('[data-days]');const h=launchCountdown.querySelector('[data-hours]');const m=launchCountdown.querySelector('[data-minutes]');if(d)d.textContent=String(days).padStart(2,'0');if(h)h.textContent=String(hours).padStart(2,'0');if(m)m.textContent=String(mins).padStart(2,'0')};updateLaunch();window.setInterval(updateLaunch,60000)}

  // Counters animate once when in view.
  const counters=document.querySelectorAll('[data-count]');
  if(counters.length && !reduce && 'IntersectionObserver' in window){const ci=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const el=entry.target;const target=Number(el.dataset.count);let start=0;const duration=1100;const t0=performance.now();const tick=(t)=>{const p=Math.min(1,(t-t0)/duration);start=Math.round(target*(1-Math.pow(1-p,3)));el.textContent=target>=1000?`${Math.round(start/1000*10)/10}k+`:`${start}+`;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);ci.unobserve(el)}}),{threshold:.6});counters.forEach(x=>ci.observe(x))}

  // Home 2: journey picker, fleet carousel and testimonial slider.
  document.addEventListener('click',e=>{
    const t=e.target.closest('[data-h2x-tab]');
    if(t){showJourney(Number(t.dataset.h2xTab));startJourneys(true)}
    const s=e.target.closest('[data-h2x-scroll]');
    if(s){const tr=$('[data-h2x-track]');const c=tr?.querySelector('.h2x-card');if(tr&&c){const dir=(document.documentElement.dir==='rtl'?-1:1)*Number(s.dataset.h2xScroll);tr.scrollBy({left:dir*(c.offsetWidth+(parseFloat(getComputedStyle(tr).columnGap)||22)),behavior:reduce?'auto':'smooth'})}}
    const d=e.target.closest('[data-h2x-dot]');
    if(d)showQuote(Number(d.dataset.h2xDot),true);
  });
  const jTabs=document.querySelectorAll('[data-h2x-tab]');let jTimer,jIndex=0;
  function showJourney(i){jIndex=i;jTabs.forEach(x=>{const on=Number(x.dataset.h2xTab)===i;x.classList.remove('active');if(on){void x.offsetWidth;x.classList.add('active')}x.setAttribute('aria-selected',String(on))});document.querySelectorAll('[data-h2x-panel]').forEach(x=>x.classList.toggle('active',Number(x.dataset.h2xPanel)===i))}
  function startJourneys(restart){clearInterval(jTimer);if(reduce||!jTabs.length)return;const grid=$('.h2x-journeys-grid');if(restart)showJourney(jIndex);jTimer=setInterval(()=>{if(grid&&grid.matches(':hover'))return;showJourney((jIndex+1)%jTabs.length)},7000)}
  if(jTabs.length&&!reduce){document.body.classList.add('h2x-autoplay');startJourneys(false)}
  let quoteTimer;
  function showQuote(i,manual){document.querySelectorAll('[data-h2x-quote]').forEach(x=>x.classList.toggle('active',Number(x.dataset.h2xQuote)===i));document.querySelectorAll('[data-h2x-dot]').forEach(x=>x.classList.toggle('active',Number(x.dataset.h2xDot)===i));window.__h2xQuote=i;if(manual){clearInterval(quoteTimer)}}
  if($('[data-h2x-quote]')&&!reduce){window.__h2xQuote=0;quoteTimer=setInterval(()=>showQuote((window.__h2xQuote+1)%document.querySelectorAll('[data-h2x-quote]').length),6500)}

  // Home 1 "Atlantic edit": stacking cards with depth + staggered entrance.
  const stackCards=[...document.querySelectorAll('[data-hx-sc]')];
  if(stackCards.length){
    if(reduce||!('IntersectionObserver' in window)){stackCards.forEach(c=>c.classList.add('is-in'))}
    else{const si=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('is-in');si.unobserve(en.target)}}),{threshold:.2});stackCards.forEach(c=>si.observe(c));
      let ticking=false;const depth=()=>{ticking=false;const wide=window.innerWidth>1100;stackCards.forEach((c,i)=>{const n=stackCards[i+1];if(!n||!wide){c.style.transform='';c.style.setProperty('--p',0);return}const stuck=parseFloat(getComputedStyle(n).top)||0;const p=Math.min(1,Math.max(0,1-(n.getBoundingClientRect().top-stuck)/420));c.style.transform=`scale(${1-.045*p})`;c.style.setProperty('--p',p.toFixed(3))})};
      window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(depth)}},{passive:true});window.addEventListener('resize',depth);depth()}
  }

  // Booking wizard logic is isolated in booking.js.

  function syncLabels(){document.querySelectorAll('[data-theme-label]').forEach(l=>{l.textContent=body.dataset.theme==='dark'?'Light mode':'Dark mode'})}
  function applyAuth(){
    const user=getUser();
    document.querySelectorAll('[data-auth-in]').forEach(el=>{el.hidden=!user});
    document.querySelectorAll('[data-auth-out]').forEach(el=>{el.hidden=!!user});
  }
  applyAuth();syncLabels();
})();

document.addEventListener("keydown",e=>{if(e.key==="Escape"){const sb=document.querySelector("[data-workspace-sidebar].open");if(sb){sb.classList.remove("open");document.body.classList.remove("ws-menu-open");document.querySelector(".workspace-mobilebar [data-workspace-toggle]")?.setAttribute("aria-expanded","false")}}});
window.addEventListener("resize",()=>{if(window.innerWidth>1100){document.querySelector("[data-workspace-sidebar]")?.classList.remove("open");document.body.classList.remove("ws-menu-open");document.querySelector(".workspace-mobilebar [data-workspace-toggle]")?.setAttribute("aria-expanded","false")}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll("[data-nav-dropdown].open").forEach(d=>{d.classList.remove("open");d.querySelector("[data-dropdown-toggle]").setAttribute("aria-expanded","false")})});
