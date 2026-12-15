(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var body=document.body,HASH=body.dataset.h,KEY='lcc-photos-v2',SK='lcc-admin';
var SB=location.pathname.replace(/admin\/?(index\.html)?$/,'');
var M=null,OV={v:1,groups:{},uploads:{}},cur=null,query='',libCb=null,libMode='browse',fileCb=null,saveT=0;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.groups){OV={v:1,groups:o.groups||{},uploads:o.uploads||{}}}}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(OV));return true}catch(e){toast('Browser storage is full. Delete unused uploads or export, then try again.',true);return false}}
function toast(t,bad){var e=$('#toast');e.textContent=t;e.className='show'+(bad?' bad':'');clearTimeout(toast._t);toast._t=setTimeout(function(){e.className=''},bad?5200:2200)}
/* login */
async function sha(t){var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return Array.prototype.map.call(new Uint8Array(b),function(x){return x.toString(16).padStart(2,'0')}).join('')}
var lf=$('#loginform');
lf.addEventListener('submit',async function(e){e.preventDefault();var err=$('#lerr'),pw=$('#pw').value;err.textContent='';
 if(!window.crypto||!crypto.subtle){err.textContent='This browser blocks secure hashing here. Open the page over https.';return}
 var h=await sha(pw);
 if(h===HASH){sessionStorage.setItem(SK,'1');$('#pw').value='';start()}
 else{err.textContent='Incorrect password. Try again.';var c=$('.lcard');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');$('#pw').select()}});
$('#showpw').addEventListener('click',function(){var p=$('#pw');p.type=p.type==='password'?'text':'password';this.textContent=p.type==='password'?'Show':'Hide'});
/* data */
function libAll(){var out={};Object.keys(M.library).forEach(function(k){var l=M.library[k];out[k]={id:k,s:SB+l.s,l:l.l?SB+l.l:null,w:l.w,h:l.h,alt:l.alt||'',up:false}});
 Object.keys(OV.uploads).forEach(function(k){var u=OV.uploads[k];out[k]={id:k,s:u.s,l:null,w:u.w,h:u.h,alt:u.alt||'',up:true,name:u.name||''}});return out}
function sections(){return M.sections}
function eff(g){return OV.groups[g.id]||g.items}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function setGroup(g,items){if(same(items,g.items))delete OV.groups[g.id];else OV.groups[g.id]=items;save()}
function secCount(s){return s.groups.reduce(function(n,g){return n+eff(g).length},0)}
function secEdited(s){return s.groups.some(function(g){return !!OV.groups[g.id]})}
function secRepeats(s){var c={};s.groups.forEach(function(g){eff(g).forEach(function(i){c[i.p]=(c[i.p]||0)+1})});return Object.keys(c).filter(function(k){return c[k]>1})}
function usage(){var u={};sections().forEach(function(s){s.groups.forEach(function(g){eff(g).forEach(function(i){(u[i.p]=u[i.p]||[]).push(s.title)})})});return u}
function findG(gid){var r=null;sections().forEach(function(s){s.groups.forEach(function(g){if(g.id===gid)r={s:s,g:g}})});return r}
/* start */
async function start(){
 $('#login').hidden=true;$('#app').hidden=false;
 if(!M){try{var r=await fetch(SB+'photos.json',{cache:'no-store'});M=await r.json()}catch(e){toast('Could not load photos.json',true);return}}
 load();cur=(location.hash||'').slice(1);if(!findSec(cur))cur=sections()[0].id;
 renderAll()}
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
  h+='<button class="si'+(s.id===cur?' on':'')+'" data-sec="'+s.id+'"><span class="t">'+esc(s.title)+'</span>'+(secEdited(s)?'<i class="dot" title="Edited in this browser"></i>':'')+(rep?'<i class="warn" title="A photo repeats on this page">!</i>':'')+'<em>'+secCount(s)+'</em></button>'});});
 if(!items.length)h='<p class="none">No sections match "'+esc(query)+'".</p>';
 $('#seclist').innerHTML=h}
