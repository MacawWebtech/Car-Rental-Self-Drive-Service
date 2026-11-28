(() => {
  if(document.body.dataset.area!=='admin')return;
  const search=document.querySelector('#admin-table-search');const filter=document.querySelector('#admin-table-filter');
  function apply(){document.querySelectorAll('#admin-table-body tr').forEach(row=>{const text=row.textContent.toLowerCase();const term=(search?.value||'').toLowerCase();const f=filter?.value||'all';row.hidden=!(text.includes(term)&&(f==='all'||row.textContent.includes(f)))})}
  search?.addEventListener('input',apply);filter?.addEventListener('change',apply);
  document.querySelectorAll('.availability-select').forEach(select=>select.addEventListener('change',()=>{select.closest('tr').dataset.availability=select.value;window.ADToast?.(`Vehicle marked ${select.value.toLowerCase()} `)}));
  document.querySelectorAll('.booking-state-select').forEach(select=>select.addEventListener('change',()=>{window.ADToast?.(`Booking status changed to ${select.value} `)}));
  const form=document.querySelector('#admin-vehicle-form');form?.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const records=JSON.parse(localStorage.getItem('ad-admin-vehicles')||'[]');records.push({name:data.get('model'),category:data.get('category'),price:data.get('price'),transmission:data.get('transmission'),fuel:data.get('fuel'),seats:data.get('seats')});localStorage.setItem('ad-admin-vehicles',JSON.stringify(records));window.ADToast?.(`${data.get('model')} added.`);form.reset()});
})();
