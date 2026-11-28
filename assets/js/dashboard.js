(() => {
  if(document.body.dataset.area!=='customer')return;
  const sidebar=document.querySelector('[data-workspace-sidebar]');
  document.addEventListener('click',e=>{if(e.target.closest('[data-workspace-sidebar] a'))sidebar?.classList.remove('open')});
  const search=document.querySelector('#booking-table-search');const status=document.querySelector('#booking-status-filter');
  function filter(){const term=(search?.value||'').toLowerCase();const state=status?.value||'all';document.querySelectorAll('#customer-bookings-body tr').forEach(row=>{row.hidden=!(row.textContent.toLowerCase().includes(term)&&(state==='all'||row.textContent.includes(state)))})}
  search?.addEventListener('input',filter);status?.addEventListener('change',filter);
  // Merge any locally confirmed sample bookings into the dashboard booking table.
  const body=document.querySelector('#customer-bookings-body');
  const local=JSON.parse(localStorage.getItem('ad-demo-bookings')||'[]');
  if(body&&local.length){local.forEach(b=>{const row=document.createElement('tr');const vehicle=window.ADTemplates?.vehicles.find(v=>v.id===b.vehicle);row.innerHTML=`<td><b>${b.id}</b></td><td>${vehicle?.name||'Selected vehicle'}</td><td>${new Date(b.pickupDate).toLocaleDateString()}</td><td>${new Date(b.returnDate).toLocaleDateString()}</td><td>Standard</td><td><span class="status">${b.status}</span></td><td><button class="table-action" data-toast="Booking details opened">Details</button></td>`;body.prepend(row)});window.ADTemplates?.labelTables?.(document)}
})();
