// Mobile menu
var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav-links');
btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')});
// Demo form: no backend. Replace with your form service (see README).
var f=document.getElementById('contact-form');
f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.note').textContent='Thanks. This is a demo form, nothing was sent.';f.reset()});

// Motion: scroll reveals, glitch bars, hero intro, typed code
(function(){
var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
if(reduce||!('IntersectionObserver' in window))return;
document.documentElement.classList.add('js');
function idx(list,attr){[].forEach.call(list,function(el,i){el.style.setProperty(attr||'--i',i)})}
idx(document.querySelectorAll('.hero .chips li'));idx(document.querySelectorAll('.hero .icons li'));idx(document.querySelectorAll('.hero .btns .btn'));
// typed code snippets
[].forEach.call(document.querySelectorAll('.code'),function(pre,n){
  var full=pre.textContent,i=0;pre.textContent='';pre.classList.add('caret');
  setTimeout(function(){var t=setInterval(function(){i+=2;pre.textContent=full.slice(0,i);if(i>=full.length){clearInterval(t);setTimeout(function(){pre.classList.remove('caret')},900)}},22)},500+n*400);
});
// reveal targets
var groups=[
 ['.sec>.label,.closing>h2','.sec>h2'],
 ['.about-grid>*,.two>*','.entry','.edu .card,.exp','.cert','.proj','.contact>*','.cards4>li','.flow li','.closing>.btn,.closing>p']
];
[].forEach.call(document.querySelectorAll('.sec>h2,.closing>h2'),function(h){var w=document.createElement('span');w.className='wipe';while(h.firstChild)w.appendChild(h.firstChild);h.appendChild(w)});
var els=[];
[].forEach.call(document.querySelectorAll('.sec,.closing'),function(sec){
  var n=0;
  sec.querySelectorAll(':scope>.label,:scope>h2,.two>*,.entry,.edu .card,.exp,.cert,.proj,.contact>*,.cards4>li,.closing>.btn,.closing>a.btn,.gal>*').forEach(function(el){
    if(el.hasAttribute('data-r'))return;
    el.setAttribute('data-r','');
    el.style.setProperty('--d',(el.matches('h2,.label')?0:el.matches('.cert,.proj')?.3+(n%2)*.1:.35+Math.min(n,9)*.1)+'s');
    if(!el.matches('h2,.label'))n++;
    els.push(el);
  });
});
// glitch bars on headings
var cols=['var(--teal)','var(--orange)','var(--yellow)'];
[].forEach.call(document.querySelectorAll('h2[data-r]'),function(h){
  var w=document.createElement('span');w.setAttribute('aria-hidden','true');w.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:visible';
  h.style.position='relative';
  cols.forEach(function(c,i){var b=document.createElement('i');b.className='gb';b.style.background=c;b.style.width=(70+i*40)+'px';b.style.top=(18+i*26)+'%';b.style.left=(i*60)+'px';w.appendChild(b)});
  h.appendChild(w);
});
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  var el=e.target;
  if(e.isIntersecting){el.classList.add('in');el.classList.remove('out');
    if(!el.matches('h2,.label')){var gb=el.querySelector(':scope>.gb2');if(!gb){gb=document.createElement('i');gb.className='gb2';gb.setAttribute('aria-hidden','true');gb.style.background=['var(--teal)','var(--orange)','var(--yellow)'][Math.floor(Math.random()*3)];el.appendChild(gb)}
      gb.classList.remove('go');void gb.offsetWidth;gb.style.animationDelay=(parseFloat(el.style.getPropertyValue('--d'))+.15)+'s';gb.classList.add('go');
      if(el.classList.contains('card')){clearTimeout(el._t);el._t=setTimeout(function(){el.classList.add('done')},1800)}}
    if(el.matches('h2')){[].forEach.call(el.querySelectorAll('.gb'),function(b,i){b.classList.remove('go');void b.offsetWidth;b.style.animationDelay=(i*.08)+'s';b.classList.add('go')})}
  }else{el.classList.remove('in','done');el.classList.toggle('out',e.boundingClientRect.top<0)}
})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(el){io.observe(el)});
})();

