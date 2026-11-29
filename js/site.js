(function(){
  "use strict";
  var path = window.location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('nav.main a');
  links.forEach(function(a){
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('on');
  });
  var clock = document.getElementById('utcClock');
  function tick(){
    if (!clock) return;
    var d = new Date();
    function pad(n){ return (n < 10 ? '0' : '') + n; }
    clock.textContent = pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ':' + pad(d.getUTCSeconds()) + ' UTC';
  }
  tick(); setInterval(tick, 1000);
})();
