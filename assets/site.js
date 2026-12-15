
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* intro */
var intro=$('#intro');
if(intro){var seen=false;try{seen=sessionStorage.getItem('lcc-i')}catch(e){}
 if(seen||reduce){intro.remove()}else{
  var done=function(){intro.classList.add('out');try{sessionStorage.setItem('lcc-i','1')}catch(e){}setTimeout(function(){intro.remove()},600)};
  var t=setTimeout(done,2100);
  ['click','keydown','touchstart'].forEach(function(ev){window.addEventListener(ev,function f(){clearTimeout(t);done();window.removeEventListener(ev,f)},{once:true})});
 }}
/* header + progress */
var hdr=$('.hdr'),pg=$('#prog i');
function onScroll(){var y=window.scrollY||0;if(hdr)hdr.classList.toggle('stuck',y>40);var h=document.documentElement.scrollHeight-innerHeight;if(pg)pg.style.width=(h>0?y/h*100:0)+'%';proc()}
addEventListener('scroll',onScroll,{passive:true});
/* menu */
var mn=$('#mnav'),bg=$('.burger');
function openM(o){mn.classList.toggle('open',o);document.body.classList.toggle('noscroll',o);bg.setAttribute('aria-expanded',o);if(o){var x=$('.x',mn);x&&x.focus()}else bg.focus()}
if(bg){bg.addEventListener('click',function(){openM(true)});$('.x',mn).addEventListener('click',function(){openM(false)});
 $$('a',mn).forEach(function(a){a.addEventListener('click',function(){openM(false)})});
 addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open'))openM(false)})}
/* slideshows */
$$('.show').forEach(function(sh){var sl=$$('.slide',sh),dots=$('.dots',sh),i=0,tm,paused=false;
 if(dots){dots.innerHTML=sl.map(function(){return '<i></i>'}).join('')}
 var ds=$$('i',sh);
 function go(n){sl[i].classList.remove('on');ds[i]&&ds[i].classList.remove('on');i=(n+sl.length)%sl.length;sl[i].classList.add('on');ds[i]&&ds[i].classList.add('on')}
 go(0);
 function start(){clearInterval(tm);if(!reduce)tm=setInterval(function(){if(!paused)go(i+1)},5000)}
 start();
 var p=$('.pv',sh),n=$('.nx',sh);p&&p.addEventListener('click',function(){go(i-1);start()});n&&n.addEventListener('click',function(){go(i+1);start()});
 var host=sh.parentNode;['mouseenter','focusin'].forEach(function(e){host.addEventListener(e,function(){paused=true})});['mouseleave','focusout'].forEach(function(e){host.addEventListener(e,function(){paused=false})});
});
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);var c=e.target.querySelectorAll('[data-count]');c.forEach(count)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(function(el){io.observe(el)});
function count(el){if(el.dataset.done)return;el.dataset.done=1;var to=parseFloat(el.dataset.count),dec=(el.dataset.dec|0),t0=performance.now(),d=1400;
 if(reduce){el.textContent=to.toFixed(dec);return}
 (function f(t){var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=(to*e).toFixed(dec);if(k<1)requestAnimationFrame(f)})(t0)}
