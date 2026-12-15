window.LCC_SB={"url": "https://sadqkipatccvbyqgozvx.supabase.co", "key": "sb_publishable_5gusj2BBNImphlCbxOEt4w_DQFCJfBg", "email": "jeffrey@ladsconstructionllc.com"};
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var body=document.body,CFG=window.LCC_SB||{},SBU=CFG.url,AK=CFG.key,EMAIL=CFG.email,KEY='lcc-draft-v5',SK='lcc-sb-session',BKT='lcc-photos';
var SB=location.pathname.replace(/admin\/?(index\.html)?$/,'');
var M=null,OV={v:2,groups:{},uploads:{}},LIVE={v:2,groups:{},uploads:{}},UNDO=[],lastSnap='',cur=null,query='',libCb=null,libMode='browse',fileCb=null,saveT=0;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clone(o){return JSON.parse(JSON.stringify(o))}
function norm(o){return JSON.stringify({g:o.groups||{},u:o.uploads||{}})}
function isDirty(){return norm(OV)!==norm(LIVE)}
function loadDraft(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.groups)return {v:2,groups:o.groups||{},uploads:o.uploads||{}}}catch(e){}return null}
function save(){var snap=JSON.stringify(OV);if(lastSnap&&snap!==lastSnap){UNDO.push(lastSnap);if(UNDO.length>40)UNDO.shift()}lastSnap=snap;
 try{if(isDirty())localStorage.setItem(KEY,snap);else localStorage.removeItem(KEY)}catch(e){toast('Browser storage is full. Publish or discard changes, then try again.',true)}updatePub();return true}
