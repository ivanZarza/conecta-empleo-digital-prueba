/* app.js
   - Muestra por alert en qué modo está el documento (quirks/standards).
   - Escribe la hora actual en consola.
   - Muestra la hora en la página (refrescando cada segundo) y recarga la página cada 10s.
*/
(function(){
  'use strict';

  // c) Modo de funcionamiento del documento
  function modoDocumento(){
    // document.compatMode: "CSS1Compat" (standards), "BackCompat" (quirks)
    return (document.compatMode === 'CSS1Compat') ? 'Standards Mode' :
           (document.compatMode === 'BackCompat') ? 'Quirks Mode' : document.compatMode;
  }
  // Mostrar el modo mediante alert al cargar
  window.addEventListener('load', function(){
    alert('Modo de funcionamiento: ' + modoDocumento());
  });

  // d) Hora actual en consola (HH:MM:SS)
  function dos(n){ return (n<10?'0':'') + n; }
  function horaCadena(d){
    return [dos(d.getHours()), dos(d.getMinutes()), dos(d.getSeconds())].join(':');
  }
  function logHora(){ console.log('[Hora actual]', horaCadena(new Date())); }
  logHora(); // una vez al cargar
  setInterval(logHora, 1000); // y cada segundo

  // e) Mostrar hora en la página y refrescar cada 10 s
  var clockEl = document.getElementById('clock');
  function pintarHora(){
    if (!clockEl) return;
    var now = new Date();
    clockEl.textContent = 'Hora actual: ' + horaCadena(now);
  }
  pintarHora();
  setInterval(pintarHora, 1000);

  // Refresco automático de la página cada 10 segundos
  setInterval(function(){ location.reload(); }, 10000);
})();
