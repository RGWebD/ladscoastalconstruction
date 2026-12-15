window.LCC_H={"p21":[800,551,1,"Timber-framed gabion basket being filled with rock on a sandy beach below tiki huts"],"p22":[800,450,1,"Excavator working beside a new wall at a pond at sunset"],"p23":[800,551,1,"Long concrete-capped seawall with rock riprap along the water"],"p24":[800,551,1,"Stepped concrete block slope along a pond bank with fresh red clay"],"p27":[800,551,1,"Stepped concrete block spillway leading down to the water"],"p28":[500,500,0,"Excavator and crew working in a water-filled trench on a project site"],"p29":[800,1067,1,"Rock shoreline and bank beside the water with palm trees and a waterfront home"],"p31":[800,1067,1,"Commercial building under construction with an excavator working the site"],"p32":[800,590,1,"Vacant commercial space with a front counter and checkered floor before renovation"],"p33":[800,600,1,"Large commercial interior with the concrete slab being prepared for new work"],"p34":[800,1067,1,"Crew placing and finishing a concrete slab inside a commercial building"],"p35":[800,1067,1,"Glass entrance door of the Lad’s Coastal Construction office with green landscaping"],"p36":[800,1067,1,"Excavator tearing down a green house beside a large oak tree"],"p37":[800,1067,1,"Eroded dune and wooden handrail beside a beach access road"],"p38":[800,1067,1,"Wooden beach access stairs in the dunes with safety cones"],"p39":[800,600,1,"Brick-paved plaza in front of a low commercial building"],"p40":[800,1067,1,"Orange excavator working on a rock revetment at the beach"],"p41":[800,1067,1,"Excavators and a loader at a beach access site at sunset"],"p42":[800,1067,1,"Concrete seawall along a bay shoreline with traffic cones"],"p43":[800,1067,1,"Concrete seawall repair beside the water with a yellow silt barrier"],"p44":[800,1067,1,"Rock-lined pond edge beside a grassy park path"],"p45":[800,1348,1,"Rear of a compact excavator with company lettering"],"p46":[800,1067,1,"Bobcat equipment and a work truck parked along a brick street"],"p47":[800,1067,1,"Large rock riprap along a grassy shoreline beside the water"],"p48":[800,551,1,"Rock-filled gabion mattress laid down a sandy beach"],"p49":[800,1067,1,"Foundation trench with rebar and stakes behind a white house"],"p50":[800,551,1,"Rock-lined drainage canal running beside a grassy bank"],"p51":[500,500,0,"White vinyl sheet piles with a timber cap at a new seawall"],"p52":[800,1067,1,"Eroded shoreline bank with a wooden rail beside the water"],"p53":[800,551,1,"Stepped concrete channel with a rock bottom under construction"],"p54":[581,400,0,"Block retaining wall above a rocky beach with a hillside behind"],"p55":[800,551,1,"Concrete beach wall with a tiki hut above the surf"],"p56":[800,1067,1,"Curbed shoreline wall in the water beside a grassy bank"],"p57":[800,551,1,"Crew placing rock on a gabion slope beside a dirt access road"],"p58":[800,1422,0,"Long narrow trench with piping and equipment tracks"],"p59":[692,1227,0,"Excavator driving a helical pile into the ground beside the water"],"p60":[800,411,1,"Coastal bluff with a fence line running above the water"],"p61":[773,532,0,"White geotextile bags stacked on a beach with a pier in the distance"],"p62":[800,550,0,"Backhoe working behind rock-filled gabion baskets on the beach"],"p63":[800,551,1,"Rock-lined channel with grass banks on both sides"],"p64":[800,1067,1,"Dirt slope with a concrete ramp leading down to the water"],"p65":[800,1067,1,"Overcast pond shoreline with large rocks along the edge"],"p66":[800,600,1,"Paved path along a pond with a rock edge and grass"],"p67":[800,551,1,"Gabion rock wall below tiki huts on the beach"]};window.LCC_SB={"url": "https://sadqkipatccvbyqgozvx.supabase.co", "key": "sb_publishable_5gusj2BBNImphlCbxOEt4w_DQFCJfBg"};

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
/* photo manifest */
var SB=(document.currentScript&&document.currentScript.src||'').replace(/assets\/site\.js.*$/,'');
var H=window.LCC_H||{};
function abs(u){return /^(data:|https?:|\/)/.test(u)?u:SB+u}
function rsv(p,libs){var u=libs&&libs[p];if(u&&u.s){return {s:abs(u.s),l:u.l?abs(u.l):null,w:u.w,h:u.h,alt:u.alt||''}}var h=H[p];if(h){return {s:SB+'assets/img/'+p+'-800.webp',l:h[2]?SB+'assets/img/'+p+'-1600.webp':null,w:h[0],h:h[1],alt:h[3]||''}}return null}
function imgOf(e){return e.tagName==='IMG'?e:e.querySelector('img')}
function capSet(e,c){var o=e.querySelector(':scope>.pcap');if(o)o.remove();c=(c||'').trim();e.dataset.cap=c;if(!c)return;if(getComputedStyle(e).position==='static')e.style.position='relative';var s=document.createElement('span');s.className='pcap';s.textContent=c;e.appendChild(s)}
function setItem(e,it,libs){var r=rsv(it.p,libs),im=imgOf(e);if(!r||!im)return;im.src=r.s;if(r.l)im.srcset=r.s+' 800w, '+r.l+' 1600w';else im.removeAttribute('srcset');if(r.w){im.width=r.w;im.height=r.h}im.alt=it.alt!=null?it.alt:r.alt;e.dataset.p=it.p;capSet(e,it.cap);if(e.dataset.lb!==undefined){e.dataset.lb=r.l||r.s;e.dataset.alt=im.alt}}
var FX=/\.(cards|collage|feature|photo|rows|areacards)$/;
function sigEl(e){return e.classList.contains('emp')?'-':e.dataset.p+'|'+imgOf(e).alt+'|'+(e.dataset.cap||'')}
function sigIt(it,libs){if(!it||!it.p)return '-';var r=rsv(it.p,libs);return it.p+'|'+(it.alt!=null?it.alt:(r?r.alt:''))+'|'+((it.cap||'').trim())}
function collapse(els){var seen=[];els.forEach(function(e){var ph=e.closest('.ph');if(!ph||seen.indexOf(ph)>-1)return;seen.push(ph);var all=$$('[data-g]',ph),hid=all.length>0&&all.every(function(x){return x.classList.contains('emp')});ph.classList.toggle('emp',hid);var sp=ph.closest('.split');if(sp)sp.classList.toggle('nophoto',hid)})}
function applyGroup(gid,items,libs){var els=$$('[data-g="'+gid+'"]');if(!els.length||!Array.isArray(items))return false;
 var cur=els.map(sigEl).join('~');
 if(FX.test(gid)){var want=els.map(function(e,i){return sigIt(items[i],libs)}).join('~');if(cur===want)return false;
  els.forEach(function(e,i){var it=items[i];if(!it||!it.p){e.classList.add('emp');return}e.classList.remove('emp');setItem(e,it,libs)});collapse(els);return true}
 var cont=els[0].parentNode,w2=(items.length?items.map(function(i){return sigIt(i,libs)}):['-']).join('~');if(cur===w2)return false;
 if(!items.length){if(/\.hero$/.test(gid))return false;while(els.length>1)els.pop().remove();els[0].classList.add('emp');cont.classList.add('emp');return true}
 cont.classList.remove('emp');els.forEach(function(e){e.classList.remove('emp')});
 while(els.length<items.length){var last=els[els.length-1],c=last.cloneNode(true);c.classList.add('in');c.classList.remove('on');last.parentNode.insertBefore(c,last.nextSibling);els.push(c)}
 while(els.length>items.length){els.pop().remove()}
 els.forEach(function(e,i){setItem(e,items[i],libs)});return true}