function undo(){if(!UNDO.length)return;var p=UNDO.pop();OV=JSON.parse(p);lastSnap=p;try{if(isDirty())localStorage.setItem(KEY,p);else localStorage.removeItem(KEY)}catch(e){}updatePub();renderAll();if(!$('#lib').hidden)renderLib();toast('Undone')}
function updatePub(){var d=isDirty(),b=$('#pubbar');if(!b)return;b.classList.toggle('dirty',d);$('#pubst').innerHTML=d?'<b>Unpublished changes.</b> Only you can see them until you press Publish.':'Live site is up to date.';$('#publish').disabled=!d;$('#undo').disabled=!UNDO.length}
function toast(t,bad){var e=$('#toast');e.textContent=t;e.className='show'+(bad?' bad':'');clearTimeout(toast._t);toast._t=setTimeout(function(){e.className=''},bad?6000:2600)}
/* login (Supabase Auth) */
var sess=null;
function authHdr(tk){return {apikey:AK,Authorization:'Bearer '+(tk||AK),'Content-Type':'application/json'}}
function setSess(j){sess={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000-60000};try{localStorage.setItem(SK,JSON.stringify({rt:sess.rt}))}catch(e){}}
async function signIn(pw){var r=await fetch(SBU+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:AK,'Content-Type':'application/json'},body:JSON.stringify({email:EMAIL,password:pw})});var j=await r.json().catch(function(){return {}});if(!r.ok){var e=new Error(j.error_description||j.msg||'login');e.bad=r.status===400||r.status===401;throw e}setSess(j)}
async function refresh(rt){var r=await fetch(SBU+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:AK,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:rt})});if(!r.ok)throw new Error('expired');setSess(await r.json())}
async function tok(){if(sess&&Date.now()<sess.exp)return sess.at;var st=null;try{st=JSON.parse(localStorage.getItem(SK)||'null')}catch(e){}var rt=(sess&&sess.rt)||(st&&st.rt);if(!rt)throw new Error('signed out');await refresh(rt);return sess.at}
function signedOut(){sess=null;try{localStorage.removeItem(SK)}catch(e){}}
var lf=$('#loginform');
lf.addEventListener('submit',async function(e){e.preventDefault();var err=$('#lerr'),pw=$('#pw').value,btn=lf.querySelector('button[type=submit]');err.textContent='';btn.disabled=true;
 try{await signIn(pw);$('#pw').value='';start()}
 catch(x){err.textContent=x.bad?'Incorrect password. Try again.':'Could not reach the sign-in service. Check your connection and try again.';var c=$('.lcard');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');$('#pw').select()}
 btn.disabled=false});
$('#showpw').addEventListener('click',function(){var p=$('#pw');p.type=p.type==='password'?'text':'password';this.textContent=p.type==='password'?'Show':'Hide'});
/* data */
function libAll(){var out={};Object.keys(M.library).forEach(function(k){var l=M.library[k];out[k]={id:k,s:SB+l.s,l:l.l?SB+l.l:null,w:l.w,h:l.h,alt:l.alt||'',up:false}});
 Object.keys(OV.uploads).forEach(function(k){var u=OV.uploads[k];out[k]={id:k,s:u.s,l:null,w:u.w,h:u.h,alt:u.alt||'',up:true,name:u.name||''}});return out}
function sections(){return M.sections}
function eff(g){return OV.groups[g.id]||g.items}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function setGroup(g,items,nosave){if(same(items,g.items))delete OV.groups[g.id];else OV.groups[g.id]=items;if(!nosave)save()}
function cnt(g){return eff(g).filter(function(i){return i.p}).length}
function secCount(s){return s.groups.reduce(function(n,g){return n+cnt(g)},0)}
function gDirty(g){return JSON.stringify(OV.groups[g.id]||null)!==JSON.stringify(LIVE.groups[g.id]||null)}
function secEdited(s){return s.groups.some(gDirty)}
function secCustom(s){return s.groups.some(function(g){return !!OV.groups[g.id]})}
function secRepeats(s){var c={};s.groups.forEach(function(g){eff(g).forEach(function(i){if(i.p)c[i.p]=(c[i.p]||0)+1})});return Object.keys(c).filter(function(k){return c[k]>1})}
function usage(){var u={};sections().forEach(function(s){s.groups.forEach(function(g){eff(g).forEach(function(i){if(i.p)(u[i.p]=u[i.p]||[]).push(s.title)})})});return u}
function findG(gid){var r=null;sections().forEach(function(s){s.groups.forEach(function(g){if(g.id===gid)r={s:s,g:g}})});return r}
/* start */
async function start(){
 $('#login').hidden=true;$('#app').hidden=false;
 if(!M){try{var r=await fetch(SB+'photos.json',{cache:'no-store'});M=await r.json()}catch(e){toast('Could not load photos.json',true);return}}
 try{var rr=await fetch(SBU+'/rest/v1/lcc_site_photos?id=eq.live&select=data',{headers:{apikey:AK},cache:'no-store'});var a=await rr.json();if(a&&a[0]&&a[0].data)LIVE={v:2,groups:a[0].data.groups||{},uploads:a[0].data.uploads||{}}}catch(e){toast('Could not load the live photo state. You can still look around, but Publish may fail.',true)}
 var d=loadDraft();OV=d||clone(LIVE);lastSnap=JSON.stringify(OV);UNDO=[];
 try{localStorage.removeItem('lcc-photos-v3');localStorage.removeItem('lcc-photos-v4')}catch(e){}
 cur=(location.hash||'').slice(1);if(!findSec(cur))cur=sections()[0].id;
 renderAll();updatePub();if(d&&isDirty())toast('Restored your unpublished changes from this browser.')}
function findSec(id){return sections().filter(function(s){return s.id===id})[0]}
function renderAll(){renderSide();renderMain();renderStats()}
function renderStats(){var n=0,ed=0;sections().forEach(function(s){n+=secCount(s);if(secEdited(s))ed++});
 $('#stats').innerHTML='<b>'+sections().length+'</b> pages &middot; <b>'+n+'</b> photo slots &middot; <b>'+ed+'</b> edited &middot; <b>'+Object.keys(OV.uploads).length+'</b> uploads'}
function hits(s){if(!query)return false;var q=query.toLowerCase();return s.title.toLowerCase().indexOf(q)>-1||s.groups.some(function(g){return eff(g).some(function(i){return (i.p+' '+i.alt).toLowerCase().indexOf(q)>-1})})}
function renderSide(){var q=query.toLowerCase(),h='',lastGrp='';
 var order=[['Pages',['home','about','reviews','gallery','contact']],['Services',null],['Service areas',null]];
 var items=sections().filter(function(s){return !q||hits(s)});
 var buckets={'Main pages':[],'Services':[],'Service areas':[]};
 items.forEach(function(s){var b=/^svc-|^services$/.test(s.id)?'Services':/^area/.test(s.id)?'Service areas':'Main pages';buckets[b].push(s)});
 Object.keys(buckets).forEach(function(k){if(!buckets[k].length)return;h+='<div class="sg">'+k+'</div>';buckets[k].forEach(function(s){var rep=secRepeats(s).length;
  h+='<button class="si'+(s.id===cur?' on':'')+'" data-sec="'+s.id+'"><span class="t">'+esc(s.title)+'</span>'+(secEdited(s)?'<i class="dot" title="Unpublished changes"></i>':'')+(rep?'<i class="warn" title="A photo repeats on this page">!</i>':'')+'<em>'+secCount(s)+'</em></button>'});});
 if(!items.length)h='<p class="none">No sections match "'+esc(query)+'".</p>';
 $('#seclist').innerHTML=h}
function gbHtml(g){var n=cnt(g);return (g.fixed?'':'<button class="btn sm" data-act="add" data-g="'+g.id+'"'+(eff(g).length>=g.max?' disabled':'')+'>+ Add photo</button>')+(OV.groups[g.id]?'<button class="btn sm ghost" data-act="rg" data-g="'+g.id+'">Reset group</button>':'')}
function groupHtml(s,g){var items=eff(g),fixed=g.fixed,max=g.max;var libs=libAll();var rep=secRepeats(s);var q=query.toLowerCase();var hero=/\.hero$/.test(g.id);
 var cards=items.map(function(it,i){var L=libs[it.p]||{s:'',alt:''};var dup=it.p&&rep.indexOf(it.p)>-1;var hit=q&&it.p&&(it.p+' '+it.alt).toLowerCase().indexOf(q)>-1;var emp=!it.p;
  var mv='<button data-act="mv" data-d="-1" title="Move earlier" aria-label="Move earlier"'+(i===0?' disabled':'')+'>&#9664;</button><button data-act="mv" data-d="1" title="Move later" aria-label="Move later"'+(i===items.length-1?' disabled':'')+'>&#9654;</button>';
  if(emp)return '<div class="pc empty" data-g="'+g.id+'" data-i="'+i+'"><div class="pn"><span>#'+(i+1)+'</span><span class="grip" aria-hidden="true">&#8942;&#8942;</span></div><div class="th emp-th"><span>No photo<br><small>This spot is hidden on the site</small></span></div><div class="ac">'+mv+'<button data-act="rep">Add photo</button><button class="dl" disabled>Delete</button></div></div>';
  return '<div class="pc'+(dup?' dup':'')+(hit?' hit':'')+'" draggable="true" data-g="'+g.id+'" data-i="'+i+'"><div class="pn"><span>#'+(i+1)+'</span>'+(dup?'<b title="This photo is used twice on this page">Repeat</b>':'')+'<span class="grip" aria-hidden="true">&#8942;&#8942;</span></div><div class="th"><img src="'+esc(L.s)+'" alt="'+esc(it.alt)+'" draggable="false"></div>'
  +'<label class="al">Alt text (screen readers only)<input type="text" data-alt value="'+esc(it.alt)+'" maxlength="200"></label><label class="al cp">Caption (optional, empty = no caption)<input type="text" data-cap value="'+esc(it.cap||'')+'" maxlength="140" placeholder="No caption"></label><div class="ac">'
  +mv+'<button data-act="rep">Replace</button><button data-act="del" class="dl">Delete</button></div></div>'}).join('');
 var hint=fixed?'Fixed layout, '+items.length+' spot'+(items.length>1?'s':'')+'. Replace, reorder or delete. Deleting lets you pick a replacement or leave the spot empty.':'Add or delete photos (up to '+max+'). Deleting closes the gap.'+(hero?' A slideshow needs at least one photo.':'');
 return '<section class="grp" id="g-'+g.id+'" data-gid="'+g.id+'"><div class="gh"><div><h3>'+esc(g.label)+' <span class="cn">'+cnt(g)+(fixed?'':' / '+max)+'</span></h3><p>'+hint+'</p></div><div class="gb">'
  +gbHtml(g)+'</div></div><div class="pg">'+cards+'</div></section>'}
function renderMain(){var s=findSec(cur);if(!s)return;var rep=secRepeats(s);
 var h='<div class="sh"><div><p class="crumb">Photo Manager / '+esc(s.title)+'</p><h2>'+esc(s.title)+'</h2><p class="meta"><b>'+secCount(s)+'</b> photos in '+s.groups.length+' group'+(s.groups.length>1?'s':'')+(secEdited(s)?' &middot; <span class="ed">unpublished changes</span>':'')+'</p></div><div class="sb2"><a class="btn sm" target="_blank" rel="noopener" href="'+SB+s.path+'">View live page</a>'+(secCustom(s)?'<button class="btn sm ghost" data-act="rs">Reset this page</button>':'')+'</div></div>';
 if(rep.length)h+='<div class="warnbar">Heads up: '+rep.length+' photo'+(rep.length>1?'s are':' is')+' used more than once on this page. The site avoids repeats, so you may want to swap one.</div>';
 h+=s.groups.map(function(g){return groupHtml(s,g)}).join('');
 $('#main').innerHTML=h;
 var hl=$('.pc.hit');if(hl&&query)hl.scrollIntoView({block:'center'})}
function gotoSec(id){cur=id;history.replaceState(null,'','#'+id);renderAll();$('#main').scrollTop=0;window.scrollTo(0,0);document.body.classList.remove('side-open')}
/* events */
$('#seclist').addEventListener('click',function(e){var b=e.target.closest('[data-sec]');if(b)gotoSec(b.dataset.sec)});
$('#q').addEventListener('input',function(){query=this.value.trim();renderSide();renderMain()});
$('#q').addEventListener('keydown',function(e){if(e.key==='Enter'){var f=sections().filter(hits)[0];if(f)gotoSec(f.id)}});
$('#sidebtn').addEventListener('click',function(){document.body.classList.toggle('side-open')});
$('#scrim').addEventListener('click',function(){document.body.classList.remove('side-open')});
$('#main').addEventListener('input',function(e){var inp=e.target.closest('[data-alt],[data-cap]');if(!inp)return;var isCap=inp.hasAttribute('data-cap');var pc=inp.closest('.pc'),f=findG(pc.dataset.g),items=eff(f.g).map(function(x){return {p:x.p,alt:x.alt,cap:x.cap||''}});if(isCap){items[+pc.dataset.i].cap=inp.value}else{items[+pc.dataset.i].alt=inp.value;pc.querySelector('img').alt=inp.value}clearTimeout(saveT);saveT=setTimeout(function(){setGroup(f.g,items);renderSide();renderStats();var gb=document.getElementById('g-'+f.g.id).querySelector('.gb');gb.innerHTML=gbHtml(f.g)},500)});
$('#main').addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||b.disabled)return;var act=b.dataset.act;
 var pc=b.closest('.pc'),gid=b.dataset.g||(pc&&pc.dataset.g)||'',f=gid?findG(gid):null,i=pc?+pc.dataset.i:-1;
 function items(){return eff(f.g).map(function(x){return {p:x.p,alt:x.alt,cap:x.cap||''}})}
 if(act==='mv'){var a=items(),d=+b.dataset.d,j=i+d;if(j<0||j>=a.length)return;var t=a[i];a[i]=a[j];a[j]=t;setGroup(f.g,a);renderAll();toast('Order changed. Press Publish to make it live.')}
 else if(act==='del'){var a=items(),hero=/\.hero$/.test(gid);
  if(f.g.fixed||(hero&&a.length<=1)){openLib('pick',function(id,L){var a=items();if(id===''){a[i]={p:'',alt:'',cap:''};toast('Photo removed. That spot is now empty.')}else{a[i]={p:id,alt:L.alt,cap:''};toast('Photo replaced.')}setGroup(f.g,a);renderAll()},(hero&&!f.g.fixed?'Pick a replacement for photo #'+(i+1)+' (a slideshow needs one photo)':'Delete photo #'+(i+1)+': pick a replacement, or leave the spot empty'),false,!(hero&&!f.g.fixed))}
  else{a.splice(i,1);setGroup(f.g,a);renderAll();toast('Photo deleted. Press Publish to make it live.')}}
 else if(act==='rep'){var it=items()[i];openLib('pick',function(id,L){var a=items();a[i]={p:id,alt:id===it.p?it.alt:L.alt,cap:id===it.p?(it.cap||''):''};setGroup(f.g,a);renderAll();toast('Photo replaced. Press Publish to make it live.')},'Replace photo #'+(i+1))}
 else if(act==='add'){openLib('pick',function(id,L){var a=items();a.push({p:id,alt:L.alt||'',cap:''});setGroup(f.g,a);renderAll();toast('Photo added')},'Add a photo to '+f.g.label,true)}
 else if(act==='rg'){delete OV.groups[gid];save();renderAll();toast('Group set back to the original photos. Press Publish to make it live.')}
 else if(act==='rs'){var s=findSec(cur);s.groups.forEach(function(g){delete OV.groups[g.id]});save();renderAll();toast('Page set back to the original photos. Press Publish to make it live.')}
});
/* drag reorder */
var drag=null;
$('#main').addEventListener('dragstart',function(e){var pc=e.target.closest&&e.target.closest('.pc');if(!pc)return;drag={g:pc.dataset.g,i:+pc.dataset.i};pc.classList.add('dragging');e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain','photo')}catch(x){}});
$('#main').addEventListener('dragend',function(){drag=null;$$('.pc.dragging,.pc.over').forEach(function(x){x.classList.remove('dragging','over')})});
$('#main').addEventListener('dragover',function(e){var pc=e.target.closest&&e.target.closest('.pc');if(!pc||!drag||pc.dataset.g!==drag.g)return;e.preventDefault();$$('.pc.over').forEach(function(x){x.classList.remove('over')});pc.classList.add('over')});
$('#main').addEventListener('drop',function(e){var pc=e.target.closest&&e.target.closest('.pc');if(!pc||!drag||pc.dataset.g!==drag.g)return;e.preventDefault();var f=findG(drag.g),a=eff(f.g).map(function(x){return {p:x.p,alt:x.alt,cap:x.cap||''}}),to=+pc.dataset.i,it=a.splice(drag.i,1)[0];a.splice(to,0,it);setGroup(f.g,a);drag=null;renderAll();toast('Order changed. Press Publish to make it live.')});
/* upload */
function readImg(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){URL.revokeObjectURL(u);res(im)};im.onerror=function(){rej(new Error('bad image'))};im.src=u})}
async function processFile(file){if(!/^image\//.test(file.type)){toast(file.name+' is not an image',true);return null}
 var im=await readImg(file),mw=1600,sc=Math.min(1,mw/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.round(im.naturalWidth*sc),h=Math.round(im.naturalHeight*sc),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);
 var blob=await new Promise(function(r){c.toBlob(r,'image/webp',.8)});if(!blob||blob.type!=='image/webp')blob=await new Promise(function(r){c.toBlob(r,'image/jpeg',.82)});
 if(!blob)throw new Error('encode');
 var id='u_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),nm=file.name.replace(/\.[a-z0-9]+$/i,'').replace(/[-_]+/g,' ').trim(),ext=blob.type==='image/webp'?'webp':'jpg',path='uploads/'+id+'.'+ext;
 var t=await tok(),r=await fetch(SBU+'/storage/v1/object/'+BKT+'/'+path,{method:'POST',headers:{apikey:AK,Authorization:'Bearer '+t,'Content-Type':blob.type,'x-upsert':'true'},body:blob});
 if(!r.ok){var j=await r.json().catch(function(){return {}});throw new Error(j.message||('upload '+r.status))}
 OV.uploads[id]={s:SBU+'/storage/v1/object/public/'+BKT+'/'+path,w:w,h:h,name:file.name,alt:nm||'Uploaded photo',path:path};
 save();return id}
$('#file').addEventListener('change',async function(){var fs=Array.prototype.slice.call(this.files);this.value='';var ids=[];for(var k=0;k<fs.length;k++){try{var id=await processFile(fs[k]);if(id)ids.push(id)}catch(e){toast('Could not upload '+fs[k].name+(e&&e.message?' ('+e.message+')':''),true)}}
 if(!ids.length)return;renderStats();var all=libAll();
 if(libMode==='pick'&&libCb){var cb=libCb;closeLib();cb(ids[0],all[ids[0]]);if(ids.length>1)toast(ids.length+' photos uploaded; the first was used. Others are in the library.')}
 else{renderLib();toast(ids.length+' photo'+(ids.length>1?'s':'')+' uploaded and added to the library')}});
/* library modal */
function openLib(mode,cb,title,multi,canEmpty){libMode=mode;libCb=cb;$('#libempty').hidden=!canEmpty;$('#lib').hidden=false;document.body.classList.add('modal');$('#libtitle').textContent=title||'Photo library';$('#libq').value='';renderLib();$('#libq').focus()}
function closeLib(){$('#lib').hidden=true;document.body.classList.remove('modal');libCb=null;libMode='browse'}
function renderLib(){var all=libAll(),u=usage(),q=$('#libq').value.trim().toLowerCase(),ids=Object.keys(all).filter(function(k){return !q||(k+' '+all[k].alt+' '+(all[k].name||'')).toLowerCase().indexOf(q)>-1});
 ids.sort(function(a,b){return (all[b].up?1:0)-(all[a].up?1:0)||(a<b?-1:1)});
 $('#libcount').textContent=ids.length+' of '+Object.keys(all).length+' photos';
 $('#libgrid').innerHTML=ids.map(function(k){var L=all[k],n=(u[k]||[]).length;return '<div class="lt'+(libMode==='pick'?' pick':'')+'" data-id="'+k+'" tabindex="0" role="button" aria-label="'+(libMode==='pick'?'Use this photo: ':'Photo: ')+esc(L.alt)+'"><div class="th"><img src="'+esc(L.s)+'" alt="'+esc(L.alt)+'" loading="lazy"></div><div class="lm"><span>'+(L.up?'Upload':k)+'</span><span>'+(n?'used '+n+'x':'unused')+'</span></div>'+(L.up&&!n?'<button class="x" data-del="'+k+'" aria-label="Delete this upload">&times;</button>':'')+(libMode!=='pick'&&n?'<button class="rmsite" data-rm="'+k+'">Remove from site</button>':'')+'</div>'}).join('')||'<p class="none">No photos match.</p>'}
$('#libq').addEventListener('input',renderLib);
$('#libgrid').addEventListener('click',function(e){var rm=e.target.closest('[data-rm]');if(rm){e.stopPropagation();removeFromSite(rm.dataset.rm);return}
 var d=e.target.closest('[data-del]');if(d){e.stopPropagation();var k=d.dataset.del,u=OV.uploads[k];delete OV.uploads[k];save();if(u&&u.path&&!LIVE.uploads[k])delFile(u.path);renderLib();renderStats();toast('Upload deleted');return}
 var t=e.target.closest('.lt');if(!t||libMode!=='pick'||!libCb)return;var all=libAll(),cb=libCb,id=t.dataset.id;closeLib();cb(id,all[id])});
$('#libemptybtn').addEventListener('click',function(){if(libMode==='pick'&&libCb){var cb=libCb;closeLib();cb('',null)}});
async function delFile(path){try{var t=await tok();await fetch(SBU+'/storage/v1/object/'+BKT+'/'+path,{method:'DELETE',headers:{apikey:AK,Authorization:'Bearer '+t}})}catch(e){}}
async function removeFromSite(id){var all=libAll(),L=all[id];if(!L)return;var hits=0,pages={};sections().forEach(function(s){s.groups.forEach(function(g){eff(g).forEach(function(i){if(i.p===id){hits++;pages[s.id]=1}})})});
 if(!hits){toast('That photo is not used anywhere on the site');return}
 var np=Object.keys(pages).length;
 if(!await ask('Remove this photo from the whole site? It is used '+hits+' time'+(hits>1?'s':'')+' on '+np+' page'+(np>1?'s':'')+'. It will come out of every gallery, slideshow and page. Slots in fixed layouts become empty. You can press Undo, and nothing goes live until you press Publish.','Remove from site'))return;
 var kept=0;sections().forEach(function(s){s.groups.forEach(function(g){var a=eff(g);if(!a.some(function(i){return i.p===id}))return;var out;
  if(g.fixed)out=a.map(function(i){return i.p===id?{p:'',alt:'',cap:''}:i});
  else{out=a.filter(function(i){return i.p!==id});if(!out.length&&/\.hero$/.test(g.id)){out=a;kept++}}
  setGroup(g,out,true)})});
 save();renderAll();renderLib();toast('Removed from every spot'+(kept?' ('+kept+' slideshow'+(kept>1?'s kept it':' kept it')+', since a slideshow needs one photo)':'')+'. Press Undo to bring it back.')}
$('#libgrid').addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('lt')){e.preventDefault();e.target.click()}});
$('#libup').addEventListener('click',function(){$('#file').click()});
$('#libclose').addEventListener('click',closeLib);
$('#lib').addEventListener('click',function(e){if(e.target.id==='lib')closeLib()});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(!$('#lib').hidden)closeLib();if(!$('#ask').hidden)$('#askno').click()}});
$('#openlib').addEventListener('click',function(){openLib('browse',null,'Photo library (all site photos and your uploads)')});
/* confirm */
function ask(msg,ok){return new Promise(function(res){var a=$('#ask');$('#askmsg').textContent=msg;$('#askyes').textContent=ok||'Yes';a.hidden=false;$('#askyes').focus();function d(v){a.hidden=true;$('#askyes').onclick=$('#askno').onclick=null;res(v)}$('#askyes').onclick=function(){d(true)};$('#askno').onclick=function(){d(false)}})}
$('#resetall').addEventListener('click',async function(){if(!isDirty()){toast('You have no unpublished changes');return}if(await ask('Throw away your unpublished changes and go back to what is live on the site now?','Discard changes')){Object.keys(OV.uploads).forEach(function(k){if(!LIVE.uploads[k]&&OV.uploads[k].path)delFile(OV.uploads[k].path)});OV=clone(LIVE);save();renderAll();toast('Back to what is live')}});
$('#origall').addEventListener('click',async function(){if(await ask('Put every page back to the original photos? Your uploads stay in the library. Nothing goes live until you press Publish.','Restore original')){OV.groups={};save();renderAll();toast('All pages set to the original photos. Press Publish to make it live.')}});
$('#undo').addEventListener('click',undo);
async function publish(){if(!isDirty()){toast('Nothing new to publish');return}
 if(!await ask('Publish your changes? They go live for everyone right away.','Publish'))return;
 var btn=$('#publish');btn.disabled=true;btn.textContent='Publishing...';
 try{var t=await tok(),st={v:2,groups:OV.groups,uploads:OV.uploads,updated:new Date().toISOString()};
  var r=await fetch(SBU+'/rest/v1/lcc_site_photos?id=eq.live',{method:'PATCH',headers:{apikey:AK,Authorization:'Bearer '+t,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({data:st,updated_at:new Date().toISOString()})});
  var j=await r.json().catch(function(){return null});if(!r.ok||!j||!j.length)throw new Error(r.status===401||r.status===403?'Your sign-in expired. Log out and sign in again.':'The server did not accept the update ('+r.status+')');
  var old=LIVE.uploads;LIVE={v:2,groups:clone(OV.groups),uploads:clone(OV.uploads)};
  Object.keys(old).forEach(function(k){if(!LIVE.uploads[k]&&old[k].path)delFile(old[k].path)});
  save();renderAll();toast('Published. Everyone sees the changes now.')}
 catch(e){toast('Could not publish: '+(e.message||'network error')+'. Your changes are still saved here.',true)}
 btn.textContent='Publish';updatePub()}
$('#publish').addEventListener('click',publish);
addEventListener('beforeunload',function(e){if(isDirty()){e.preventDefault();e.returnValue=''}});
$('#logout').addEventListener('click',function(){signedOut();location.reload()});
/* export */
function manifestOut(){var o={version:1,generated:new Date().toISOString(),note:'Backup exported from the RGWebD photo manager.',library:JSON.parse(JSON.stringify(M.library)),sections:[]};
 Object.keys(OV.uploads).forEach(function(k){var u=OV.uploads[k];o.library[k]={s:u.s,l:null,w:u.w,h:u.h,alt:u.alt||''}});
 sections().forEach(function(s){o.sections.push({id:s.id,title:s.title,path:s.path,groups:s.groups.map(function(g){return {id:g.id,label:g.label,fixed:g.fixed,min:g.min,max:g.max,items:eff(g).map(function(i){return {p:i.p,alt:i.alt,cap:i.cap||''}})}})})});return o}
function dl(name,blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
$('#expjson').addEventListener('click',function(){dl('photos.json',new Blob([JSON.stringify(manifestOut(),null,1)],{type:'application/json'}));toast('Backup downloaded')});
/* boot */
(async function(){var st=null;try{st=JSON.parse(localStorage.getItem(SK)||'null')}catch(e){}if(st&&st.rt){try{await refresh(st.rt);start()}catch(e){signedOut()}}})();
})();