function gbHtml(g){var n=eff(g).length;return (g.fixed?'':'<button class="btn sm" data-act="add" data-g="'+g.id+'"'+(n>=g.max?' disabled':'')+'>+ Add photo</button>')+(OV.groups[g.id]?'<button class="btn sm ghost" data-act="rg" data-g="'+g.id+'">Reset group</button>':'')}
function groupHtml(s,g){var items=eff(g),fixed=g.fixed,min=g.min,max=g.max;var libs=libAll();var rep=secRepeats(s);var q=query.toLowerCase();
 var cards=items.map(function(it,i){var L=libs[it.p]||{s:'',alt:''};var dup=rep.indexOf(it.p)>-1;var hit=q&&(it.p+' '+it.alt).toLowerCase().indexOf(q)>-1;
  return '<div class="pc'+(dup?' dup':'')+(hit?' hit':'')+'" draggable="true" data-g="'+g.id+'" data-i="'+i+'"><div class="pn"><span>#'+(i+1)+'</span>'+(dup?'<b title="This photo is used twice on this page">Repeat</b>':'')+'<span class="grip" aria-hidden="true">&#8942;&#8942;</span></div><div class="th"><img src="'+esc(L.s)+'" alt="'+esc(it.alt)+'" draggable="false"></div>'
  +'<label class="al">Alt text (screen readers only)<input type="text" data-alt value="'+esc(it.alt)+'" maxlength="200"></label><label class="al cp">Caption (optional, empty = no caption)<input type="text" data-cap value="'+esc(it.cap||'')+'" maxlength="140" placeholder="No caption"></label><div class="ac">'
  +'<button data-act="mv" data-d="-1" title="Move earlier" aria-label="Move earlier"'+(i===0?' disabled':'')+'>&#9664;</button><button data-act="mv" data-d="1" title="Move later" aria-label="Move later"'+(i===items.length-1?' disabled':'')+'>&#9654;</button>'
  +'<button data-act="rep">Replace</button><button data-act="del" class="dl"'+((fixed||items.length<=min)?' disabled':'')+'>Delete</button></div></div>'}).join('');
 var hint=fixed?'Fixed layout, '+items.length+' photo'+(items.length>1?'s':'')+'. Replace or reorder.':'Add or remove: '+min+' to '+max+' photos.';
 return '<section class="grp" id="g-'+g.id+'" data-gid="'+g.id+'"><div class="gh"><div><h3>'+esc(g.label)+' <span class="cn">'+items.length+(fixed?'':' / '+max)+'</span></h3><p>'+hint+'</p></div><div class="gb">'
  +gbHtml(g)+'</div></div><div class="pg">'+cards+'</div></section>'}
