(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
  keyboard:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2z M6 9h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 12h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M8 15.5h8',
  menu:'M3 6h18M3 12h18M3 18h18',folder:'M3 7V5a1 1 0 011-1h5l3 3h8a1 1 0 011 1v10q0 2-2 2H5q-2 0-2-2V7zm0 3h18',
  down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',upload:'M12 16V3m-5 5 5-5 5 5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
  download:'M12 3v13m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',undo:'M9 4 3 10l6 6M4 10h10q7 0 7 7v2',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',alert:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 7v6m0 3.4v.2',
  inbox:'M3 13 6 4h12l3 9v7H3zM3 13h5l2 3h4l2-3h5',nine:[4,11,18].flatMap(x=>[4,11,18].map(y=>`M${x-1} ${y-1}h3v3h-3z`)).join(''),
  letter:'M3 19 9 4l6 15M5 14h8M22 11v8m0-4a3.5 4 0 1 1-7 0 3.5 4 0 1 1 7 0',
  image:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 3 3 5-6 5 6M10 8a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 1 1 3.2 0',
  shapes:'M12 2 7 10h10zM3 14h7v7H3zM22 17.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  message:'M5 3h14q2 0 2 2v11q0 2-2 2H9l-6 4V5q0-2 2-2zM7 8h10M7 13h7',
  layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  smile:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 14q4 6 8 0M9 9v.3m6-.3v.3',
  play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4z',
  shield:'m12 2 8 3v6q0 7-8 11-8-4-8-11V5zM8.5 11l2.5 2.5 5-5',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon:'M20.8 14.4A9.3 9.3 0 1 1 9.6 3.2a8 8 0 0 0 11.2 11.2Z',
  check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',plus:'M5 12h14M12 5v14',
  x:'M6 6l12 12M6 18 18 6',copy:'M9 9h12v12H9zM5 15H3V3h12v2',
  expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',trash:'M3 6h18m-12 0V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  swap:'M3 8h17l-4-4m5 12H4l4 4',patch:'M3 3h18v18H3zM8 3v18M16 3v18M3 8h18M3 16h18',
  eye:'M2 12q10-16 20 0-10 16-20 0zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
};
const ico=(n,w=17)=>`<svg class="icon" aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n]}"/></svg>`;
$$('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',ico(el.dataset.icon)));
const cats={all:['全部物料','grid'],need:['待处理','alert'],box:['待分配','inbox'],keys:['常用按键','keyboard'],nine:['九宫格','nine'],letters:['26 键字母','letter'],bg:['背景与预览','image'],icons:['按键图标','shapes'],bubble:['气泡与候选','message'],float:['悬浮键盘','layers'],other:['表情与剪贴板','smile'],motion:['动效与视频','play']};
const baseTitles={3:'普通按键',5:'功能按键',7:'空格 · 语音',8:'空格键',10:'键盘背景',11:'二级页面背景',13:'小艺菜单',14:'功能栏背景',15:'Shift · 常态',16:'Shift · 上档',17:'Shift · 锁定',18:'删除',19:'空格 · 横线',20:'回车',21:'回车 · 搜索',22:'表情',23:'中 / 英切换',24:'英 / 中切换',25:'日语 · 地球',32:'左侧选音按键',34:'左侧选音背景',37:'长按菜单按键',38:'长按菜单背景',42:'26 键气泡',43:'9 键气泡',51:'悬浮键盘背景',52:'头部背景',53:'全屏手写头部',54:'菜单页头部',58:'拼音编辑',59:'悬浮拼音编辑',60:'拼音关闭',63:'拼音条',64:'手写模式背景',65:'云词',71:'表情页底栏',73:'表情删除键',109:'剪贴板条目',110:'剪贴板底栏',115:'键盘预览图'};
const extraTitles={3:'Shift 键',5:'符号键',7:'中 / 英切换键',9:'逗号键',11:'长空格键',13:'短空格键',15:'句号键',17:'123 键',19:'回车键',21:'删除键',23:'清空键',25:'九宫格回车键',27:'数字页 · 点号',29:'数字页 · @',31:'更多符号键',33:'返回键',35:'手写全半键',38:'手写 · 全 / 半',39:'手写 · 半 / 全',40:'符号',41:'符',42:'分词',43:'更多符号',44:'123 数字',45:'九宫格清空',46:'符号页返回',47:'回车 · Go',48:'回车 · 下一步',49:'回车 · 上一步',50:'回车 · 完成',51:'回车 · 发送',52:'空格线与语音',124:'动态背景',126:'按键动效图片',127:'更多候选词',128:'更多符号',129:'表情页背景'};
function category({group:g,row:r}) {
  if(g===2) return r>=127?'bg':r>=124?'motion':r>=72?'letters':r>=54?'nine':r>=38?'icons':[23,25,13].includes(r)?'nine':'keys';
  return [3,5,8].includes(r)?'keys':[10,11,14,115].includes(r)?'bg':r<32?'icons':r<=34?'nine':[51,52,53,54,59,64].includes(r)?'float':r<=65?'bubble':'other';
}
const type=id=>id.toLowerCase().match(/(?:\.9\.png|\.[^.]+)$/)?.[0];
const isNine=id=>type(id)==='.9.png';
const groups=[], slots=[], byKey=new Map(), byName=new Map(SOURCES.map(r=>[r.id,r]));
const fmt=s=>s.replace(/\s/g,'').match(/w(\d+)(?:dp)?\*h(\d+)/i)?.slice(1).join(' × ');
for(const r of SOURCES){
  if(r.id.endsWith('_pressed.9.png')) continue;
  const pressed=byName.get(r.id.replace(/_normal\.9\.png$/,'_pressed.9.png'));
  const pair=pressed && pressed!==r;
  const g={idx:groups.length,c:category(r),row:r.row,required:r.group===1,rows:pair?[r,pressed]:[r],slots:[],title:(r.group===1?baseTitles:extraTitles)[r.row]||r.name.split('-').at(-1),size:fmt(r.size),nine:isNine(r.id)};
  for(let i=0;i<r.dirs.length;i+=2)for(const dir of r.dirs.slice(i,i+2))for(const item of g.rows){
    const night=dir.includes('night'),state=pair?(item===r?'常态':'按下'):'',density=dir.split('-').find(v=>v.endsWith('dpi'))||'';
    const s={idx:slots.length,g,r:item,dir,night,state,density,path:dir+'/'+item.id,
      label:(night?'深色':'浅色')+(state?' · '+state:'')+(r.dirs.length>2?' · '+density:''),asset:null};
    slots.push(s);g.slots.push(s);byKey.set(s.path,s);
  }
  g.search=[g.title,cats[g.c][0],g.c==='nine'?'九键 9键 t9':'',g.required?'基础 必选':'增量 可选',...g.rows.flatMap(a=>[a.id,a.name])].join(' ').toLowerCase();
  groups.push(g);
}
if(byKey.size!==346 || groups.length!==112)throw Error('请核对清单版本');
const demo=slots.some(s=>s.r.files[s.dir]);
let project=demo?(SOURCES[0].sampleName||'示例项目'):'新建项目', sample=demo, cat=demo?'keys':'all', filter='all', selected=demo?groups.find(g=>!g.required&&g.row===7).slots[2]:slots[0];
let pending=[], history=[], dirty=false, customW=0,customH=0,preset=demo?'t9':'orig', mark=false, modal=$('#modal'), toastTimer, busy=false, defaultDark=false;
const fileCount=g=>g.slots.filter(s=>s.asset).length;
const active=g=>g.required||fileCount(g)>0;
const missing=g=>active(g)&&g.slots.some(s=>!s.asset);
const broken=g=>g.slots.some(s=>s.asset?.error);
const needs=g=>missing(g)||broken(g);
const basics=slots.filter(s=>s.g.required);
const filters={all:'全部状态',req:'基础必备',extra:'增量可选',filled:'配套齐全',idle:'尚未启用',miss:'缺少文件',dark:'缺深色',press:'缺按下态',nine:'点九图片',err:'文件异常'};
const tests={all:g=>true,req:g=>g.required,extra:g=>!g.required,filled:g=>!needs(g)&&active(g),idle:g=>!active(g),miss:missing,dark:g=>active(g)&&g.slots.some(s=>!s.asset&&s.night),press:g=>active(g)&&g.slots.some(s=>!s.asset&&s.state==='按下'),nine:g=>g.nine,err:broken};
$('#filter').innerHTML=Object.entries(filters).map(([k,l])=>`<option value="${k}">${l}</option>`).join('');
function toast(t){clearTimeout(toastTimer);$('#toast').textContent=t;$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3300)}
function popup(title,html,cls=''){
  modal.className=cls;modal.innerHTML=`<div class="modhead"><h2 id="dialogtitle">${title}</h2><button class="ic" aria-label="关闭" id="close">${ico('x',20)}</button></div><div class="modbody">${html}</div>`;
  $('#close').onclick=()=>modal.close();if(!modal.open)modal.showModal();modal.scrollTop=0;
}
const endBtns=(label,back='取消')=>`<div class="modfoot"><button class="btn" id="cancel">${back}</button><button class="btn blue" id="ok">${label}</button></div>`;
function confirmPopup(title,html,ok,fn,cls=''){
  popup(title,html+endBtns(ok),cls);$('#cancel').onclick=()=>modal.close();$('#ok').onclick=fn;
}
function notifyError(err){toast(err.message||String(err));console.warn(err)}
function triggerDownload(blob,name){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
function toBlob(url){
  const comma=url.indexOf(','), data=atob(url.slice(comma+1)),bytes=new Uint8Array(data.length);
  for(let i=0;i<data.length;i++)bytes[i]=data.charCodeAt(i);
  return new Blob([bytes],{type:url.slice(5,url.indexOf(';'))});
}
async function loadAsset(file,id,name){
  const a={file,name:name||file.name||id,url:URL.createObjectURL(file)};
  try {
    if(type(id)==='.mp4'){
      const head=new Uint8Array(await file.slice(0,32).arrayBuffer());
      if(String.fromCharCode(...head.slice(4,8))!=='ftyp')throw Error('未识别到 MP4 文件头，请确认视频格式');
      return a;
    }
    if(type(id)==='.png'||isNine(id)){
      const sig=new Uint8Array(await file.slice(0,8).arrayBuffer());
      if(sig.join()!=='137,80,78,71,13,10,26,10')throw Error('PNG 文件头异常，请检查原始格式');
    }
    const img=new Image();img.src=a.url;await img.decode();a.img=img;
    if(type(id)==='.svg'){
      const root=new DOMParser().parseFromString(await file.text(),'image/svg+xml').documentElement;
      if(root.localName!=='svg')throw Error('无法识别 SVG');
    }
    if(isNine(id)){
      const meta=Patch.read(img);a.meta=meta;
      const cv=document.createElement('canvas'),k=Math.min(1,210/meta.w,112/meta.h);
      cv.width=Math.max(1,Math.round(k*meta.w));cv.height=Math.max(1,Math.round(k*meta.h));
      cv.getContext('2d').drawImage(img,1,1,meta.w,meta.h,0,0,cv.width,cv.height);a.thumb=cv.toDataURL();
    }
  }catch(e){a.error=e.name==='EncodingError'?'无法解码图片，请检查格式和内容':e.message}
  return a;
}
async function parallel(items,run){
  let index=0;
  await Promise.all(Array.from({length:Math.min(8,items.length)},async()=>{while(index<items.length){const i=index++;await run(items[i],i)}}));
}
function record(changes,next=pending){
  history.push({old:changes.map(([s])=>[s,s.asset]),box:pending,dirty,project,sample});
  for(const [s,a] of changes)s.asset=a;
  pending=next;dirty=true;
  if(history.length>24)history.shift();
  release();render();
}
const blobs=new Set();
function release(){
  const used=new Set([...slots.map(s=>s.asset),...history.flatMap(h=>h.old.map(v=>v[1]))]);
  for(const a of blobs)if(!used.has(a)){URL.revokeObjectURL(a.url);blobs.delete(a)}
  for(const a of used)if(a)blobs.add(a);
}
function undo(){
  const h=history.pop();if(!h)return;
  for(const [s,a] of h.old)s.asset=a;
  pending=h.box;dirty=h.dirty;project=h.project;sample=h.sample;release();render();toast('已撤销上一步');
}
function closePanels(){document.body.classList.remove('showNav','showDetail')}
function go(c,f='all',keep=false){
  closePanels();cat=c;filter=f;$('#filter').value=f;
  if(!keep)$('#query').value='';
  $('#scroll').scrollTop=0;render();
}
const searchKey=v=>v.toLowerCase().normalize('NFKC').replace(/[\s/·_“-]/g,'');
function findGroups(q){
  const term=searchKey(q);
  return groups.filter(g=>{
    if(term) {
      if(/^[a-z]$/.test(term))return g.c==='letters'&&g.title.toLowerCase()===term;
      const body=searchKey(g.search+' '+(g.rows.length===2?'常态 按下 点击态 正常态':''));
      return body.includes(term)||q.trim().split(/\s+/).every(word=>body.includes(searchKey(word)));
    }
    return (cat==='all'||(cat==='need'&&needs(g))||cat===g.c)&&tests[filter](g);
  }).sort((a,b)=>{
    if(cat==='keys'||cat==='nine')return Number(!active(a))-Number(!active(b))||(cat==='nine'?Number(a.row<54)-Number(b.row<54):0)||a.idx-b.idx;
    return a.idx-b.idx;
  });
}


function slotHtml(s){
  const a=s.asset, label=esc(s.g.title+' · '+s.label+(a?.error?' · '+a.error:''));
  return `<button class="tile ${s.night?'night':''} ${s===selected?'sel':''} ${!a?'empty':''} ${a?.error?'bad':''}" title="${label}" aria-label="${label}" data-s="${s.idx}">${!a?ico('plus',18):a.error?ico('alert',20):a.img?`<img draggable="false" alt="" src="${a.thumb||a.url}">`:ico('play',24)}</button>`;
}
function rowHtml(g,mixed){
  const count=fileCount(g),ready=!needs(g),isPair=g.rows.length===2, idle=!active(g),dual=g.slots.length>4||(!isPair&&g.slots.length>2);
  const stat=idle?'未启用':broken(g)?'异常':ready?'齐全':`缺 ${g.slots.length-count} 份`;
  const typeLabel=g.nine?'点九':type(g.rows[0].id).slice(1).toUpperCase();
  const groupInfo=`${g.required?'基础':'增量'}<i></i>${g.size?g.size+' dp':typeLabel}`;
  const title=(g.c==='letters'?'字母 ':g.c==='nine'&&g.row>=54?'九宫格 · ':'')+esc(g.title);
  const line=(arr)=>`<div class="tileline ${isPair?'paired':'solo'} ${mixed&&!isPair?'mixed':''}">${arr.map(slotHtml).join('')}</div>`;
  return `<div class="item grid ${g===selected?.g?'selected':''}" data-group="${g.idx}">
    <button class="title" data-pick="${g.idx}" title="${esc(g.rows[0].name)}"><strong>${title}</strong><small>${groupInfo}</small></button>
    <div class="thumbs">${dual?g.slots.filter((_,i)=>i%2===0).map((s,i)=>`<div class="multi"><span>${s.density}</span>${line(g.slots.slice(i*2,i*2+2))}</div>`).join(''):line(g.slots)}</div>
    <span class="stat ${idle?'idle':ready?'ok':'err'}" title="${stat} · ${count} / ${g.slots.length}">${idle?'—':ico(ready?'check':'alert',16)}<span>${idle?'':broken(g)?'异常':count+'/'+g.slots.length}</span></span>
  </div>`;
}
function render(){
  const q=$('#query').value.trim(), list=findGroups(q), isBox=!q&&cat==='box', noFile=!slots.some(s=>s.asset);
  $('#project').innerHTML=`${ico('folder')}<b>${esc(project)}</b>${sample?'<small>示例</small>':''}${ico('down',14)}`;
  $('#undo').disabled=!history.length;
  $('#export').disabled=noFile;
  $('#clear').hidden=!q; $('.search kbd').hidden=!!q;
  $('#filter').disabled=!!q||isBox;$('.filter').hidden=!!q||isBox;
  const total=basics.filter(s=>s.asset&&!s.asset.error).length;
  $('#progress').innerHTML=`<div class="progtext">基础物料 <b>${total} <span>/ ${basics.length}</span></b></div><div class="track"><div style="width:${100*total/basics.length}%"></div></div><div class="progsub">已放入 ${slots.filter(s=>s.asset).length} 份文件</div>`;
  $('#nav').innerHTML=Object.entries(cats).map(([c,[name,i]],idx)=>{
    const n=c==='all'?groups.length:c==='need'?groups.filter(needs).length:c==='box'?pending.length:groups.filter(g=>g.c===c).length;
    return (idx===3?'<div class="sect">按用途</div>':'')+`<button class="nav ${!q&&cat===c?'on':''}" data-cat="${c}">${ico(i,18)}${name}<span class="${n&&['box','need'].includes(c)?'warn':''}">${n}</span></button>`;
  }).join('');
  $('#heading').textContent=q?'搜索结果':cats[cat][0];
  $('#count').textContent=isBox?pending.length+' 份':list.length+' 组';
  const note=$('#notice');
  note.hidden=true;
  if(!isBox&&!q&&cat==='all'&&noFile){
    note.hidden=false;note.innerHTML=`<button class="welcome" id="start">${ico('upload',20)}<b>拖入文件或整个物料文件夹</b><span>自动识别浅色、深色和规范名称</span>${ico('right',16)}</button>`;
    $('#start').onclick=openImport;
  }
  if(!isBox&&!q&&cat==='need'&&list.length){
    note.hidden=false;note.innerHTML='<div class="note">仅检查基础物料和已启用的增量组。点击空位可直接补图。</div>';
  }
  if(!list.includes(selected?.g)){selected=list[0]?.slots[0];resetPreset()}
  const hasPairs=list.some(g=>g.rows.length>1),mixed=hasPairs&&list.some(g=>g.rows.length===1);
  const head=`<div class="grid columns"><div>物料名称</div><div class="cols ${hasPairs?'':'two'}">${['浅色','深色'].map((v,i)=>`<div>${ico(i?'moon':'sun',15)}${v}${hasPairs?'常态':''}</div>${hasPairs?`<div>${ico(i?'moon':'sun',15)}${v}按下</div>`:''}`).join('')}</div><div>状态</div></div>`;
  const empty=(i,title,sub,action)=>`<div class="blank">${ico(i,34)}<h3>${title}</h3><p>${sub}</p><button class="btn" id="back">${action}</button></div>`;
  const complete=cat==='need'&&!q&&filter==='all';
  $('#list').innerHTML=isBox?pending.length?pending.map((p,i)=>`<div class="pending"><div><b>${esc(p.file.name)}</b><p>${esc(p.reason)}</p><small>${esc(p.path)}</small></div><button class="btn" data-assign="${i}">分配</button><button class="ic" title="移出待分配" data-dismiss="${i}">${ico('x')}</button></div>`).join(''):empty('inbox','没有待分配文件','未识别或重名的文件会保留在这里。','返回物料库')
    :list.length?head+list.map(g=>rowHtml(g,mixed)).join(''):complete?empty('check','已启用的物料均已配齐','未启用的增量项不会计入缺失。','查看全部物料'):empty('search','没有匹配的物料','试试规范文件名、按键名或中文用途。','清除筛选');
  if($('#back'))$('#back').onclick=()=>go('all');
  const visible=list.flatMap(g=>g.slots);
  $('#foot').innerHTML=isBox?'待分配文件不会导出':`<span>已放入 <strong>${visible.filter(s=>s.asset).length}</strong> 份文件</span><span>${list.filter(needs).length} 组待处理</span><span class="sub">${q?'已搜索全部分类':'点击查看详情 · 拖入单格替换'}</span>`;
  detail();
}
function resetPreset(){preset='orig';customW=customH=0;mark=false}
function select(s,scroll=false){
  if(!s)return;
  const previous=selected;
  if(previous?.g!==s.g)resetPreset();
  selected=s;
  $$('.item.selected,.tile.sel').forEach(e=>e.classList.remove('selected','sel'));
  const el=$('[data-s="'+s.idx+'"]');
  if(el){el.closest('.item').classList.add('selected');el.classList.add('sel');if(scroll)el.scrollIntoView({block:'center'})}
  detail();document.body.classList.add('showDetail');
}
function choices(g,m){
  const map={orig:[m.w,m.h,'原图']};
  if(g.c==='keys'){
    const pair=({'1-8':[[277,138],[212,158]],'2-5':[[151,138],[181,158]],'2-7':[[110,138],[207,158]],'2-17':[[111,138],[207,158]],'2-21':[[136,138],[183,160]]})[g.rows[0].group+'-'+g.row];
    if(pair){map.t26=[...pair[0],'26 键'];map.t9=[...pair[1],'9 键']}
  }
  if(!map.t26){map.more=[Math.round(m.w*1.5),m.h,'横向 1.5 倍']}
  map.free=[customW||m.w,customH||m.h,'自定义'];return map;
}
const bgURL=s=>byKey.get('drawable-'+(s.night?'night-':'')+'xxhdpi/keyboard_background.png')?.asset?.url;
function detail(){
  const el=$('#detail'),s=selected,a=s?.asset;
  const head=`<div class="detailhead"><h2>物料详情</h2><button class="ic closeDetail" aria-label="关闭详情" id="dc">${ico('x',19)}</button></div>`;
  if(!s){el.innerHTML=head+`<div class="blank">${ico('layers',32)}<p>选择一个物料查看详情</p></div>`;$('#dc').onclick=closePanels;return}
  const g=s.g,m=a?.meta, ext=type(s.r.id),spec=g.nine?'点九':ext.slice(1).toUpperCase();
  const info=a?.img?`${a.img.naturalWidth} × ${a.img.naturalHeight} px${m?'（含边）':''}`:'';
  const bg=bgURL(s), picBg=bg&&m?` style="background-image:url('${bg}')"`:'';
  el.innerHTML=head+`<div class="detailbody">
    <div class="dtitle"><h3>${esc(g.title)}</h3><span class="pill">${spec}</span></div>
    <div class="mode">${ico(s.night?'moon':'sun',15)} ${s.label} <i></i> ${g.required?'基础物料':'增量物料'}</div>
    <div class="stage ${s.night?'dark':''} ${bg&&m?'withbg':''}"${picBg}>
      ${a?m?'<canvas id="sample"></canvas>':a.img?`<img src="${a.url}" alt="所选物料">`:ext==='.mp4'&&!a.error?`<video controls src="${a.url}"></video>`:ico('alert',32):`<button id="addNew">${ico('plus',25)}选择文件</button>`}
      ${a?.img?`<button class="ic expand" id="expand" title="放大查看" aria-label="放大查看">${ico('expand',16)}</button>`:''}
    </div>
    ${a?.error?`<div class="errbox">${esc(a.error)}</div>`:''}
    ${m?`<div class="sim"><div class="simtitle"><b>点九拉伸模拟</b><label><input type="checkbox" id="mark" ${mark?'checked':''}> 标记区域</label></div>
    <div class="seg" id="modes">${Object.entries(choices(g,m)).map(([k,v])=>`<button data-mode="${k}" class="${preset===k?'on':''}">${v[2]}</button>`).join('')}</div>
    <div id="custom" ${preset==='free'?'':'hidden'}><label>宽 <input type="number" min="1" max="4096" value="${customW||m.w}" id="cw"></label><label>高 <input type="number" min="1" max="4096" value="${customH||m.h}" id="ch"></label> px</div>
    <div id="ratio"></div></div>`:''}
    <div class="meta">
      <div class="metahead">规范文件名<button class="ic" id="copy" title="复制规范文件名" aria-label="复制规范文件名">${ico('copy',15)}</button></div><code id="fname">${s.r.id}</code>
      <dl><dt>存放目录</dt><dd>${s.dir}</dd>${info?`<dt>原图尺寸</dt><dd>${info}</dd>`:''}
      <dt>设计尺寸</dt><dd title="${esc(s.r.size)}">${g.size?g.size+' dp':'按设计自定'}</dd>
      <dt>物料表</dt><dd>${g.required?'资源列表':'增量属性'} · 第 ${s.r.row} 行</dd></dl>
      ${a&&a.name!==s.r.id?`<p>原文件　${esc(a.name)}</p>`:''}
    </div>
    </div><div class="detailfoot"><button class="btn" id="replace">${ico(a?'swap':'plus')}${a?'替换文件':'添加文件'}</button>
    ${a?`<button class="btn" id="saveOne" aria-label="下载原文件" title="下载原文件">${ico('download')}</button><button class="btn" id="remove" aria-label="移除文件" title="移除文件，可撤销">${ico('trash')}</button>`:''}</div>`;
  $('#dc').onclick=closePanels;$('#replace').onclick=()=>pickFile(s);
  if(!a)$('#addNew').onclick=()=>pickFile(s);
  $('#copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(s.r.id);toast('已复制规范文件名')}
    catch{const rng=new Range();rng.selectNodeContents($('#fname'));getSelection().removeAllRanges();getSelection().addRange(rng);toast('已选中文件名，请按 Ctrl+C 复制')}
  };
  if(a){
    $('#saveOne').onclick=()=>triggerDownload(a.file,s.r.id);
    $('#remove').onclick=()=>{record([[s,null]]);toast('已移除，可按 Ctrl+Z 撤销')};
    if(a.img)$('#expand').onclick=()=>enlarge(s);
  }
  if(m){
    $('#mark').onchange=e=>{mark=e.target.checked;paint()};
    $('#modes').onclick=e=>{const k=e.target.dataset.mode;if(k){preset=k;$('#custom').hidden=k!=='free';$$('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===k));paint()}};
    $('#cw').oninput=$('#ch').oninput=()=>{
      const w=Number($('#cw').value),h=Number($('#ch').value);
      if(![w,h].every(n=>Number.isInteger(n)&&n>=1&&n<=4096)){$('#ratio').textContent='宽高请输入 1 至 4096 的整数';return}
      customW=w;customH=h;paint()
    };paint()
  }
}
function calc(s){
  const m=s.asset.meta, [w,h]=choices(s.g,m)[preset]||[m.w,m.h];
  const total=r=>r.reduce((n,v,i)=>n+(i%2?v:-v),0);
  const x=total(m.x),y=total(m.y);return {w,h,rx:(w-m.w+x)/x,ry:(h-m.h+y)/y};
}
function drawZoom(canvas,s,w,h){
  const {img,meta:m}=s.asset;Patch.paint(canvas,img,m,w,h);
  if(!mark)return;
  const ctx=canvas.getContext('2d');
  for(const [runs,len,target,hor] of [[m.x,m.w,w,true],[m.y,m.h,h,false]]){
    const flex=runs.reduce((n,v,i)=>n+(i%2?v:-v),0),ratio=(target-len+flex)/flex;
    if(ratio<=0)continue;
    let prev=0;
    ctx.fillStyle='rgba(0,255,207,.19)';ctx.strokeStyle='#05efcb';ctx.lineWidth=1;
    for(let i=0;i<runs.length;i+=2){
      const a=runs[i]+Math.round(prev*ratio)-prev, size=runs[i+1]-runs[i];
      const b=runs[i+1]+Math.round((prev+size)*ratio)-prev-size;
      const rect=hor?[a,0,b-a,h]:[0,a,w,b-a];ctx.fillRect(...rect);ctx.strokeRect(...rect);prev+=size;
    }
  }
}
function paint(){
  const s=selected,{w,h,rx,ry}=calc(s),cv=$('#sample');drawZoom(cv,s,w,h);
  cv.style.width=Math.min(w*1.1,146*w/h)+'px';
  $('#ratio').innerHTML=`<span>${w} × ${h} px</span><span class="${rx>1.6||rx<.7?'amber':''}">${rx<=0||ry<=0?'固定区也可能被压缩':'横向拉伸区 '+rx.toFixed(2)+'×'}</span>`;
}
function enlarge(s){
  const m=s.asset.meta;
  popup(esc(s.g.title)+' · '+s.label, m?'<div class="compare"><figure><figcaption>原图 · 去标记边</figcaption><canvas id="original"></canvas></figure><figure><figcaption id="tlabel"></figcaption><canvas id="target"></canvas></figure></div><p>两图按相同的像素比例显示。青色覆盖表示可拉伸区域，实际效果以设备为准。</p><label><input id="largeMark" type="checkbox"> 标记拉伸区域</label>':`<div class="compare"><img alt="物料大图" src="${s.asset.url}"></div>`,'wide');
  if(m){
    const {w,h,rx,ry}=calc(s);
    $('#tlabel').textContent=`模拟 ${w} × ${h} px · 横向 ${Math.max(0,rx).toFixed(2)}× / 纵向 ${Math.max(0,ry).toFixed(2)}×`;
    const draw=()=>{drawZoom($('#original'),s,m.w,m.h);drawZoom($('#target'),s,w,h)};
    $('#largeMark').checked=mark;$('#largeMark').onchange=e=>{mark=e.target.checked;$('#mark').checked=mark;paint();draw()};draw();
  }
}


function pickFile(s){
  const el=$('#single');el.value='';el.accept=s.g.nine?'.png':type(s.r.id);
  el.onchange=()=>{if(el.files[0])replace(s,el.files[0])};el.click()
}
async function replace(s,file,fromBox=-1){
  if(type(s.r.id)!==type(file.name)){popup('文件格式不符',`<p>此位置需要 ${type(s.r.id)} 文件。${s.g.nine?'请使用带 1 像素标记边的点九原图，普通 PNG 不可直接改名。':''}</p>`);return}
  const a=await loadAsset(file,s.r.id);
  if(a.error){URL.revokeObjectURL(a.url);popup('文件未放入',`<p>${esc(file.name)}</p><p class="errbox">${esc(a.error)}</p><p>原来的文件仍保留。</p>`);return}
  const commit=()=>{
    modal.close();record([[s,a]],pending.filter((_,i)=>i!==fromBox));
    if(fromBox>=0){go(s.g.c);select(s,true)}
    toast('已放入 '+s.g.title+' · '+s.label+'，可撤销')
  };
  if(s.asset&&fromBox>=0){
    confirmPopup('替换已有文件？',`<p>${esc(s.g.title)} · ${s.label} 已有文件，将用 ${esc(file.name)} 替换。</p>`,'替换',commit);
    modal.addEventListener('close',()=>{if(s.asset!==a)URL.revokeObjectURL(a.url)},{once:true});
  }else commit()
}
function openImport(){
  popup('导入物料',`<div class="dropzone">${ico('upload',29)}<h3>把文件或文件夹拖到这里</h3><p>支持 PNG、点九 PNG、SVG 和 MP4</p><div class="line"><button class="btn blue" id="pickDir">${ico('folder')}选择文件夹</button><button class="btn" id="pickFiles">选择文件</button></div></div>
    <div class="line between"><b>无规范目录时放入</b><div class="seg"><button id="light" class="${!defaultDark?'on':''}">浅色</button><button id="dark" class="${defaultDark?'on':''}">深色</button></div></div>
    <p>按规范文件名或唯一中文用途匹配，优先读取目录。重名、密度不明和未识别的素材会进入「待分配」。</p>
    <p>已有文件会在导入前提示。刷新网页会清空本次修改，请及时导出。</p>`,'import');
  for(const [id,input] of [['pickFiles','many'],['pickDir','folder']])$('#'+id).onclick=()=>{$('#'+input).value='';$('#'+input).click()};
  $('#light').onclick=()=>{defaultDark=false;openImport()};$('#dark').onclick=()=>{defaultDark=true;openImport()};
}
async function planImport(raw){
  const entries=raw.filter(o=>['.png','.9.png','.svg','.mp4'].includes(type(o.file.name)));
  if(!entries.length){popup('未发现支持的物料','<p>请选择 PNG、点九 PNG、SVG、MP4 或包含它们的文件夹。请先解压压缩包。</p>');return}
  if(busy)return;
  busy=true;let ready=false;
  const plan=Match.plan(SOURCES,entries,defaultDark);
  const created=[];
  try{
    popup('正在检查文件',`<p>正在读取 ${entries.length} 份物料并检查点九标记…</p>`);
    modal.onclose=()=>{if(!ready)for(const a of created)URL.revokeObjectURL(a.url);modal.onclose=null};
    const panel=$('#dialogtitle');
    await parallel(plan,async p=>{
      if(!p.id||!panel.isConnected||!modal.open)return;
      p.s=byKey.get(p.dir+'/'+p.id);
      p.a=await loadAsset(p.file,p.id);created.push(p.a);
    });
    if(!panel.isConnected||!modal.open){for(const a of created)URL.revokeObjectURL(a.url);return}
    const known=plan.filter(p=>p.s), unknown=plan.filter(p=>!p.s);
    const clash=known.filter(p=>p.s.asset),err=known.filter(p=>p.a.error);
    const makeNew=sample;
    confirmPopup('确认导入',`<div class="summary"><span>匹配成功 <b>${known.length}</b></span><span>待分配 <b>${unknown.length}</b></span><span>文件异常 <b>${err.length}</b></span></div>
    ${sample?'<label class="boxlabel"><input type="checkbox" id="fresh" checked> 用空白项目开始，移除示例中的全部文件</label>':''}
    <div id="conflict" ${!clash.length||makeNew?'hidden':''}><label class="boxlabel"><input type="checkbox" id="overwrite"> 替换已有的 ${clash.length} 份文件，其余保留</label><p>不勾选时，同位置的新文件会放入「待分配」。</p></div>
    <p>${raw.length>entries.length?`已忽略 ${raw.length-entries.length} 份非图片或视频文件。`:''}${err.length?'异常文件会保留在待处理组，导出时跳过。':''}${defaultDark?'无规范目录默认深色。':'无规范目录默认浅色。'}</p>
    <details><summary>查看匹配明细</summary><div class="matches">${[...unknown,...known].map(p=>`<p>${esc(p.path)}<br><b>${esc(p.reason||p.a?.error||p.s?.path)}</b></p>`).join('')}</div></details>`,'确认导入',()=>{
      const fresh=$('#fresh')?.checked,overwrite=$('#overwrite')?.checked;
      const changes=new Map(fresh?slots.map(s=>[s,null]):[]),box=fresh?[]:pending.slice();
      for(const p of plan){
        if(!p.s||(!fresh&&p.s.asset&&!overwrite))box.push({file:p.file,path:p.path,reason:p.reason||'该位置已有文件'});
        else changes.set(p.s,p.a);
      }
      ready=true;record([...changes],box);
      if(fresh){sample=false;project='新建项目'}
      modal.close();go(unknown.length===plan.length?'box':'all');
      for(const a of created)if(!blobs.has(a))URL.revokeObjectURL(a.url);
      toast(`本次放入 ${known.length-(!fresh&&!overwrite?clash.length:0)} 份 · 待分配 ${box.length} 份`);
    });
    if($('#fresh'))$('#fresh').onchange=e=>$('#conflict').hidden=e.target.checked||!clash.length;
  }catch(e){for(const a of created)URL.revokeObjectURL(a.url);modal.close();notifyError(e)}finally{busy=false}
}
function manual(i){
  const p=pending[i],choices=slots.filter(s=>type(s.r.id)===type(p.file.name));
  confirmPopup('分配文件',`<b>${esc(p.file.name)}</b><p>${esc(p.reason)}</p>
    <input id="destSearch" class="input" placeholder="筛选按键、用途、浅色或深色"><select id="dest" class="input" size="8" aria-label="选择文件位置"></select><p id="location"></p>`,'放入所选位置',()=>{const s=slots[$('#dest').value];if(s)replace(s,p.file,i)},'wide');
  const renderList=()=>{
    const terms=$('#destSearch').value.trim().split(/\s+/).map(searchKey);
    const filtered=choices.filter(s=>terms.every(v=>searchKey([s.g.title,s.r.name,s.r.id,s.label,cats[s.g.c][0],s.dir].join(' ')).includes(v)));
    $('#dest').innerHTML=filtered.map(s=>`<option value="${s.idx}">${s.asset?'●':'○'}　${cats[s.g.c][0]} / ${esc(s.g.title)}　${s.label}　${s.density&&!s.label.includes('dpi')?s.density:''}</option>`).join('');
    $('#dest').selectedIndex=filtered.length===1?0:-1;$('#dest').onchange()
  };
  $('#dest').onchange=()=>{const s=slots[$('#dest').value];$('#location').textContent=s?s.path:'请点选一个位置，实心圆代表已有文件';$('#ok').disabled=!s};
  $('#destSearch').oninput=renderList;renderList()
}
function selectors(){
  const out=[];
  for(const g of groups)if(!g.required&&g.rows.length===2&&g.slots.every(s=>s.asset&&!s.asset.error)){
    const name=g.rows[0].id.replace(/_normal\.9\.png$/,'');
    const xml=`<?xml version="1.0" encoding="utf-8"?>
<selector xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:state_pressed="true" android:drawable="@drawable/${name}_pressed" />
    <item android:drawable="@drawable/${name}_normal" />
</selector>
`;
    for(const d of ['drawable','drawable-night'])out.push({path:d+'/'+name+'.xml',blob:new Blob([xml],{type:'text/xml'})});
  }return out;
}
function doExport(){
  const entries=slots.filter(s=>s.asset&&!s.asset.error).map(s=>({path:s.path,blob:s.asset.file})),sel=selectors();
  const missing=groups.filter(needs).length,invalid=slots.filter(s=>s.asset?.error).length;
  confirmPopup('导出物料 ZIP',`<label>文件名<input id="zipname" class="input" maxlength="90" value="${esc(project)}-4.3物料"></label>
    <p>按规范目录导出 <b>${entries.length}</b> 份原始文件。仅在 ZIP 内重命名，保留原图、点九边线和视频字节。</p>
    ${sel.length?`<label class="boxlabel"><input id="xml" type="checkbox"> 附带 ${sel.length} 份逐键 XML 选择器</label><p>只为已配齐四张图的独立增量按键生成，合并到原工程前请核对同名 XML。</p>`:''}
    ${missing||pending.length?`<div class="errbox">${missing} 组待处理，跳过 ${invalid} 份异常文件与 ${pending.length} 份待分配文件。可以导出已完成部分。</div>`:''}
    <p>这是物料目录，不含完整工程配置和签名。请在打包工具的工程副本中合并验证。</p>`,'下载 ZIP',async()=>{
    const name=($('#zipname').value.trim().replace(/[\\/:*?"<>|]/g,'_').replace(/\.zip$/i,'')||'小艺4.3物料')+'.zip';
    const data=$('#xml')?.checked?[...entries,...sel]:entries;
    const ok=$('#ok');ok.disabled=true;ok.textContent='正在整理…';
    try{const zip=await Pack.zip(data);if(ok.isConnected&&modal.open){triggerDownload(zip,name);modal.close();if(!invalid&&!pending.length)dirty=false;toast('已生成 ZIP，共 '+data.length+' 份文件')}}
    catch(e){ok.textContent='重新下载';ok.disabled=false;popup('导出失败','<p>'+esc(e.message)+'</p>')}
  });
  $('#ok').disabled=!entries.length;
}
function projectSettings(){
  confirmPopup('项目设置',`<label>项目名称<input id="pname" class="input" maxlength="45" value="${esc(project)}"></label><p>仅在当前页面处理文件，关闭或刷新网页后本次修改会丢失。请先导出 ZIP 留存。</p><button class="btn" id="newproj">${ico('plus')}新建空白项目</button>`,'保存名称',()=>{
    const name=$('#pname').value.trim();if(name){project=name;render();modal.close()}else $('#pname').focus()
  });
  $('#newproj').onclick=()=>confirmPopup('新建空白项目？','<p>当前页面的物料和待分配文件会被清空，电脑上的原始文件保持不变。可按 Ctrl+Z 撤销这一步。</p>','新建项目',()=>{
    record(slots.map(s=>[s,null]),[]);sample=false;project='新建项目';dirty=false;go('all');modal.close()
  });
}
function board(){
  let nine=cat==='nine'||preset==='t9',night=!!selected?.night,pressed=selected?.state==='按下',hits;
  popup('键盘预览',`<div id="switches"></div><canvas id="keyboard" title="点击键位定位物料"></canvas><div id="hit"></div><p>点击按键可定位对应背景。布局、文字和图标为模拟效果，缺图时使用通用按键或占位底色。</p>`,'board');
  const cv=$('#keyboard'),lookup=id=>slots.find(s=>s.r.id===id&&s.night===night);
  function draw(){
    $('#switches').innerHTML=[['26 键','9 键',nine],['浅色','深色',night],['常态','按下',pressed]].map(([a,b,v],i)=>`<div class="seg"><button data-toggle="${i}0" class="${v?'':'on'}">${a}</button><button data-toggle="${i}1" class="${v?'on':''}">${b}</button></div>`).join('');
    hits=Board.draw(cv,id=>{const a=lookup(id)?.asset;return a&&!a.error?a.img:null},nine,night,pressed);
    $('#hit').textContent='将鼠标移至键位，查看使用的文件';
  }
  $('#switches').onclick=e=>{
    const k=e.target.dataset.toggle;if(!k)return;
    const v=k[1]==='1';if(k[0]==='0')nine=v;if(k[0]==='1')night=v;if(k[0]==='2')pressed=v;draw()
  };
  function hit(e){
    const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*1080/r.width,py=(e.clientY-r.top)*831/r.height;
    return hits.find(v=>px>=v.x&&px<v.x+v.w&&py>=v.y&&py<v.y+v.h);
  }
  cv.onmousemove=e=>{const h=hit(e);if(h)$('#hit').textContent=h.id+'  ·  '+h.w+' × '+h.h+' px'};
  cv.onclick=e=>{const h=hit(e),s=h&&lookup(h.id);if(!s)return;modal.close();go(s.g.c);select(s,true);if(s.asset?.meta){const k=nine?'t9':'t26';if(choices(s.g,s.asset.meta)[k]){preset=k;detail()}}};
  draw();
}
function how(){
  popup('使用说明',`<h3>导入与分配</h3><p>拖入完整物料文件夹可识别目录。单个文件也可拖入表格中的目标格。搜索框支持规范名、用途、字母和 ABC 等九宫格键名，按 / 可聚焦。按 Ctrl+Z 撤销。</p>
  <h3>检查点九</h3><p>使用带透明边及纯黑标记的 .9.png 原图。上、左边确定拉伸区域，下、右边标注内容区域。标记检查通过仍可能有纹理变形，请切换尺寸检查，最终以真机为准。</p>
  <h3>统计与导出</h3><p>按 4.3 资源表 v1.3 的 169 个图片与视频文件名整理为 112 组。按目录展开后有 98 份基础文件和最多 248 份增量文件。未启用的增量组不算缺失。动效图片和视频还需配置对应参数。</p>
  <p>仅在本机内存中处理，无自动保存。ZIP 只包含已分配的可用物料及勾选生成的增量选择器。需要继续编辑时，解压后重新导入文件夹。</p>`);
}
function bind(){
  $('#nav').onclick=e=>{const b=e.target.closest('[data-cat]');if(b)go(b.dataset.cat)};
  $('#query').oninput=()=>{$('#scroll').scrollTop=0;render()};
  $('#clear').onclick=()=>{go(cat,filter);$('#query').focus()};
  $('#filter').onchange=e=>go(cat,e.target.value);
  $('#list').onclick=e=>{
    const el=e.target.closest('button[data-s],button[data-pick],button[data-dismiss],button[data-assign]');if(!el)return;
    const d=el.dataset;
    if(d.s!=null){const s=slots[d.s];select(s);if(!s.asset)pickFile(s)}
    if(d.pick!=null)select(groups[d.pick].slots[0]);
    if(d.dismiss!=null)record([],pending.filter((_,i)=>i!==Number(d.dismiss)));
    if(d.assign!=null)manual(Number(d.assign));
  };
  $('#undo').onclick=undo;$('#project').onclick=projectSettings;$('#help').onclick=how;$('#board').onclick=board;
  $('#import').onclick=openImport;$('#export').onclick=doExport;$('#hamb').onclick=()=>{closePanels();document.body.classList.add('showNav')};
  $('#scrim').onclick=closePanels;
  for(const el of [$('#many'),$('#folder')])el.onchange=()=>{if(el.files.length)planImport([...el.files].map(file=>({file,path:file.webkitRelativePath||file.name})))};
  document.addEventListener('keydown',e=>{
    if(modal.open)return;
    if(e.key==='Escape'){if($('#query').value)go(cat,filter);else closePanels();$('#query').blur()}
    if(e.target.tagName==='INPUT')return;
    if(e.key==='/'){e.preventDefault();$('#query').focus()}
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo()}
  });
  window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
  let leave;
  function resetDrag(){clearTimeout(leave);$$('.over').forEach(el=>el.classList.remove('over'));$('#dropHint').hidden=true}
  window.addEventListener('dragover',e=>{
    if(!e.dataTransfer.types.includes('Files'))return;e.preventDefault();resetDrag();
    const el=e.target.closest('[data-s],.dropzone');if(el)el.classList.add('over');else if(!modal.open)$('#dropHint').hidden=false;
    leave=setTimeout(resetDrag,200)
  });
  window.addEventListener('drop',async e=>{
    e.preventDefault();resetDrag();if(modal.open&&!$('.dropzone'))return;
    try{const idx=e.target.closest('[data-s]')?.dataset.s,items=await Pack.drop(e.dataTransfer);
    if(items.length===1&&idx!=null&&!items[0].path.includes('/')){select(slots[idx]);await replace(slots[idx],items[0].file)}
    else if(items.length)await planImport(items)}catch(err){notifyError(err)}
  });
}
async function boot(){
  document.body.classList.add('loading');$('#list').innerHTML='<div class="blank">正在读取物料和点九标记…</div>';
  await parallel(slots.filter(s=>s.r.files[s.dir]),async s=>{
    s.asset=await loadAsset(toBlob(s.r.files[s.dir]),s.r.id,s.r.id);delete s.r.files[s.dir];
  });
  release();render();bind();document.body.classList.remove('loading')
}
boot().catch(err=>{$('#list').textContent='读取失败，'+err.message;console.error(err)});
})();