/* process */
function proc(){var p=$('.proc');if(!p)return;var r=p.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height+innerHeight*.2)));var l=$('.line i',p);if(l)l.style.width=(k*100)+'%';$$('.step',p).forEach(function(s,j){s.classList.toggle('lit',k>(j+.4)/3.4)})}
/* gallery lightbox */
var lb=$('#lb'),items=$$('[data-lb]'),li=0,opener=null;
if(lb&&items.length){var im=$('img',lb);
 function show(n){li=(n+items.length)%items.length;var b=items[li];im.src=b.dataset.lb;im.alt=b.dataset.alt||''}
 function open(n,o){opener=o;show(n);lb.classList.add('open');document.body.classList.add('noscroll');$('.lx',lb).focus()}
 function close(){lb.classList.remove('open');document.body.classList.remove('noscroll');opener&&opener.focus()}
 items.forEach(function(b,n){b.addEventListener('click',function(){open(n,b)})});
 $('.lx',lb).addEventListener('click',close);$('.lp',lb).addEventListener('click',function(){show(li-1)});$('.ln',lb).addEventListener('click',function(){show(li+1)});
 lb.addEventListener('click',function(e){if(e.target===lb)close()});
 addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1);
  if(e.key==='Tab'){var f=$$('button',lb);var a=document.activeElement,ix=f.indexOf(a);e.preventDefault();f[(ix+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(li+(d<0?1:-1))});
}
/* planner */
var pl=$('#planner');
if(pl){var rg=$('#len',pl),run=$('.run i',pl),rb=$('.run b',pl);
 function upd(){var v=+rg.value;run.style.width=(8+(v-25)/475*88)+'%';rb.textContent=v+' ft'}
 rg&&rg.addEventListener('input',upd);upd();
 function body(){var f=new FormData(pl);var t=f.get('type')||'Not sure yet';var lines=['Project type: '+t];
  if(/seawall/i.test(t))lines.push('Approx. shoreline length: '+f.get('len')+' ft');
  lines.push('Town: '+(f.get('town')||''));lines.push('Name: '+(f.get('name')||''));lines.push('Phone: '+(f.get('phone')||''));if(f.get('msg'))lines.push('','Notes: '+f.get('msg'));return lines.join('\n')}
 pl.addEventListener('submit',function(e){e.preventDefault();var s=encodeURIComponent('Free estimate request - '+(new FormData(pl).get('type')||'project'));location.href='mailto:'+pl.dataset.mail+'?subject='+s+'&body='+encodeURIComponent(body())});
 var tx=$('#planText');tx&&tx.addEventListener('click',function(e){e.preventDefault();location.href='sms:'+pl.dataset.sms+'?&body='+encodeURIComponent(body())});
}
/* live open status */
var lv=$$('.live');
if(lv.length){var now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));var d=now.getDay(),h=now.getHours()+now.getMinutes()/60;var open=d>=1&&d<=6&&h>=7&&h<18;
 var days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];var mo=now.toLocaleString('en-US',{month:'short'});
 lv.forEach(function(e){e.classList.toggle('closed',!open);e.querySelector('span').textContent=days[d]+', '+mo+' '+now.getDate()+' - '+(open?'We are open until 6:00 PM':(d===0?'Closed today, back Monday at 7:00 AM':'Closed now, open at 7:00 AM'))});
 $$('.hours tr').forEach(function(tr){if(+tr.dataset.d===d)tr.classList.add('today')});}
/* ambient canvas */
var cv=$('.hero canvas');
if(cv&&!reduce){var c=cv.getContext('2d'),W,H,ps=[];
 function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}rs();addEventListener('resize',rs);
 for(var k=0;k<48;k++)ps.push({x:Math.random(),y:Math.random(),r:1+Math.random()*3.2,s:.0002+Math.random()*.0006,w:Math.random()*6});
 (function f(t){c.clearRect(0,0,W,H);ps.forEach(function(p){p.y-=p.s*16;if(p.y<-.05){p.y=1.05;p.x=Math.random()}var x=p.x*W+Math.sin(t/1400+p.w)*14,y=p.y*H;c.beginPath();c.arc(x,y,p.r,0,6.3);c.strokeStyle='rgba(180,225,240,.55)';c.lineWidth=1.2;c.stroke();c.fillStyle='rgba(180,225,240,.08)';c.fill()});requestAnimationFrame(f)})(0)}
/* preview tab */
var pt=$('.prev-tab');if(pt){try{if(sessionStorage.getItem('lcc-pt'))pt.remove()}catch(e){}var pb=$('button',pt);pb&&pb.addEventListener('click',function(){pt.remove();try{sessionStorage.setItem('lcc-pt','1')}catch(e){}})}
/* easter egg */
var lg=$('.logo'),cl=0,ct;
if(lg){lg.addEventListener('click',function(e){cl++;clearTimeout(ct);ct=setTimeout(function(){cl=0},1200);if(cl>=5){e.preventDefault();cl=0;var f=$('#flood');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}})}
onScroll();
})();