function renderMain(){var s=findSec(cur);if(!s)return;var rep=secRepeats(s);
 var h='<div class="sh"><div><p class="crumb">Photo Manager / '+esc(s.title)+'</p><h2>'+esc(s.title)+'</h2><p class="meta"><b>'+secCount(s)+'</b> photos in '+s.groups.length+' group'+(s.groups.length>1?'s':'')+(secEdited(s)?' &middot; <span class="ed">edited in this browser</span>':'')+'</p></div><div class="sb2"><a class="btn sm" target="_blank" rel="noopener" href="'+SB+s.path+'">View live page</a>'+(secEdited(s)?'<button class="btn sm ghost" data-act="rs">Reset this page</button>':'')+'</div></div>';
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
 if(act==='mv'){var a=items(),d=+b.dataset.d,j=i+d;if(j<0||j>=a.length)return;var t=a[i];a[i]=a[j];a[j]=t;setGroup(f.g,a);renderAll();toast('Order saved in this browser')}
 else if(act==='del'){var a=items();a.splice(i,1);setGroup(f.g,a);renderAll();toast('Photo removed from this slot')}
 else if(act==='rep'){var it=items()[i];openLib('pick',function(id,L){var a=items();a[i]={p:id,alt:id===it.p?it.alt:L.alt,cap:id===it.p?(it.cap||''):''};setGroup(f.g,a);renderAll();toast('Photo replaced. Check the live page to see it.')},'Replace photo #'+(i+1))}
 else if(act==='add'){openLib('pick',function(id,L){var a=items();a.push({p:id,alt:L.alt||'',cap:''});setGroup(f.g,a);renderAll();toast('Photo added')},'Add a photo to '+f.g.label,true)}
 else if(act==='rg'){delete OV.groups[gid];save();renderAll();toast('Group reset to published')}
 else if(act==='rs'){var s=findSec(cur);s.groups.forEach(function(g){delete OV.groups[g.id]});save();renderAll();toast('Page reset to published')}
});
/* drag reorder */
var drag=null;
$('#main').addEventListener('dragstart',function(e){var pc=e.target.closest&&e.target.closest('.pc');if(!pc)return;drag={g:pc.dataset.g,i:+pc.dataset.i};pc.classList.add('dragging');e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain','photo')}catch(x){}});
$('#main').addEventListener('dragend',function(){drag=null;$$('.pc.dragging,.pc.over').forEach(function(x){x.classList.remove('dragging','over')})});
$('#main').addEventListener('dragover',function(e){var pc=e.target.closest&&e.target.closest('.pc');if(!pc||!drag||pc.dataset.g!==drag.g)return;e.preventDefault();$$('.pc.over').forEach(function(x){x.classList.remove('over')});pc.classList.add('over')});
$('#main').addEventListener('drop',function(e){var pc=e.target.closest&&e.target.closest('.pc');if(!pc||!drag||pc.dataset.g!==drag.g)return;e.preventDefault();var f=findG(drag.g),a=eff(f.g).map(function(x){return {p:x.p,alt:x.alt,cap:x.cap||''}}),to=+pc.dataset.i,it=a.splice(drag.i,1)[0];a.splice(to,0,it);setGroup(f.g,a);drag=null;renderAll();toast('Order saved in this browser')});
/* upload */
function readImg(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){URL.revokeObjectURL(u);res(im)};im.onerror=function(){rej(new Error('bad image'))};im.src=u})}
async function processFile(file){if(!/^image\//.test(file.type)){toast(file.name+' is not an image',true);return null}
 var im=await readImg(file),mw=1400,sc=Math.min(1,mw/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.round(im.naturalWidth*sc),h=Math.round(im.naturalHeight*sc),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);
 var d=c.toDataURL('image/webp',.8);if(d.indexOf('data:image/webp')!==0)d=c.toDataURL('image/jpeg',.82);
 var id='u_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),nm=file.name.replace(/\.[a-z0-9]+$/i,'').replace(/[-_]+/g,' ').trim();
 OV.uploads[id]={s:d,w:w,h:h,name:file.name,alt:nm||'Uploaded photo'};
 if(!save()){delete OV.uploads[id];return null}return id}
$('#file').addEventListener('change',async function(){var fs=Array.prototype.slice.call(this.files);this.value='';var ids=[];for(var k=0;k<fs.length;k++){try{var id=await processFile(fs[k]);if(id)ids.push(id)}catch(e){toast('Could not read '+fs[k].name,true)}}
 if(!ids.length)return;renderStats();var all=libAll();
 if(libMode==='pick'&&libCb){var cb=libCb;closeLib();cb(ids[0],all[ids[0]]);if(ids.length>1)toast(ids.length+' photos uploaded; the first was used. Others are in the library.')}
 else{renderLib();toast(ids.length+' photo'+(ids.length>1?'s':'')+' added to the library')}});
/* library modal */
function openLib(mode,cb,title,multi){libMode=mode;libCb=cb;$('#lib').hidden=false;document.body.classList.add('modal');$('#libtitle').textContent=title||'Photo library';$('#libq').value='';renderLib();$('#libq').focus()}
function closeLib(){$('#lib').hidden=true;document.body.classList.remove('modal');libCb=null;libMode='browse'}
function renderLib(){var all=libAll(),u=usage(),q=$('#libq').value.trim().toLowerCase(),ids=Object.keys(all).filter(function(k){return !q||(k+' '+all[k].alt+' '+(all[k].name||'')).toLowerCase().indexOf(q)>-1});
 ids.sort(function(a,b){return (all[b].up?1:0)-(all[a].up?1:0)||(a<b?-1:1)});
 $('#libcount').textContent=ids.length+' of '+Object.keys(all).length+' photos';
 $('#libgrid').innerHTML=ids.map(function(k){var L=all[k],n=(u[k]||[]).length;return '<div class="lt'+(libMode==='pick'?' pick':'')+'" data-id="'+k+'" tabindex="0" role="button" aria-label="'+(libMode==='pick'?'Use this photo: ':'Photo: ')+esc(L.alt)+'"><div class="th"><img src="'+esc(L.s)+'" alt="'+esc(L.alt)+'" loading="lazy"></div><div class="lm"><span>'+(L.up?'Upload':k)+'</span><span>'+(n?'used '+n+'x':'unused')+'</span></div>'+(L.up&&!n?'<button class="x" data-del="'+k+'" aria-label="Delete this upload">&times;</button>':'')+'</div>'}).join('')||'<p class="none">No photos match.</p>'}
$('#libq').addEventListener('input',renderLib);
$('#libgrid').addEventListener('click',function(e){var d=e.target.closest('[data-del]');if(d){e.stopPropagation();delete OV.uploads[d.dataset.del];save();renderLib();renderStats();toast('Upload deleted');return}
 var t=e.target.closest('.lt');if(!t||libMode!=='pick'||!libCb)return;var all=libAll(),cb=libCb,id=t.dataset.id;closeLib();cb(id,all[id])});
$('#libgrid').addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('lt')){e.preventDefault();e.target.click()}});
$('#libup').addEventListener('click',function(){$('#file').click()});
$('#libclose').addEventListener('click',closeLib);
$('#lib').addEventListener('click',function(e){if(e.target.id==='lib')closeLib()});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(!$('#lib').hidden)closeLib();if(!$('#ask').hidden)$('#askno').click()}});
$('#openlib').addEventListener('click',function(){openLib('browse',null,'Photo library (all site photos and your uploads)')});
/* confirm */
function ask(msg,ok){return new Promise(function(res){var a=$('#ask');$('#askmsg').textContent=msg;$('#askyes').textContent=ok||'Yes';a.hidden=false;$('#askyes').focus();function d(v){a.hidden=true;$('#askyes').onclick=$('#askno').onclick=null;res(v)}$('#askyes').onclick=function(){d(true)};$('#askno').onclick=function(){d(false)}})}
$('#resetall').addEventListener('click',async function(){if(await ask('Reset every page to the published photos? This removes all edits and uploads saved in this browser.','Reset to published')){OV={v:1,groups:{},uploads:{}};save();renderAll();toast('Everything is back to the published photos')}});
$('#logout').addEventListener('click',function(){sessionStorage.removeItem(SK);location.reload()});
/* export */
function extOf(d){return d.indexOf('data:image/webp')===0?'webp':d.indexOf('data:image/png')===0?'png':'jpg'}
function manifestOut(){var o={version:1,generated:new Date().toISOString(),note:'Exported from the RGWebD photo manager. Replace photos.json on the site with this file and add the images in assets/img/uploads/.',library:JSON.parse(JSON.stringify(M.library)),sections:[]};
 Object.keys(OV.uploads).forEach(function(k){var u=OV.uploads[k];o.library[k]={s:'assets/img/uploads/'+k+'.'+extOf(u.s),l:null,w:u.w,h:u.h,alt:u.alt||''}});
 sections().forEach(function(s){o.sections.push({id:s.id,title:s.title,path:s.path,groups:s.groups.map(function(g){return {id:g.id,label:g.label,fixed:g.fixed,min:g.min,max:g.max,items:eff(g).map(function(i){return {p:i.p,alt:i.alt,cap:i.cap||''}})}})})});return o}