function applyAll(groups,libs,skip){var ch=[];Object.keys(groups).forEach(function(g){if(skip&&skip[g])return;if(applyGroup(g,groups[g],libs))ch.push(g)});
 $$('.show').forEach(function(sh){var f=sh.querySelector('[data-g]');if(sh._refresh&&f&&ch.indexOf(f.dataset.g)>-1)sh._refresh()});return ch}
var SBC=window.LCC_SB||null,LK='lcc-live-v1',LC=null;
try{LC=JSON.parse(localStorage.getItem(LK)||'null')}catch(e){}
if(LC&&LC.groups)applyAll(LC.groups,LC.uploads||{},null);
/* slideshows */
$$('.show').forEach(function(sh){var sl=[],dots=$('.dots',sh),i=0,tm,paused=false,ds=[];
 function go(n){if(!sl.length)return;sl[i]&&sl[i].classList.remove('on');ds[i]&&ds[i].classList.remove('on');i=(n+sl.length)%sl.length;sl[i].classList.add('on');ds[i]&&ds[i].classList.add('on')}
 function build(){sl=$$('.slide',sh);sl.forEach(function(x){x.classList.remove('on')});if(dots){dots.innerHTML=sl.map(function(){return '<i></i>'}).join('')}ds=$$('i',dots||sh);i=0;go(0)}
 build();sh._refresh=build;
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
var lb=$('#lb'),items=$$('[data-lb]:not(.emp)'),li=0,opener=null;
if(lb&&items.length){var im=$('img',lb);
 function show(n){li=(n+items.length)%items.length;var b=items[li];im.src=b.dataset.lb;im.alt=b.dataset.alt||'';var lc=lb.querySelector('.lcap'),c=(b.dataset.cap||'').trim();if(lc)lc.remove();if(c){lc=document.createElement('div');lc.className='lcap';lc.textContent=c;lb.appendChild(lc)}}
 function open(n,o){opener=o;show(n);lb.classList.add('open');document.body.classList.add('noscroll');$('.lx',lb).focus()}
 function close(){lb.classList.remove('open');document.body.classList.remove('noscroll');opener&&opener.focus()}
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-lb]');if(b){items=$$('[data-lb]:not(.emp)');open(items.indexOf(b),b)}});
 $('.lx',lb).addEventListener('click',close);$('.lp',lb).addEventListener('click',function(){show(li-1)});$('.ln',lb).addEventListener('click',function(){show(li+1)});
 lb.addEventListener('click',function(e){if(e.target===lb)close()});
 addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1);
  if(e.key==='Tab'){var f=$$('button',lb);var a=document.activeElement,ix=f.indexOf(a);e.preventDefault();f[(ix+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(li+(d<0?1:-1))});
}
/* lead form: mailto fallback now, real endpoint later.
   Config lives in build.py: FORM_ENDPOINT. Empty = open a pre-filled email to jeffrey@ladsconstructionllc.com (nothing is sent from the page).
   Set FORM_ENDPOINT to a Formspree / Web3Forms / serverless POST URL and rebuild: the same fields are POSTed as FormData, no JS change needed. */
$$('form.qform').forEach(function(f){
 var err=$('.ferr',f),ok=$('.fok',f);
 function v(n){var e=f.elements[n];return e?String(e.value||'').trim():''}
 function bad(el,msg){err.textContent=msg;if(el){el.setAttribute('aria-invalid','true');el.focus()}}
 function lines(){var l=['Name: '+v('name'),'Phone: '+v('phone')];if(f.elements.email)l.push('Email: '+v('email'));l.push('Town: '+v('town'),'Service: '+v('service'));var pr=f.querySelector('input[name=pref]:checked');l.push('Preferred contact: '+(pr?pr.value:'Call'));if(v('msg'))l.push('','Project details:',v('msg'));l.push('','Sent from the Lad\u2019s Coastal Construction website form.');return l.join('\n')}
 function done(html){ok.innerHTML=html;ok.hidden=false;ok.scrollIntoView({block:'nearest',behavior:'smooth'})}
 function fallback(){var sub='Free estimate request: '+v('service')+' in '+v('town');done('Your email app should open with your details filled in. Press <strong>Send</strong> there to reach Jeffrey. Nothing has been sent from this page yet. No email app? <a href="tel:'+f.dataset.tel+'">Call Jeffrey</a> or <a href="'+f.dataset.sms+'">text Jeffrey</a>.');location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(lines())}
 f.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid')){e.target.removeAttribute('aria-invalid');err.textContent=''}});
 f.addEventListener('submit',function(e){e.preventDefault();err.textContent='';ok.hidden=true;$$('[aria-invalid]',f).forEach(function(x){x.removeAttribute('aria-invalid')});
  if(v('website'))return done('Thank you.');
  var nm=f.elements.name,ph=f.elements.phone,em=f.elements.email,pd=v('phone').replace(/\D/g,''),mail=v('email');
  if(!v('name'))return bad(nm,'Please tell us your name.');
  if(!pd&&!mail)return bad(ph,'Please add a phone number'+(em?' or an email':'')+' so Jeffrey can reach you.');
  if(v('phone')&&pd.length<7)return bad(ph,'That phone number looks too short. Please check it.');
  if(mail&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail))return bad(em,'That email address does not look right. Please check it.');
  var ep=f.dataset.endpoint;
  if(!ep)return fallback();
  var btn=$('button[type=submit]',f);btn.disabled=true;
  fetch(ep,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){btn.disabled=false;if(r.ok){f.reset();done('Thank you. Jeffrey will get back to you by '+(v('pref')||'phone')+' soon.')}else fallback()}).catch(function(){btn.disabled=false;fallback()})});
});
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
/* published manifest */
if(window.fetch&&$('[data-g]')){
 /* live state from Supabase (anon read), static photos.json as the fallback; static HTML is the first paint */
 var live=null,man=null,pend=2;
 function fin(){if(--pend)return;var st=man&&man.sections?man:null,g={},libs={};
  if(st){st.sections.forEach(function(s){(s.groups||[]).forEach(function(x){g[x.id]=x.items})});libs=Object.assign({},st.library)}
  if(live){Object.keys(live.groups||{}).forEach(function(k){g[k]=live.groups[k]});libs=Object.assign(libs,live.uploads||{});applyAll(g,libs,null);try{localStorage.setItem(LK,JSON.stringify({groups:live.groups||{},uploads:live.uploads||{}}))}catch(e){}}
  else if(!(LC&&LC.groups)&&st){applyAll(g,libs,null)}}
 var ac=window.AbortController?new AbortController():null,tm2=setTimeout(function(){ac&&ac.abort()},5000);
 if(SBC)fetch(SBC.url+'/rest/v1/lcc_site_photos?id=eq.live&select=data',{headers:{apikey:SBC.key},cache:'no-store',signal:ac?ac.signal:undefined}).then(function(r){clearTimeout(tm2);if(!r.ok)throw 0;return r.json()}).then(function(a){if(a&&a[0]&&a[0].data&&a[0].data.groups)live=a[0].data}).catch(function(){}).then(fin);else fin();
 fetch(SB+'photos.json').then(function(r){return r.ok?r.json():null}).then(function(m){man=m}).catch(function(){}).then(fin)}
/* preview tab */
var pt=$('.prev-tab');if(pt){try{if(sessionStorage.getItem('lcc-pt'))pt.remove()}catch(e){}var pb=$('button',pt);pb&&pb.addEventListener('click',function(){pt.remove();try{sessionStorage.setItem('lcc-pt','1')}catch(e){}})}
/* easter egg */
var lg=$('.logo'),cl=0,ct;
if(lg){lg.addEventListener('click',function(e){cl++;clearTimeout(ct);ct=setTimeout(function(){cl=0},1200);if(cl>=5){e.preventDefault();cl=0;var f=$('#flood');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}})}
onScroll();
})();
