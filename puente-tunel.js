/* Puente · Túnel manual (paso 1): lee la lista de Productos de una distribución del Gestor
   (Distrib_Manual/Detalle_Distrib?distributionId=N) y la manda a la app para preparar el túnel manual. */
(function(){
  var U=window.__PUENTE_U;
  function run(){try{
    if(!U){alert('Puente: falta la dirección de la app');return}
    var d=document,tx=function(e){return e?e.textContent.replace(/\s+/g,' ').trim():''};
    var gu=function(){var m=(d.title||'').match(/GP\s*\|\s*([\w.\-]+)/i),e;if(m)return m[1].toLowerCase();e=d.querySelector('.user-panel .info p')||d.querySelector('.user-menu .hidden-xs');return e?tx(e).toLowerCase().split(/\s+/)[0]:''};
    var send=function(o){try{o.gu=gu()}catch(e){}var j=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_'),u=U+'#gestor='+j;if(!window.open(u,'_blank'))location.href=u};
    var t=d.getElementById('myTables');if(!t){alert('Puente: abre la lista de Productos de la distribución');return}
    var HR=t.tHead&&t.tHead.rows[0]?t.tHead.rows[0].cells:t.rows[0].cells,H={},i,c,m,RW=[],TP=[];
    for(i=0;i<HR.length;i++)H[tx(HR[i]).toLowerCase()]=i;
    try{if(window.jQuery&&jQuery.fn.dataTable&&jQuery.fn.dataTable.isDataTable(t)){RW=jQuery(t).DataTable().rows().nodes().toArray()}}catch(e){RW=[]}
    if(!RW.length)RW=[].slice.call(t.tBodies[0]?t.tBodies[0].rows:[]);
    for(i=0;i<RW.length;i++){c=RW[i].cells;if(!c||c.length<7)continue;m=tx(c[H['producto']]);if(!/^\d{5,9}$/.test(m))continue;
      TP.push({p:m,r:tx(c[H['estilo']]),d:tx(c[H['descripción']]||c[H['descripcion']]),b:tx(c[H['codigo barras']]),u:tx(c[H['u x bulto']]),dis:tx(c[H['distribuir']]),su:tx(c[H['surtido']]),df:tx(c[H['diferencia']]),ub:tx(c[H['ubicacion']]||c[H['ubicación']])})}
    if(!TP.length){alert('Puente: no encontré productos en esta distribución');return}
    var id=(d.querySelector('input[name=distributionId]')||{}).value||((d.body.innerText.match(/Distribuci[oó]n\s*#\s*(\d+)/i)||[])[1])||((location.search.match(/distributionId=(\d+)/i)||[])[1])||'';
    send({k:'tp',id:id,cr:(d.body.innerText.match(/CREADOR\.?\s*([\w.\-]+)/i)||[])[1]||'',rows:TP});
  }catch(e){alert('Puente: '+e.message)}}
  if(window.__PUENTE_FAB_ONLY){
    if(window.__puFab)return;window.__puFab=1;
    var b=document.createElement('button');b.textContent='🔗 Puente';
    b.style.cssText='position:fixed;right:16px;bottom:16px;z-index:99999;padding:10px 16px;border:0;border-radius:24px;background:#0b6b6b;color:#fff;font:600 15px sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer';
    b.onclick=run;document.body.appendChild(b);return}
  run();
})();
