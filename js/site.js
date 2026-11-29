(function(){
  "use strict";
  var path = window.location.pathname.split('/').pop() || 'index.html';
  if (path === '') path = 'index.html';
  var links = document.querySelectorAll('nav.rail a');
  links.forEach(function(a){
    var href = a.getAttribute('href') || '';
    var parts = href.split('#');
    var file = parts[0] || 'index.html';
    var on = file === path && (!parts[1] || ('#' + parts[1]) === window.location.hash);
    if (on) a.classList.add('on');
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
