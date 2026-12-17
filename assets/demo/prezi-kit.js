(function(){
  var api = impress();
  var steps = Array.prototype.slice.call(document.querySelectorAll('#impress .step'));
  var names = steps.map(function(s){return s.getAttribute('data-name')||s.id;});
  var dotsEl = document.getElementById('hudDots'), nameEl = document.getElementById('hudName');
  steps.forEach(function(){var d=document.createElement('span');d.className='dot';dotsEl.appendChild(d);});
  var dots = dotsEl.children;
  function paint(i){
    for(var k=0;k<dots.length;k++){dots[k].className='dot'+(k===i?' on':(k<i?' done':''));}
    nameEl.textContent=names[i]||'';
  }
  document.addEventListener('impress:stepenter', function(e){
    var i = steps.indexOf(e.target);
    paint(i);
    // подсветка «родителя» для подтопика: планета 3 остаётся яркой
    document.getElementById('s3').classList.toggle('is-parent', e.target.id==='s3a');
  });
  api.init();
  document.addEventListener('keydown', function(e){
    if(e.key==='o'||e.key==='O'||e.key==='щ'||e.key==='Щ'){api.goto('ov0');}
    else if(e.key==='Home'){api.goto(0);}
    else if(e.key==='End'){api.goto(steps.length-1);}
  });
  // API для скриншотов/видео-экспорта (см. tools/export.mjs)
  window.__preziKit = {count: steps.length, ids: steps.map(function(s){return s.id;}), names: names,
    goto: function(i){api.goto(i);} };
})();