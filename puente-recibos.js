/* Puente · Recibos del sistema (GP → Recibos). Súbelo a GitHub junto a consultas.html y puente.js.
   Toma SOLO número de recibo, orden de compra y proveedor de la lista filtrada y los deja en la bandeja de la app. */
(function(){
  var d=document,U=window.__PUENTE_U||'';
  function tx(e){return e?e.textContent.replace(/\s+/g,' ').trim():''}
  function gu(){var m=(d.title||'').match(/GP\s*\|\s*([\w.\-]+)/i),e;if(m)return m[1].toLowerCase();
    e=d.querySelector('.user-panel .info p')||d.querySelector('.user-menu .hidden-xs');return e?tx(e).toLowerCase().split(/\s+/)[0]:''}
  function send(o){try{o.gu=gu()}catch(e){}
    var j=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_'),u=U+'#gestor='+j;
    if(!window.open(u,'_blank'))location.href=u}
  function cap(){
    var t=d.getElementById('myTables'),i,c,m,H={},RC=[],RW=[],HR;
    if(!t){alert('Puente: abre la lista de Recibos del sistema');return}
    HR=t.tHead&&t.tHead.rows[0]?t.tHead.rows[0].cells:t.rows[0].cells;
    for(i=0;i<HR.length;i++)H[tx(HR[i]).toLowerCase()]=i;
    if(H['recibo']===undefined||H['oc']===undefined||H['proveedor']===undefined){alert('Puente: esta no es la lista de Recibos (RECIBO, OC, PROVEEDOR)');return}
    try{if(window.jQuery&&jQuery.fn.dataTable&&jQuery.fn.dataTable.isDataTable(t))RW=jQuery(t).DataTable().rows({search:'applied'}).nodes().toArray()}catch(e){RW=[]}
    if(!RW.length)RW=[].slice.call(t.tBodies[0]?t.tBodies[0].rows:[]);
    for(i=0;i<RW.length;i++){c=RW[i].cells;if(!c||c.length<6)continue;m=tx(c[H['recibo']]).replace(/\D/g,'');if(!/^\d{5,9}$/.test(m))continue;
      RC.push({r:m,oc:tx(c[H['oc']]),tp:tx(c[H['tipo']]),pv:tx(c[H['proveedor']]),f:tx(c[H['completado']])})}
    if(!RC.length){alert('Puente: no encontré recibos. Escribe el número de recibo en Buscar y vuelve a tocar Puente');return}
    if(RC.length>3){alert('Puente: hay '+RC.length+' recibos en la lista. Escribe el número de recibo en Buscar para dejar solo ese y vuelve a tocar Puente');return}
    send({k:'rc',rows:RC,sil:1})}
  if(window.__PUENTE_FAB_ONLY){
    if(window.__puFab)return;window.__puFab=1;
    var b=d.createElement('button');b.textContent='🔗 Puente';
    b.style.cssText='position:fixed;right:14px;bottom:90px;z-index:99999;padding:12px 18px;border:0;border-radius:26px;background:#0b6b6b;color:#fff;font:600 15px sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35)';
    b.onclick=cap;d.body.appendChild(b);return}
  cap()
})();