// Motion pass 2
(function(){
if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var d=document;
// scroll progress
var pb=d.createElement('div');pb.className='progress';pb.setAttribute('aria-hidden','true');d.body.appendChild(pb);
function onS(){var h=d.documentElement;pb.style.transform='scaleX('+(h.scrollTop/(h.scrollHeight-h.clientHeight||1))+')'}
addEventListener('scroll',onS,{passive:true});onS();
// scrollspy
var links=[].slice.call(d.querySelectorAll('nav a[href^="#"]'));
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
d.querySelectorAll('main section[id],section.sec[id]').forEach(function(s){spy.observe(s)});
// split hero name into letters
var h1=d.getElementById('hero-h');
if(h1){h1.setAttribute('aria-label',h1.textContent.replace(/\s+/g,' ').trim());var k=0;
 h1.querySelectorAll('.l1,.l2').forEach(function(l){var t=l.textContent;l.textContent='';l.setAttribute('aria-hidden','true');
  t.split('').forEach(function(c,i){var s=d.createElement('span');s.className='ch';s.style.setProperty('--k',i);s.textContent=c===' '?'\u00a0':c;l.appendChild(s)})})}
// flow step offsets
d.querySelectorAll('.flow li').forEach(function(li,i){li.style.setProperty('--s',i)});
// extra reveal targets: paragraphs, list items, figures not already handled
var n=0;d.querySelectorAll('.sec p:not(.label),.sec li:not(.entry):not(.cert):not(.proj),.sec form label,.edu .chips li').forEach(function(el){
 if(el.hasAttribute('data-r')||el.closest('[data-r]:not(.two)')&&el.closest('.card,.entry,.flow,.chips,.cert,.proj'))return;
});
// tilt cards with the mouse
if(matchMedia('(hover:hover)').matches){
 d.querySelectorAll('.proj,.cert').forEach(function(c){
  c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.rotate=(x*2.2)+'deg';c.style.translate=(x*4)+'px '+(y*4)+'px'});
  c.addEventListener('mouseleave',function(){c.style.rotate='';c.style.translate=''});
 });
 // magnetic buttons
 d.querySelectorAll('.btns .btn,.closing .btn').forEach(function(b){
  b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.15)+'px '+((e.clientY-r.top-r.height/2)*.25)+'px'});
  b.addEventListener('mouseleave',function(){b.style.translate=''});
 });
}
// parallax on deco + facts
var deco=d.querySelectorAll('.deco-t,.deco-b'),tk=false;
addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){var y=scrollY;if(y<1200){deco.forEach(function(e,i){e.style.translate=(i?-1:1)*y*.06+'px 0'})}tk=false})},{passive:true});
})();

// certificate lightbox
(function(){var lb=document.getElementById('lb');if(!lb)return;var im=lb.querySelector('img'),last;
function close(){lb.hidden=true;if(last)last.focus()}
document.addEventListener('click',function(e){var b=e.target.closest('.thumb-img');if(b){last=b;im.src=b.getAttribute('data-full');im.alt=b.getAttribute('aria-label');lb.hidden=false;lb.querySelector('.lb-x').focus();return}
 if(e.target===lb||e.target.closest('.lb-x'))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close()});})();

// Media slots: project videos. Drop files into assets/projects (see README).
(function(){
document.querySelectorAll('.proj[data-media]').forEach(function(card){
  var slug=card.getAttribute('data-media'),ed=card.querySelector('.editor');if(!ed)return;
  var v=document.createElement('video');v.className='pvid';v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='metadata';v.poster='assets/projects/'+slug+'.jpg';
  v.setAttribute('aria-label','Preview video of '+card.querySelector('h3').textContent);v.hidden=true;
  var src=document.createElement('source');src.src='assets/projects/'+slug+'.mp4';src.type='video/mp4';v.appendChild(src);
  var done=false;
  function ok(){if(done)return;done=true;v.hidden=false;card.classList.add('has-media');ed.parentNode.insertBefore(v,ed);
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.3}).observe(v)}else{var p=v.play();if(p&&p.catch)p.catch(function(){})}}
  v.addEventListener('loadeddata',ok);src.addEventListener('error',function(){
    // no video: try the poster image alone
    var im=new Image();im.onload=function(){if(done)return;done=true;var i2=document.createElement('img');i2.className='pvid';i2.src=im.src;i2.alt='Screenshot of '+card.querySelector('h3').textContent;card.classList.add('has-media');ed.parentNode.insertBefore(i2,ed)};im.src='assets/projects/'+slug+'.jpg'});
  ed.parentNode.insertBefore(v,ed);
});
})();
