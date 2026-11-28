(() => {
  const list=document.querySelector('#fleet-list');if(!list)return;
  const cards=[...list.querySelectorAll('.vehicle-card')];
  const search=document.querySelector('#vehicle-search');const sort=document.querySelector('#vehicle-sort');const price=document.querySelector('#price-filter');const label=document.querySelector('#price-label');const seats=document.querySelector('#seat-filter');const count=document.querySelector('#results-count');const empty=document.querySelector('#fleet-empty');
  const params=new URLSearchParams(location.search);
  const preserved={};['pickup','dropoff','pickupDate','returnDate'].forEach(k=>{if(params.get(k))preserved[k]=params.get(k)});if(Object.keys(preserved).length)localStorage.setItem('ad-last-search',JSON.stringify(preserved));
  const route=params.get('pickup');
  if(route){const note=document.createElement('p');note.className='small muted';note.textContent=`Showing vehicles for a journey starting in ${route}.`;document.querySelector('.fleet-toolbar')?.appendChild(note)}
  const cat=params.get('category');if(cat){document.querySelectorAll('input[name="category"]').forEach(x=>x.checked=x.value===cat)}
  function selected(name){return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(x=>x.value)}
  function apply(){const term=(search?.value||'').toLowerCase();const cats=selected('category');const trans=selected('transmission');const fuels=selected('fuel');const max=Number(price?.value||150);const capacity=Number(seats?.value||0);let visible=cards.filter(card=>{const text=card.textContent.toLowerCase();return (!term||text.includes(term))&&(!cats.length||cats.includes(card.dataset.category))&&(!trans.length||trans.includes(card.dataset.transmission))&&(!fuels.length||fuels.includes(card.dataset.fuel))&&Number(card.dataset.price)<=max&&(!capacity||Number(card.dataset.price)>=0 && Number(card.dataset.seats)===capacity);});
    if(sort?.value==='low')visible.sort((a,b)=>Number(a.dataset.price)-Number(b.dataset.price));if(sort?.value==='high')visible.sort((a,b)=>Number(b.dataset.price)-Number(a.dataset.price));
    cards.forEach(c=>c.hidden=!visible.includes(c));visible.forEach(c=>list.appendChild(c));if(count)count.textContent=`Showing ${visible.length} of ${cards.length} vehicles`;if(empty)empty.hidden=visible.length>0;if(label)label.textContent=max;
  }
  document.querySelectorAll('input[name="category"],input[name="transmission"],input[name="fuel"]').forEach(x=>x.addEventListener('change',apply));
  [search,sort,price,seats].forEach(x=>x?.addEventListener(x===search?'input':'change',apply));
  document.querySelector('#clear-filters')?.addEventListener('click',()=>{document.querySelectorAll('.filter-panel input[type=checkbox]').forEach(x=>x.checked=false);if(search)search.value='';if(sort)sort.value='recommended';if(price)price.value=150;if(seats)seats.value='0';apply()});
  apply();
})();