function dl(name,blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
$('#expjson').addEventListener('click',function(){dl('photos.json',new Blob([JSON.stringify(manifestOut(),null,1)],{type:'application/json'}));toast('photos.json downloaded')});
var CT=null;function crc(b){if(!CT){CT=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CT[n]=c>>>0}}var c=0xFFFFFFFF;for(var i=0;i<b.length;i++)c=CT[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zip(files){var enc=new TextEncoder(),parts=[],cen=[],off=0;files.forEach(function(f){var nm=enc.encode(f.name),d=f.data,cr=crc(d),h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,0,true);h.setUint16(12,0x21,true);h.setUint32(14,cr,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
  parts.push(new Uint8Array(h.buffer),nm,d);var c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);c.setUint16(12,0,true);c.setUint16(14,0x21,true);c.setUint32(16,cr,true);c.setUint32(20,d.length,true);c.setUint32(24,d.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+d.length});
 var cs=0;cen.forEach(function(x){cs+=x.length});var e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);return new Blob(parts.concat(cen,[new Uint8Array(e.buffer)]),{type:'application/zip'})}
function dataBytes(d){var b=atob(d.split(',')[1]),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
$('#expzip').addEventListener('click',function(){var enc=new TextEncoder(),files=[{name:'photos.json',data:enc.encode(JSON.stringify(manifestOut(),null,1))},{name:'README.txt',data:enc.encode('Lad\u2019s Coastal Construction photo export\n\n1. Put photos.json in the site root (replace the old one).\n2. Put the files from assets/img/uploads/ in the same folder on the site.\n3. Publish. Everyone will then see these photos.\n')}];
 Object.keys(OV.uploads).forEach(function(k){var u=OV.uploads[k];files.push({name:'assets/img/uploads/'+k+'.'+extOf(u.s),data:dataBytes(u.s)})});
 dl('lcc-photo-export.zip',zip(files));toast(Object.keys(OV.uploads).length+' uploaded image'+(Object.keys(OV.uploads).length===1?'':'s')+' packed with photos.json')});
/* boot */
if(sessionStorage.getItem(SK)==='1')start();
})();
