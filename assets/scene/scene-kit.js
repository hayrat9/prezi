(function(){
  var api = impress();
  var steps = Array.prototype.slice.call(document.querySelectorAll('#impress .step'));
  var names = steps.map(function(s){return s.getAttribute('data-name')||s.id;});
  var dotsEl=document.getElementById('hudDots'), nameEl=document.getElementById('hudName');
  steps.forEach(function(){var d=document.createElement('span');d.className='dot';dotsEl.appendChild(d);});
  var dots=dotsEl.children;
  function paint(i){for(var k=0;k<dots.length;k++){dots[k].className='dot'+(k===i?' on':(k<i?' done':''));}nameEl.textContent=names[i]||'';}
  document.addEventListener('impress:stepenter',function(e){
    var i=steps.indexOf(e.target); paint(i);
    var id=e.target.getAttribute('data-node');
    var frames=document.querySelectorAll('.frame');
    for(var k=0;k<frames.length;k++){frames[k].classList.toggle('is-active',frames[k].getAttribute('data-node')===id);}
    var kind=e.target.getAttribute('data-kind');
    document.body.classList.toggle('mode-overview',kind==='overview');
  });
  api.init();
  document.addEventListener('keydown',function(e){
    var t=(e.target&&e.target.tagName)||''; if(/INPUT|TEXTAREA|SELECT/.test(t)||(e.target&&e.target.isContentEditable))return;
    if(e.key==='o'||e.key==='O'||e.key==='щ'||e.key==='Щ'){api.goto(0);} else if(e.key==='Home'){api.goto(0);} else if(e.key==='End'){api.goto(steps.length-1);} });
  window.__preziKit={count:steps.length,ids:steps.map(function(s){return s.id;}),names:names,goto:function(i){api.goto(i);}};
})();