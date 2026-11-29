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
  var cd = document.getElementById('expCd');
  function cdTick(){
    if (!cd) return;
    var now = new Date();
    var end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
    var s = Math.max(0, Math.floor((end - now.getTime()) / 1000));
    function pad2(n){ return (n < 10 ? '0' : '') + n; }
    cd.textContent = pad2(Math.floor(s / 3600)) + ':' + pad2(Math.floor((s % 3600) / 60)) + ':' + pad2(s % 60);
  }
  if (cd){ cdTick(); setInterval(cdTick, 1000); }
  var copyBtns = document.querySelectorAll('.copybtn');
  copyBtns.forEach(function(b){
    b.addEventListener('click', function(){
      var url = new URL(b.getAttribute('data-copy'), window.location.href).href;
      function done(){
        var old = b.textContent;
        b.textContent = 'LINK COPIED'; b.classList.add('done');
        setTimeout(function(){ b.textContent = old; b.classList.remove('done'); }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = url; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta); done();
      }
    });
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
