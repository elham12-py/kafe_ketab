/* Admin workspace enhancements */
(() => {
  if (document.body.dataset.page !== 'admin') return;
  const fmt = n => Number(n || 0).toLocaleString('fa-IR');
  const normalize = s => String(s).toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))).trim();
  let current = null;
  function enhance() {
    const panel = document.getElementById('admin-panel');
    if (!panel) return;
    const table = panel.querySelector('table');
    if (!table || table.dataset.toolsReady) return;
    table.dataset.toolsReady = '1';
    const rows = Array.from(table.querySelectorAll('tr')).slice(1);
    const bar = document.createElement('div'); bar.className = 'admin-tools';
    const search = document.createElement('input'); search.type='search'; search.placeholder='جست‌وجو در این فهرست…'; search.setAttribute('aria-label','جست‌وجو در فهرست');
    const count = document.createElement('small');
    const exportBtn = document.createElement('button'); exportBtn.type='button'; exportBtn.className='small-btn'; exportBtn.textContent='خروجی CSV';
    bar.append(search, count, exportBtn);
    table.closest('.table-wrap').before(bar);
    function filter(){let n=0; for(const row of rows){const show=normalize(row.textContent).includes(normalize(search.value));row.hidden=!show;if(show)n++;} count.textContent=fmt(n)+' از '+fmt(rows.length)+' مورد';}
    search.addEventListener('input',filter);filter();
    exportBtn.onclick=()=>{
      const cell = s => {let v=s.trim().replace(/\s+/g,' '); if(/^[=+@\-]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';};
      const lines=Array.from(table.querySelectorAll('tr')).filter(r=>!r.hidden).map(r=>Array.from(r.cells).filter(c=>!c.querySelector('button')).map(c=>cell(c.textContent)).join(','));
      const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='rainbow-admin-'+new Date().toISOString().slice(0,10)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
  }
  const observer=new MutationObserver(()=>{enhance();});
  const area=document.getElementById('admin-area');if(area)observer.observe(area,{childList:true,subtree:true});
})();
