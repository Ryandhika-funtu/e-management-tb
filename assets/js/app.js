const API='https://script.google.com/macros/s/AKfycbwQdxucpnHWW5fVRm0ddp3xuoHyKBW0JdbmSxtq3yT5PpDnzXArEG4FuJ3YC6465Qw3/exec';
const WA='https://wa.me/6281318427266';
const RT=['','Inspection/Repair/Bench Check/Overhaul/Modification/Test/Others','Temporary Storage'];
const WT=['','Inspection','Repair','Bench Check','Overhaul','Modification','Test','Calibration','Cleaning','Others'];

//  Professional Crisp SVG Icons
const ICO = {
  scan: `<svg class="ico" viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>`,
  camera: `<svg class="ico" viewBox="0 0 24 24"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  gallery: `<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  refresh: `<svg class="ico" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  plus: `<svg class="ico ico-lg" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  plusSm: `<svg class="ico" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  list: `<svg class="ico ico-lg" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  admin: `<svg class="ico ico-lg" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  user: `<svg class="ico" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  chevron: `<svg class="ico" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>`,
  key: `<svg class="ico" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>`,
  logout: `<svg class="ico" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  edit: `<svg class="ico" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash: `<svg class="ico" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  close: `<svg class="ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  imageSm: `<svg class="ico" style="width:13px;height:13px" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  download: `<svg class="ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  fileSheet: `<svg class="ico" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>`,
  filePdf: `<svg class="ico" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15v-2h1.5a1 1 0 0 1 0 2H9z"/></svg>`,
  grid: `<svg class="ico" style="width:14px;height:14px" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  table: `<svg class="ico" style="width:14px;height:14px" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>`,
  ocr: `<svg class="ico" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 13h6"/><path d="M9 17h4"/></svg>`,
  chart: `<svg class="ico ico-lg" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  check: `<svg class="ico" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  userCheck: `<svg class="ico" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>`,
  userX: `<svg class="ico" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>`,
  swap: `<svg class="ico ico-lg" viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
  chkOut: `<svg class="ico" viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`,
  chkIn: `<svg class="ico" viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 7 5 12 10 17"/><line x1="5" y1="12" x2="17" y2="12"/></svg>`,
  hangar: `<svg class="ico" viewBox="0 0 24 24"><path d="M3 21V9l9-6 9 6v12"/><path d="M9 21v-7h6v7"/></svg>`
};

const S=[
['Identitas Part',[['ac','A/C REG / NHA (1)'],['owner','Owner (2)','owner_sel'],['desc','Description (3)'],['pn','Part Number (4)'],['sn','Serial Number (5)'],['qty','Qty (6)','number']]],
['Alasan Pelepasan (7)',[['rno','Order/Jobcard/MDR/PD Sheet No (7.a)'],['rtype','Jenis (7.b)','sel',RT],['rdet','Keterangan (7.b)']]],
['Kondisi',[['disc','Discrepancy / Condition (8)','area']]],
['Pekerjaan (9)',[['wno','Order/Jobcard/MDR/PD Sheet No (9.a)'],['wtype','Jenis (9.b)','sel',WT],['wdet','Keterangan (9.b)']]],
['Pengesahan',[['rby','Removed/Inspected by (10)'],['rdate','Date (11)','date'],['dby','Declared Serviceable by (12)'],['ddate','Date (13)','date']]],
['Status & Lokasi',[['status','Serviceable / Un-Serviceable (14)','sel',['Unserviceable','Serviceable']],['loc','Current Location','loc_sel']]],
['Sisi Belakang (15), jika perlu',[['pos','Pos'],['ref','Reference'],['tsn','TSN/CSN'],['tso','TSO/CSO'],['tbo','TBO'],['bdisc','Discrepancy','area']]]];

const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const EN_MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function fmtDateEn(raw,includeTime=false){
  const s=String(raw==null?'':raw).replace(/^'+/,'').trim();
  if(!s || s==='-')return s||'';
  let m=s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[T\s]+(\d{1,2}:\d{2}(?::\d{2})?))?$/);
  if(m){
    const y=+m[1],mo=+m[2]-1,d=+m[3];
    const dt=new Date(y,mo,d);
    if(!isNaN(dt.getTime()) && dt.getFullYear()===y && dt.getMonth()===mo && dt.getDate()===d){
      const base=String(d).padStart(2,'0')+' '+EN_MONTHS[mo]+' '+y;
      return (includeTime && m[4])?base+' '+m[4]:base;
    }
  }
  m=s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})(?:[T\s]+(\d{1,2}:\d{2}(?::\d{2})?))?$/);
  if(m){
    const d=+m[1],mo=+m[2]-1,y=+m[3];
    const dt=new Date(y,mo,d);
    if(!isNaN(dt.getTime()) && dt.getFullYear()===y && dt.getMonth()===mo && dt.getDate()===d){
      const base=String(d).padStart(2,'0')+' '+EN_MONTHS[mo]+' '+y;
      return (includeTime && m[4])?base+' '+m[4]:base;
    }
  }
  m=s.match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})(?:\s+(\d{1,2}:\d{2}(?::\d{2})?))?$/i);
  if(m){
    const idx=EN_MONTHS.findIndex(mon=>mon.toLowerCase()===m[2].toLowerCase());
    if(idx>=0){
      const base=m[1].padStart(2,'0')+' '+EN_MONTHS[idx]+' '+m[3];
      return (includeTime && m[4])?base+' '+m[4]:base;
    }
  }
  return s;
}
function toIsoInputDate(raw){
  const s=String(raw==null?'':raw).replace(/^'+/,'').trim();
  if(!s)return '';
  if(/^\d{4}-\d{2}-\d{2}$/.test(s))return s;
  const dt=parsePartDate(s);
  if(!dt)return '';
  return dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
}
let tok=localStorage.getItem('tok'),me=JSON.parse(localStorage.getItem('me')||'null'),parts=JSON.parse(localStorage.getItem('cache_parts')||'[]'),locations=JSON.parse(localStorage.getItem('cache_locs')||'[]'),owners=JSON.parse(localStorage.getItem('cache_owners')||'[]'),coReasons=JSON.parse(localStorage.getItem('cache_co_reasons')||'[]'),acOwnerMap=JSON.parse(localStorage.getItem('cache_ac_owners')||'{}'),view='list',listMode=localStorage.getItem('listMode')||'cards',coMode=localStorage.getItem('coMode')||'cards',ciMode=localStorage.getItem('ciMode')||'cards',coQuery='',coStatus='',ciQuery='',hangarScope=localStorage.getItem('hangarScope')||localStorage.getItem('sumHangar')||'ALL',sumAcFilter='',sumSub='overview',over3Mode=localStorage.getItem('over3Mode')||'table',over3Query='',over3Chk=[],over3Loc='',scrapMode=localStorage.getItem('scrapMode')||'table',scrapQuery='',scrapLoc='',scrapOwner='',admSub='users',logMode=localStorage.getItem('logMode')||'table',logQuery='',pageSize=+(localStorage.getItem('pageSize')||20),curPage=1,listQuery='',listStatus='',listChk='',edit=null,sc=null,onc=null,photoData='';

const isServSt=st=>/^serviceable$/i.test(String(st||'').trim());
const isScrapSt=st=>/^(?:scrap|scrap\s*\/\s*condemned|condemned)$/i.test(String(st||'').trim());
const isUnservSt=st=>!isServSt(st) && !isScrapSt(st);
const isSendToCardex=p=>String((p&&p.coCat)||'').trim().toUpperCase()==='SEND TO CARDEX';
const getStatusLabel=st=>isServSt(st)?'Serviceable':(isScrapSt(st)?'Scrap/Condemned':'Un-Serviceable');
const getStatusShort=st=>isServSt(st)?'SVC':(isScrapSt(st)?'SCRAP':'UNSVC');
const getStatusBadgeCls=st=>isServSt(st)?'ok':(isScrapSt(st)?'scrap':'');
const getStatusRowCls=st=>isServSt(st)?'row-ok':(isScrapSt(st)?'row-scrap':'row-un');
const getStatusCardCls=st=>isServSt(st)?'ok':(isScrapSt(st)?'scrap':'');
const canWrite=()=>Boolean(me && ['pic','pic-h1','pic-h3','admin'].includes(me.r));
const canCheckInOut=canWrite;
const getPicLocPrefix=()=>me && me.r==='pic-h1' ? 'H1-' : (me && me.r==='pic-h3' ? 'H3-' : '');
const formatPicLoc=raw=>{
  const clean=String(raw||'').trim().toUpperCase();
  if(!clean)return '';
  const pfx=getPicLocPrefix();
  if(pfx && !clean.startsWith(pfx)){
    return pfx+clean.replace(/^H[13]-/i,'');
  }
  return clean;
};

function getEffectiveHangarScope(){
  const pfx=getPicLocPrefix();
  if(pfx==='H1-')hangarScope='H1';
  else if(pfx==='H3-')hangarScope='H3';
  else if(!['ALL','H1','H3'].includes(hangarScope))hangarScope='ALL';
  return hangarScope;
}
function getHangarScopeLabel(hVal=getEffectiveHangarScope()){
  if(hVal==='H1')return 'Hangar 1 (H1-)';
  if(hVal==='H3')return 'Hangar 3 (H3-)';
  return 'Hangar 1 & 3';
}
function filterByHangarScope(list,hVal=getEffectiveHangarScope()){
  return (list||[]).filter(p=>{
    const loc=String(p.loc||'').trim().toUpperCase();
    if(hVal==='H1')return loc.startsWith('H1-');
    if(hVal==='H3')return loc.startsWith('H3-');
    return true;
  });
}
function renderHangarBarHtml(domainList=parts){
  const cur=getEffectiveHangarScope();
  const pfx=getPicLocPrefix();
  const h1Count=domainList.filter(p=>String(p.loc||'').trim().toUpperCase().startsWith('H1-')).length;
  const h3Count=domainList.filter(p=>String(p.loc||'').trim().toUpperCase().startsWith('H3-')).length;
  const activeCount=cur==='H1'?h1Count:(cur==='H3'?h3Count:domainList.length);
  return `
    <div class="hangar-bar" role="region" aria-label="Filter Utama Hangar">
      <div class="hangar-bar-head">
        <span class="hangar-bar-title">${ICO.hangar}<span>Filter Utama Hangar</span></span>
        <span class="hangar-bar-badge">${esc(getHangarScopeLabel(cur))} &bull; ${activeCount} Part</span>
      </div>
      <div class="hangar-pills" role="group" aria-label="Pilih Hangar">
        <button type="button" data-hangar="H1" class="${cur==='H1'?'active':''}" ${pfx==='H3-'?'disabled':''}>Hangar 1 (${h1Count})</button>
        <button type="button" data-hangar="H3" class="${cur==='H3'?'active':''}" ${pfx==='H1-'?'disabled':''}>Hangar 3 (${h3Count})</button>
        <button type="button" data-hangar="ALL" class="${cur==='ALL'?'active':''}" ${pfx?'disabled':''}>Hangar 1 &amp; 3 (${domainList.length})</button>
      </div>
    </div>`;
}
function bindHangarBarEvents(onChange){
  app.querySelectorAll('.hangar-pills button[data-hangar]').forEach(btn=>{
    btn.onclick=()=>{
      const next=btn.dataset.hangar;
      if(next===getEffectiveHangarScope())return;
      hangarScope=next;
      localStorage.setItem('hangarScope',hangarScope);
      if(typeof onChange==='function')onChange(next);
    };
  });
}

function toast(m, type = 'default', duration = 3500) {
  const t = $('#ts');
  const styles = {
    default: { bg: 'var(--navy)', color: '#ffffff', border: 'transparent' },
    gemini:  { bg: '#0f766e', color: '#ffffff', border: '#5eead4' },
    drive:   { bg: '#d97706', color: '#ffffff', border: '#fde68a' },
    error:   { bg: 'var(--red)', color: '#ffffff', border: '#fecaca' }
  };
  const st = styles[type] || styles.default;
  t.textContent = m;
  t.style.background = st.bg;
  t.style.color = st.color;
  t.style.border = '1.5px solid ' + st.border;
  t.style.display = 'block';
  clearTimeout(t.h);
  t.h = setTimeout(() => { t.style.display = 'none'; }, duration);
}

async function api(a,d){
  if(window.google && google.script && google.script.run){
    return new Promise((res,rej)=>{
      google.script.run
        .withSuccessHandler(j=>{
          if(!j.ok){if(/^Sesi/.test(j.e))logout(true);rej(new Error(j.e))}
          else res(j.d);
        })
        .withFailureHandler(err=>rej(new Error(err.message||'Gagal terhubung ke server')))
        .apiCall({a,t:tok,d});
    });
  }
  if(!/^https:/.test(API))throw new Error('URL Apps Script belum diisi di app.js');
  const r=await fetch(API,{method:'POST',body:JSON.stringify({a,t:tok,d})}),j=await r.json();
  if(!j.ok){if(/^Sesi/.test(j.e))logout(true);throw new Error(j.e)}
  return j.d;
}

async function run(fn){$('#bz').classList.add('on');try{return await fn()}catch(e){toast(e.message,'error',4800)}finally{$('#bz').classList.remove('on')}}
const buildAcOwnerMap=list=>{
  const map={...acOwnerMap};
  (list||[]).forEach(item=>{
    const ac=String(item.ac||'').trim().toUpperCase();
    const ow=String(item.owner||'').trim().toUpperCase();
    if(ac && ow)map[ac]=ow;
  });
  return map;
};
const saveLocalCache=()=>{
  try{
    localStorage.setItem('cache_parts',JSON.stringify(parts));
    localStorage.setItem('cache_locs',JSON.stringify(locations));
    localStorage.setItem('cache_owners',JSON.stringify(owners));
    localStorage.setItem('cache_co_reasons',JSON.stringify(coReasons));
    localStorage.setItem('cache_ac_owners',JSON.stringify(acOwnerMap));
  }catch(e){}
};
const load=async()=>{
  const res=await api('list');
  const pfx=getPicLocPrefix();
  if(Array.isArray(res)){
    acOwnerMap=buildAcOwnerMap(res);
    parts=pfx?res.filter(p=>String(p.loc||'').trim().toUpperCase().startsWith(pfx)):res;
  }else{
    const rawParts=res.parts||[];
    const rawLocs=res.locations||[];
    acOwnerMap={...(res.acOwners||{}), ...buildAcOwnerMap(rawParts)};
    parts=pfx?rawParts.filter(p=>String(p.loc||'').trim().toUpperCase().startsWith(pfx)):rawParts;
    locations=pfx?rawLocs.filter(l=>String(l||'').trim().toUpperCase().startsWith(pfx)):rawLocs;
    owners=res.owners||[];
    if(Array.isArray(res.coReasons))coReasons=res.coReasons;
  }
  saveLocalCache();
};

function logout(q){tok=null;me=null;parts=[];locations=[];owners=[];coReasons=[];acOwnerMap={};localStorage.removeItem('tok');localStorage.removeItem('me');localStorage.removeItem('cache_parts');localStorage.removeItem('cache_locs');localStorage.removeItem('cache_owners');localStorage.removeItem('cache_co_reasons');localStorage.removeItem('cache_ac_owners');hdr();nav();authView();if(q)toast('Sesi habis, silakan login ulang')}

function hdr(){
  $('#who').textContent=me?me.n+' ('+me.nip+')':'';
  if(!me){$('#hb').innerHTML='';return}
  $('#hb').innerHTML=`
    <button class="acc-btn" id="accBtn" type="button" aria-expanded="false">
      ${ICO.user}<span>Akun</span>${ICO.chevron}
    </button>
    <div class="acc-menu" id="accMenu" role="menu">
      <button type="button" id="cp">${ICO.key}<span>Change Password</span></button>
      <div class="acc-sep"></div>
      <button type="button" class="danger" id="lo">${ICO.logout}<span>Log Out</span></button>
    </div>`;
  const btn=$('#accBtn'),menu=$('#accMenu');
  btn.onclick=e=>{
    e.stopPropagation();
    const open=menu.classList.toggle('open');
    btn.setAttribute('aria-expanded',open);
  };
  $('#lo').onclick=()=>{menu.classList.remove('open');logout()};
  $('#cp').onclick=()=>{
    menu.classList.remove('open');
    modal(`
      <h3>Change Password</h3>
      <p style="font-size:12.5px;color:var(--muted);margin-top:-4px">
        Password baru minimal 8 karakter, mengandung huruf (a-z) dan karakter spesial.
      </p>
      <label>Password Lama <span style="color:var(--red)">*</span>
        <input id="cpOld" type="password" autocomplete="current-password">
      </label>
      <label>Password Baru <span style="color:var(--red)">*</span>
        <input id="cpNew" type="password" autocomplete="new-password">
      </label>
      <label>Konfirmasi Password Baru <span style="color:var(--red)">*</span>
        <input id="cpConf" type="password" autocomplete="new-password">
      </label>
      <div class="row" style="margin-top:14px;margin-bottom:0">
        <button type="button" class="s" id="cpCancel" style="flex:1">Batal</button>
        <button type="button" class="p" id="cpSave" style="flex:1;padding:10px 14px">Simpan Password</button>
      </div>
    `);
    $('#cpCancel').onclick=closeM;
    const submitChpw=()=>run(async()=>{
      const o=$('#cpOld').value;
      const n=$('#cpNew').value;
      const c=$('#cpConf').value;
      if(!o)throw new Error('Password lama wajib diisi');
      if(!/^(?=.*[A-Za-z])(?=.*[^A-Za-z0-9]).{8,64}$/.test(n)){
        throw new Error('Password baru minimal 8 karakter, berisi huruf dan karakter spesial');
      }
      if(n!==c)throw new Error('Konfirmasi password baru tidak cocok');
      await api('chpw',{old:o,pw:n});
      closeM();
      toast('Password berhasil diubah');
    });
    $('#cpSave').onclick=submitChpw;
    $('#cpConf').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitChpw()}};
    requestAnimationFrame(()=>$('#cpOld').focus());
  };
}
document.addEventListener('click',e=>{
  const menu=$('#accMenu');
  if(menu && !e.target.closest('#hb'))menu.classList.remove('open');
});

const NO_SPACE_IDS = ['f_ac', 'f_pn', 'f_sn', 'f_rno', 'f_wno'];

document.addEventListener('input', e => {
  const el = e.target;
  if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA')) return;
  if (el.type === 'password' || el.type === 'date' || el.type === 'number' || el.type === 'file' || el.type === 'email' || el.id === 'nip') return;
  const start = el.selectionStart;
  let val = el.value.toUpperCase();
  let removedBefore = 0;
  if (NO_SPACE_IDS.includes(el.id)) {
    if (typeof start === 'number') {
      removedBefore = (val.slice(0, start).match(/\s+/g) || []).join('').length;
    }
    val = val.replace(/\s+/g, '');
  }
  if (el.value !== val) {
    el.value = val;
    if (typeof start === 'number') {
      const pos = Math.max(0, start - removedBefore);
      el.setSelectionRange(pos, pos);
    }
  }
});

function nav(){
  $('#nav').innerHTML=me?[
    ...(canWrite()?[['in',ICO.plus,'Input Data']]:[]),
    ['list',ICO.list,'Daftar'],
    ['co',ICO.chkOut,'Check-Out'],
    ['ci',ICO.chkIn,'Check-In'],
    ['sum',ICO.chart,'Summary'],
    ...(me.r==='admin'?[['adm',ICO.admin,'Admin']]:[])
  ].map(([k,i,l])=>`<button class="${view===k?'on':''}" data-v=${k}>${i}<span>${l}</span></button>`).join(''):'';
}
$('#nav').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.v)};
function go(v,p){
  if(v==='in' && !canWrite()){
    toast('Akses ditolak: Hanya role PIC atau Admin yang dapat mengakses Input Data');
    v='list';
  }
  view=v;
  app.classList.toggle('narrow-view', v==='in' || (v==='adm' && admSub==='users'));
  app.classList.toggle('has-float-save', v==='in');
  nav();
  ({in:()=>inView(p),list:listView,co:checkOutView,ci:checkInView,sum:sumView,adm:admView})[v]();
  requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:'instant'}));
}

function authView(reg){
  app.classList.add('narrow-view');
  app.innerHTML=`<div class=card style="margin-top:24px"><h2>${reg?'Daftar akun':'Masuk'}</h2>
  <label>Nomor pegawai<input id=nip inputmode=text autocomplete=username></label>
  ${reg?'<label>Nama lengkap<input id=nm></label>':''}
  <label>Password<input id=pw type=password autocomplete=${reg?'new-password':'current-password'}></label>
  ${reg?'<p><small>Minimal 8 karakter, berisi huruf (a-z) dan karakter spesial.</small></p>':''}
  <button class=p id=go>${reg?'Daftar':'Masuk'}</button>
  <p class=ctr><a href=# id=sw>${reg?'Sudah punya akun? Masuk':'Belum punya akun? Daftar'}</a></p>
  <p class=ctr><small>Lupa password? <a href="${WA}" target=_blank rel=noopener>Hubungi admin via WhatsApp</a></small></p></div>`;
  $('#sw').onclick=e=>{e.preventDefault();authView(!reg)};
  const submitAuth=()=>run(async()=>{
    const nip=$('#nip').value.trim(),pw=$('#pw').value;
    if(reg){
      if(!/^(?=.*[A-Za-z])(?=.*[^A-Za-z0-9]).{8,}$/.test(pw))throw new Error('Password minimal 8 karakter, berisi huruf dan karakter spesial');
      toast(await api('register',{nip,n:$('#nm').value,pw}));authView();return;
    }
    const r=await api('login',{nip,pw});tok=r.t;me=r.u;localStorage.setItem('tok',tok);localStorage.setItem('me',JSON.stringify(me));
    hdr();await load();go('list');
  });
  $('#go').onclick=submitAuth;
  ['#nip','#nm','#pw'].forEach(sel=>{
    const el=$(sel);
    if(el)el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitAuth()}};
  });
}

// Kompresi gambar otomatis sebelum diunggah (maks. 1280px, JPEG 78%) agar upload & download cepat
function compressImage(file, maxDim = 1280, quality = 0.78){
  return new Promise((resolve,reject)=>{
    if(!file || !file.type.startsWith('image/')){
      reject(new Error('File yang dipilih harus berupa gambar'));
      return;
    }
    const reader=new FileReader();
    reader.onload=e=>{
      const img=new Image();
      img.onload=()=>{
        let w=img.width;
        let h=img.height;
        if(w>maxDim || h>maxDim){
          if(w>h){
            h=Math.round(h*(maxDim/w));
            w=maxDim;
          }else{
            w=Math.round(w*(maxDim/h));
            h=maxDim;
          }
        }
        const canvas=document.createElement('canvas');
        canvas.width=w;
        canvas.height=h;
        const ctx=canvas.getContext('2d');
        ctx.fillStyle='#ffffff';
        ctx.fillRect(0,0,w,h);
        ctx.drawImage(img,0,0,w,h);
        resolve(canvas.toDataURL('image/jpeg',quality));
      };
      img.onerror=()=>reject(new Error('Gagal memproses file gambar'));
      img.src=e.target.result;
    };
    reader.onerror=()=>reject(new Error('Gagal membaca file gambar'));
    reader.readAsDataURL(file);
  });
}

function renderPhotoWidget(highlightMissing){
  const box=$('#photoWidget');
  if(!box)return;
  box.classList.toggle('missing', Boolean(highlightMissing && !photoData));
  if(photoData){
    box.innerHTML=`
      <div class="photo-preview">
        <img src="${esc(photoData)}" alt="Preview Foto Part">
      </div>
      <div class="photo-actions">
        <button type="button" class="s" id="btnCam">${ICO.camera}<span>Foto Ulang</span></button>
        <button type="button" class="s" id="btnGal">${ICO.gallery}<span>Ganti Galeri</span></button>
      </div>
      <div style="margin-top:8px">
        <button type="button" class="d" style="width:100%" id="btnDelPhoto">${ICO.trash}<span>Hapus Foto</span></button>
      </div>`;
  }else{
    box.innerHTML=`
      <div class="photo-actions">
        <button type="button" class="s" id="btnCam">${ICO.camera}<span>Ambil Foto</span></button>
        <button type="button" class="s" id="btnGal">${ICO.gallery}<span>Pilih Galeri</span></button>
      </div>
      <div class="photo-hint">Wajib mengambil foto part langsung dari kamera atau memilih dari galeri (otomatis dikompresi agar cepat).</div>`;
  }
  $('#btnCam').onclick=()=>$('#inpCam').click();
  $('#btnGal').onclick=()=>$('#inpGal').click();
  if($('#btnDelPhoto'))$('#btnDelPhoto').onclick=()=>{photoData='';renderPhotoWidget(true)};
}

function getAllLocations(){
  const pfx=getPicLocPrefix();
  const merged=Array.from(new Set([
    ...locations,
    ...parts.map(p=>String(p.loc||'').trim().toUpperCase()).filter(Boolean)
  ])).sort();
  return pfx?merged.filter(l=>l.startsWith(pfx)):merged;
}

function buildLocationOptions(selectedVal){
  const sel=String(selectedVal||'').trim().toUpperCase();
  const list=getAllLocations();
  if(sel && !list.includes(sel))list.unshift(sel);
  return '<option value="">-- Pilih Current Location --</option>'
    +list.map(x=>`<option value="${esc(x)}" ${x===sel?'selected':''}>${esc(x)}</option>`).join('');
}

function promptAddLocation(selectEl){
  const oldSub=$('#subMd');
  if(oldSub)oldSub.remove();

  const pfx=getPicLocPrefix();
  const overlay=document.createElement('div');
  overlay.id='subMd';
  overlay.innerHTML=`
    <div class="sub-box" role="dialog" aria-modal="true">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <h3 style="margin:0;font-size:15.5px">Tambah Current Location</h3>
        <button type="button" class="s" id="subClose" aria-label="Tutup" style="width:30px;height:30px;padding:0;border-radius:50%">${ICO.close}</button>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin:0 0 12px">
        ${pfx
          ? `Lokasi baru akan otomatis disimpan dengan awalan <b>${esc(pfx)}</b> (misal: <b>RACK 10</b> &rarr; <b>${esc(pfx)}RACK 10</b>).`
          : 'Lokasi baru akan otomatis tersimpan ke database dan langsung terpilih pada daftar.'}
      </p>
      <label>Nama Lokasi Baru ${pfx?`<span style="color:var(--blue);font-weight:700">(${esc(pfx)}...)</span>`:''} <span style="color:var(--red)">*</span>
        <input id="subLocInp" type="text" placeholder="${pfx?'Contoh: RACK 10':'Contoh: HANGAR 4 / HOLDING TB / RACK A1'}" autocomplete="off">
      </label>
      <div class="row" style="margin-top:14px;margin-bottom:0">
        <button type="button" class="s" id="subCancel" style="flex:1">Batal</button>
        <button type="button" class="p" id="subSave" style="flex:1;padding:10px 14px">Simpan Lokasi</button>
      </div>
    </div>`;

  const closeSub=()=>overlay.remove();
  overlay.onclick=e=>{if(e.target===overlay)closeSub()};
  document.body.append(overlay);

  const inp=$('#subLocInp');
  $('#subClose').onclick=closeSub;
  $('#subCancel').onclick=closeSub;

  const submitLoc=()=>run(async()=>{
    const rawInp=inp.value.trim().toUpperCase();
    if(!rawInp){
      inp.focus();
      throw new Error('Nama lokasi baru wajib diisi');
    }
    const cleanLoc=formatPicLoc(rawInp);
    const updatedLocs=await api('add_loc',{loc:cleanLoc});
    if(Array.isArray(updatedLocs))locations=updatedLocs;
    else if(!locations.includes(cleanLoc))locations.push(cleanLoc);
    saveLocalCache();
    if(selectEl){
      selectEl.innerHTML=buildLocationOptions(cleanLoc);
      selectEl.value=cleanLoc;
    }
    closeSub();
    toast('Lokasi "'+cleanLoc+'" ditambahkan ke database');
  });

  $('#subSave').onclick=submitLoc;
  inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitLoc()}};
  requestAnimationFrame(()=>inp.focus());
}

function getAllOwners(){
  return Array.from(new Set([
    ...owners,
    ...parts.map(p=>String(p.owner||'').trim().toUpperCase()).filter(Boolean)
  ])).sort();
}

function buildOwnerOptions(selectedVal){
  const sel=String(selectedVal||'').trim().toUpperCase();
  const list=getAllOwners();
  if(sel && !list.includes(sel))list.unshift(sel);
  return '<option value="">-- Pilih Owner --</option>'
    +list.map(x=>`<option value="${esc(x)}" ${x===sel?'selected':''}>${esc(x)}</option>`).join('');
}

function promptAddOwner(selectEl){
  const oldSub=$('#subMd');
  if(oldSub)oldSub.remove();

  const overlay=document.createElement('div');
  overlay.id='subMd';
  overlay.innerHTML=`
    <div class="sub-box" role="dialog" aria-modal="true">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <h3 style="margin:0;font-size:15.5px">Tambah Owner Baru</h3>
        <button type="button" class="s" id="subClose" aria-label="Tutup" style="width:30px;height:30px;padding:0;border-radius:50%">${ICO.close}</button>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin:0 0 12px">
        Nama Owner baru akan otomatis tersimpan ke sheet <b>owner</b> dan langsung terpilih pada daftar.
      </p>
      <label>Nama Owner Baru <span style="color:var(--red)">*</span>
        <input id="subOwnerInp" type="text" placeholder="Contoh: GARUDA INDONESIA / KLM / AEROTRANS CARGO" autocomplete="off">
      </label>
      <div class="row" style="margin-top:14px;margin-bottom:0">
        <button type="button" class="s" id="subCancel" style="flex:1">Batal</button>
        <button type="button" class="p" id="subSave" style="flex:1;padding:10px 14px">Simpan Owner</button>
      </div>
    </div>`;

  const closeSub=()=>overlay.remove();
  overlay.onclick=e=>{if(e.target===overlay)closeSub()};
  document.body.append(overlay);

  const inp=$('#subOwnerInp');
  $('#subClose').onclick=closeSub;
  $('#subCancel').onclick=closeSub;

  const submitOwner=()=>run(async()=>{
    const cleanOwner=inp.value.trim().toUpperCase();
    if(!cleanOwner){
      inp.focus();
      throw new Error('Nama Owner baru wajib diisi');
    }
    const updatedOwners=await api('add_owner',{owner:cleanOwner});
    if(Array.isArray(updatedOwners))owners=updatedOwners;
    else if(!owners.includes(cleanOwner))owners.push(cleanOwner);
    saveLocalCache();
    if(selectEl){
      selectEl.innerHTML=buildOwnerOptions(cleanOwner);
      selectEl.value=cleanOwner;
      delete selectEl.dataset.autofilled;
      selectEl.dispatchEvent(new Event('change'));
    }
    closeSub();
    toast('Owner "'+cleanOwner+'" ditambahkan ke database');
  });

  $('#subSave').onclick=submitOwner;
  inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitOwner()}};
  requestAnimationFrame(()=>inp.focus());
}

function field([k,l,t,o],v,req){
  const id='f_'+k;v=String(v||'').trim();
  const mark=req?' <span style="color:var(--red)">*</span>':'';
  if(t==='area')return `<label>${l}${mark}<textarea id=${id} rows=3>${esc(v)}</textarea></label>`;
  if(t==='sel'){
    const opts=[...o];
    if(v && !opts.some(x=>x.toLowerCase()===v.toLowerCase()))opts.push(v);
    return `<label>${l}${mark}<select id=${id}>${opts.map(x=>`<option value="${esc(x)}" ${x.toLowerCase()===v.toLowerCase()?'selected':''}>${esc(x)}</option>`).join('')}</select></label>`;
  }
  if(t==='loc_sel')return `<label>${l}${mark}<div class="row" style="margin-bottom:0"><select id=${id}>${buildLocationOptions(v)}</select><button type="button" class="s" id="${id}_add" title="Tambah Lokasi Baru" aria-label="Tambah Lokasi Baru" style="padding:0 13px">${ICO.plusSm}</button></div></label>`;
  if(t==='owner_sel')return `<label>${l}${mark}<div class="row" style="margin-bottom:0"><select id=${id}>${buildOwnerOptions(v)}</select><button type="button" class="s" id="${id}_add" title="Tambah Owner Baru" aria-label="Tambah Owner Baru" style="padding:0 13px">${ICO.plusSm}</button></div></label>`;
  if(t==='date'){
    const isoVal=toIsoInputDate(v);
    const dispVal=fmtDateEn(isoVal||v,false);
    return `<label>${l}${mark}<input id=${id} type="date" value="${esc(isoVal)}" oninput="const p=document.getElementById('${id}_disp');if(p)p.textContent=this.value?fmtDateEn(this.value):'-'"><small id="${id}_disp" style="display:block;margin-top:4px;font-weight:600;color:var(--blue)">${esc(dispVal||'-')}</small></label>`;
  }
  return `<label>${l}${mark}<input id=${id} type=${t||'text'} ${t==='number'?'inputmode=numeric':''} value="${esc(v)}"></label>`;
}

function inView(p){
  edit=p||null;
  const v=p||{status:'Unserviceable',qty:'1'};
  photoData=v.photo||'';
  const optSections=['Pekerjaan (9)','Pengesahan','Sisi Belakang (15), jika perlu'];
  app.innerHTML=`
    <div class=card>
      <h3>${p?'Edit part':'Input part baru'}</h3>
      <label>Part Identification Code (barcode) <span style="color:var(--red)">*</span>
        <div class=row>
          <input id=f_bc value="${esc(v.bc||'')}" ${p?'readonly':''}>
          ${p?'':`<button class=s id=sc type=button>${ICO.scan}<span>Scan</span></button>`}
        </div>
      </label>
      <div style="margin-top:12px;padding-top:12px;border-top:1px dashed var(--border-strong)">
        <div style="font-size:12px;font-weight:600;color:var(--navy);margin-bottom:6px">Auto-Fill via Foto Tag (Halaman Depan)</div>
        <input type="file" id="inpOcrCam" accept="image/*" capture="environment" hidden>
        <input type="file" id="inpOcrGal" accept="image/*" hidden>
        <div class="photo-actions">
          <button type="button" class="s" id="btnOcrCam" style="background:var(--blue-soft);color:var(--blue);border-color:#bfdbfe">${ICO.ocr}<span>Foto Tag (OCR)</span></button>
          <button type="button" class="s" id="btnOcrGal">${ICO.gallery}<span>Tag dari Galeri</span></button>
        </div>
        ${me && me.r==='admin' ? `
          <div style="margin-top:8px">
            <button type="button" class="s" id="btnAuthDriveOcr" style="width:100%;background:#fffbeb;color:#b45309;border-color:#fcd34d">
              ${ICO.key}<span>Otorisasi Google Drive OCR (Admin)</span>
            </button>
          </div>
        ` : ''}
        <div style="font-size:11.5px;color:var(--muted);margin-top:6px">Foto halaman depan tag (cetak/tulisan tangan) untuk mengisi form otomatis. Harap periksa kembali hasil pembacaan.</div>
      </div>
    </div>
    <div class=card>
      <h4><span>Foto Part</span><span class="req-badge">Wajib diisi</span></h4>
      <input type="file" id="inpCam" accept="image/*" capture="environment" hidden>
      <input type="file" id="inpGal" accept="image/*" hidden>
      <div class="photo-box" id="photoWidget"></div>
    </div>`
    +S.map(([t,fs])=>{
      const isOptSec=optSections.includes(t);
      return `<div class=card><h4><span>${t}</span>${isOptSec?'<span style="font-size:10.5px;color:var(--muted);text-transform:none;font-weight:500">Opsional</span>':'<span class="req-badge">Wajib</span>'}</h4>${fs.map(f=>field(f,v[f[0]],!isOptSec && f[0]!=='sn')).join('')}</div>`;
    }).join('')
    +`<div class="float-save-bar"><div id="ocrPersistToast" hidden></div><button class=p id=sv>Simpan Data</button></div>`;

  renderPhotoWidget(false);
  $('#f_loc_add').onclick=()=>promptAddLocation($('#f_loc'));
  $('#f_owner_add').onclick=()=>promptAddOwner($('#f_owner'));

  // Sinkronisasi daftar lokasi & owner terbaru dari Google Sheets saat membuka form input
  api('locations').then(locs=>{
    if(Array.isArray(locs)){
      locations=locs;
      const curVal=$('#f_loc').value;
      $('#f_loc').innerHTML=buildLocationOptions(curVal);
    }
  }).catch(()=>{});

  api('owners').then(ownList=>{
    if(Array.isArray(ownList)){
      owners=ownList;
      const curVal=$('#f_owner').value;
      $('#f_owner').innerHTML=buildOwnerOptions(curVal);
    }
  }).catch(()=>{});

  // Auto-fill Owner (2) jika A/C REG / NHA (1) cocok dengan database, dan reset jika belum terdaftar
  let isApplyingOcr = false;
  const acInput=$('#f_ac'),ownerInput=$('#f_owner');
  if(acInput && ownerInput){
    ownerInput.addEventListener('change',()=>{
      if(!isApplyingOcr) delete ownerInput.dataset.autofilled;
    });
    const autoFillOwner=(fromOcr=false)=>{
      const acVal=acInput.value.trim().toUpperCase();
      if(!acVal){
        if(ownerInput.dataset.autofilled==='1'){
          ownerInput.value='';
          delete ownerInput.dataset.autofilled;
        }
        return false;
      }
      const localMatch=parts.find(item=>String(item.ac||'').trim().toUpperCase()===acVal && String(item.owner||'').trim());
      const matchedOwner=acOwnerMap[acVal] || (localMatch ? String(localMatch.owner).trim().toUpperCase() : '');
      if(matchedOwner){
        ownerInput.innerHTML=buildOwnerOptions(matchedOwner);
        ownerInput.value=matchedOwner;
        ownerInput.dataset.autofilled='1';
        if(fromOcr) markOcrField(ownerInput);
        return true;
      }else if(ownerInput.dataset.autofilled==='1'){
        ownerInput.value='';
        delete ownerInput.dataset.autofilled;
      }
      return false;
    };
    acInput.addEventListener('input',()=>autoFillOwner(false));
    acInput.addEventListener('change',()=>autoFillOwner(false));
    acInput._autoFillOwner = autoFillOwner;
  }

  let activeOcrBanner=null;

  const updateOcrBanner=()=>{
    const banner=$('#ocrPersistToast');
    if(!banner)return;
    const remCount=app.querySelectorAll('.ocr-filled').length;
    if(!activeOcrBanner || remCount===0){
      activeOcrBanner=null;
      banner.hidden=true;
      banner.innerHTML='';
      return;
    }
    banner.hidden=false;
    banner.innerHTML=`
      <div class="ocr-persist-banner ${esc(activeOcrBanner.engine)}">
        <span>${esc(activeOcrBanner.text)} <b>(${remCount} kolom cek ulang)</b></span>
        <button type="button" id="closeOcrBanner" aria-label="Tutup Info OCR">Tutup</button>
      </div>`;
    const btnClose=$('#closeOcrBanner');
    if(btnClose)btnClose.onclick=()=>{activeOcrBanner=null;updateOcrBanner()};
  };

  const showOcrBanner=(engine,text)=>{
    activeOcrBanner={engine,text};
    updateOcrBanner();
  };

  const clearOcrMarks=()=>{
    app.querySelectorAll('.ocr-filled').forEach(el=>el.classList.remove('ocr-filled'));
    app.querySelectorAll('.ocr-tag').forEach(tag=>tag.remove());
    activeOcrBanner=null;
    updateOcrBanner();
  };

  const markOcrField=el=>{
    if(!el)return;
    el.classList.add('ocr-filled');
    const lbl=el.closest('label');
    if(lbl && !lbl.querySelector('.ocr-tag')){
      const badge=document.createElement('span');
      badge.className='ocr-tag';
      badge.textContent='OCR • Cek Ulang';
      const firstInput=lbl.querySelector('input,select,textarea,.row');
      lbl.insertBefore(badge,firstInput||null);
    }
    if(el.dataset.ocrBound==='1')return;
    el.dataset.ocrBound='1';
    const unmark=()=>{
      if(isApplyingOcr)return;
      if(!el.classList.contains('ocr-filled'))return;
      el.classList.remove('ocr-filled');
      const b=lbl && lbl.querySelector('.ocr-tag');
      if(b)b.remove();
      updateOcrBanner();
    };
    el.addEventListener('input',unmark);
    el.addEventListener('change',unmark);
  };

  const applyOcrResult=rawData=>{
    if(!rawData || typeof rawData!=='object')return;
    // Pisahkan metadata _ocrEngine & _ocrModel agar tidak pernah menyentuh input form
    const {_ocrEngine, _ocrModel, ...data} = rawData;
    isApplyingOcr = true;
    try {
      clearOcrMarks();
      const textKeys=['ac','desc','pn','sn','qty','rno','rdet','disc','wno','wdet','rby','dby'];
      if(!edit && data.bc && !$('#f_bc').value.trim()){
        const bcEl=$('#f_bc');
        bcEl.value=String(data.bc).trim().toUpperCase();
        markOcrField(bcEl);
      }
      const noSpaceKeys=['ac','pn','sn','rno','wno'];
      textKeys.forEach(k=>{
        const el=$('#f_'+k);
        if(el && data[k]!=null && String(data[k]).trim()!==''){
          let val=String(data[k]).trim().toUpperCase();
          if(noSpaceKeys.includes(k))val=val.replace(/\s+/g,'');
          el.value=val;
          markOcrField(el);
        }
      });
      // Reset Owner sebelum dicocokkan dengan A/C REG atau hasil pembacaan OCR
      if(ownerInput){
        ownerInput.value='';
        delete ownerInput.dataset.autofilled;
      }
      ['rdate','ddate'].forEach(k=>{
        const el=$('#f_'+k);
        const val=toIsoInputDate(data[k]);
        if(el && val){
          el.value=val;
          const disp=$('#f_'+k+'_disp');
          if(disp)disp.textContent=fmtDateEn(val);
          markOcrField(el);
        }
      });
      if(data.rtype){
        const matchedRt=RT.find(x=>x && x.toLowerCase()===String(data.rtype).trim().toLowerCase());
        if(matchedRt){
          const el=$('#f_rtype');
          el.value=matchedRt;
          markOcrField(el);
        }
      }
      if(data.wtype){
        const matchedWt=WT.find(x=>x && x.toLowerCase()===String(data.wtype).trim().toLowerCase());
        if(matchedWt){
          const el=$('#f_wtype');
          el.value=matchedWt;
          markOcrField(el);
        }
      }
      if(data.status==='Serviceable' || data.status==='Unserviceable'){
        const el=$('#f_status');
        el.value=data.status;
        markOcrField(el);
      }
      // Koreksi A/C REG berdasarkan daftar registrasi aktif di hangar saat ini (misal JAI / PK-JAI -> ER-JAI)
      if(acInput && acInput.value.trim()){
        const rawAc=acInput.value.trim().toUpperCase().replace(/\s+/g,'');
        const scopedParts=filterByHangarScope(parts);
        const scopedRegs=Array.from(new Set(scopedParts.map(item=>String(item.ac||'').trim().toUpperCase()).filter(Boolean)));
        const allRegs=Array.from(new Set(parts.map(item=>String(item.ac||'').trim().toUpperCase()).filter(Boolean)));
        const pool=scopedRegs.length?scopedRegs:allRegs;
        if(pool.length && !pool.includes(rawAc)){
          const sfxMatch=rawAc.match(/^(?:[A-Z]{1,2}-)?([A-Z0-9]{3,5})$/);
          const sfx=sfxMatch?sfxMatch[1]:'';
          if(sfx.length>=3){
            const hits=pool.filter(r=>r.endsWith('-'+sfx) || r===sfx);
            if(hits.length===1){
              acInput.value=hits[0];
              markOcrField(acInput);
            }
          }
        }
      }

      // 1. Cek auto-fill Owner berdasarkan A/C REG dari database (ikut ditandai kuning OCR)
      const ownerFilledFromAc = (acInput && typeof acInput._autoFillOwner === 'function')
        ? acInput._autoFillOwner(true)
        : false;
      // 2. Jika belum terisi dari A/C REG dan hasil OCR membaca Owner, masukkan & tandai kuning OCR
      if(ownerInput && !ownerFilledFromAc && data.owner && String(data.owner).trim()!==''){
        const ocrOwner=String(data.owner).trim().toUpperCase();
        ownerInput.innerHTML=buildOwnerOptions(ocrOwner);
        ownerInput.value=ocrOwner;
        markOcrField(ownerInput);
      }
      updateOcrBanner();
      const firstHighlighted=app.querySelector('.ocr-filled');
      if(firstHighlighted)firstHighlighted.scrollIntoView({behavior:'smooth',block:'center'});
      return _ocrEngine || 'gemini';
    } finally {
      isApplyingOcr = false;
    }
  };

  const handleOcrFile=e=>{
    const file=e.target.files && e.target.files[0];
    if(!file)return;
    run(async()=>{
      const compressedTag=await compressImage(file,1600,0.85);
      const extracted=await api('ocr_tag',{image:compressedTag,hangar:getEffectiveHangarScope()});
      const engine=applyOcrResult(extracted);
      const modelLabel=(extracted && extracted._ocrModel) || (engine==='drive'?'Google Drive OCR (Fallback)':'Gemini 3.5 Flash-Lite');
      if(engine==='drive'){
        showOcrBanner('drive', 'OCR via ' + modelLabel + ' — periksa tulisan tangan');
      }else{
        showOcrBanner('gemini', 'OCR via Gemini AI — cek kolom kuning');
      }
    }).then(()=>checkDuplicate()).finally(()=>{e.target.value=''});
  };
  $('#btnOcrCam').onclick=()=>$('#inpOcrCam').click();
  $('#btnOcrGal').onclick=()=>$('#inpOcrGal').click();
  $('#inpOcrCam').onchange=handleOcrFile;
  $('#inpOcrGal').onchange=handleOcrFile;

  if($('#btnAuthDriveOcr')){
    $('#btnAuthDriveOcr').onclick=()=>run(async()=>{
      const res=await api('auth_drive_ocr',{});
      toast((res && res.message) || 'Otorisasi Drive API OCR berhasil & siap digunakan!', 'gemini', 4500);
    });
  }

  const handleFile=async e=>{
    const file=e.target.files && e.target.files[0];
    if(!file)return;
    try{
      photoData=await compressImage(file);
      const estKb=Math.round((photoData.length*3)/4/1024);
      renderPhotoWidget(false);
      toast('Foto siap disimpan (~'+estKb+' KB)');
    }catch(err){
      toast(err.message);
    }finally{
      e.target.value='';
    }
  };
  $('#inpCam').onchange=handleFile;
  $('#inpGal').onchange=handleFile;

  const checkDuplicate=async()=>{
    if(p)return false;
    const el=$('#f_bc');
    if(!el)return false;
    const code=normalizeBarcode(el.value);
    if(!code)return false;
    el.value=code;
    const found=await run(()=>findPart(code));
    // abaikan bila form sudah ditutup atau barcode sudah diganti selama pengecekan
    if(!found || !el.isConnected || el.value!==code)return false;
    await openExisting(code,found);
    return true;
  };
  if(!p){
    $('#sc').onclick=()=>scan(c=>{$('#f_bc').value=c;checkDuplicate()});
    $('#f_bc').addEventListener('change',()=>checkDuplicate());
  }

  $('#sv').onclick=()=>run(async()=>{
    const bc=edit?$('#f_bc').value.trim():normalizeBarcode($('#f_bc').value);
    if(!bc)throw new Error('Barcode wajib diisi');
    $('#f_bc').value=bc;
    if(!photoData){
      renderPhotoWidget(true);
      $('#photoWidget').scrollIntoView({behavior:'smooth',block:'center'});
      throw new Error('Foto part wajib diambil terlebih dahulu');
    }
    const optSections=['Pekerjaan (9)','Pengesahan','Sisi Belakang (15), jika perlu'];
    for(const [secTitle,fs] of S){
      if(optSections.includes(secTitle))continue;
      for(const [k,lbl] of fs){
        if(k==='sn')continue;
        const el=$('#f_'+k);
        if(!el || !String(el.value||'').trim()){
          if(el){
            el.scrollIntoView({behavior:'smooth',block:'center'});
            el.focus();
          }
          throw new Error(lbl+' wajib diisi');
        }
      }
    }
    const q={bc,photo:photoData};
    S.forEach(([,fs])=>fs.forEach(([k])=>q[k]=$('#f_'+k).value));
    if(!edit){
      const found=await findPart(bc);
      if(found){setTimeout(()=>openExisting(bc,found),0);return}
    }
    isSaving=true;
    try{
      await api('save',{p:q,isNew:!edit});
    }catch(e){
      isSaving=false;
      if(edit || !/sudah terdaftar/i.test(e.message))throw e;
      const found=await findPart(bc);
      if(!found)throw e;
      setTimeout(()=>openExisting(bc,found),0);return;
    }
    try{await load()}finally{isSaving=false}
    toast('Data & foto berhasil disimpan');
    go('list');
  });
}

function downloadBase64File(base64,fileName,mimeType){
  if(!base64 || !fileName)throw new Error('Data file unduhan kosong dari server');
  const bin=atob(base64);
  const len=bin.length;
  const bytes=new Uint8Array(len);
  for(let i=0;i<len;i++)bytes[i]=bin.charCodeAt(i);
  const blob=new Blob([bytes],{type:mimeType||'application/octet-stream'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download=fileName;
  a.rel='noopener';
  document.body.appendChild(a);
  a.click();
  setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},1500);
}

function openExportModal(){
  const isCoView=view==='co';
  const isCiView=view==='ci';
  const isCheckView=isCoView || isCiView;
  const curHangar=getEffectiveHangarScope();
  const hangarLabel=curHangar!=='ALL'?getHangarScopeLabel(curHangar).toUpperCase():'';
  const hangarScopedParts=filterByHangarScope(parts,curHangar);

  const qEl=isCoView?$('#qCo'):(isCiView?$('#qCi'):$('#q'));
  const fsEl=isCoView?$('#fsCo'):(isCiView?null:$('#fs'));
  const fchkEl=(view==='list')?$('#fchk'):null;
  const searchVal=((view==='list' || isCheckView) && qEl)?qEl.value.trim():'';
  const statusVal=((view==='list' || isCoView) && fsEl)?fsEl.value:'';
  const chkVal=fchkEl?fchkEl.value:'';
  const isOk=st=>/^serviceable$/i.test(String(st||'').trim());
  const baseParts=isCoView
    ? hangarScopedParts.filter(p=>p.chk!=='CHECK-OUT' && p.chk!=='INSTALLED')
    : (isCiView ? hangarScopedParts.filter(p=>p.chk==='CHECK-OUT' && !isSendToCardex(p)) : hangarScopedParts);

  const hasFilter=Boolean(isCheckView || curHangar!=='ALL' || searchVal || statusVal || chkVal);
  const filterLabel=isCoView
    ? [hangarLabel, 'READY CHECK-OUT', searchVal, statusVal].filter(Boolean).join(' - ').toUpperCase()
    : (isCiView
        ? [hangarLabel, 'STATUS CHECK-OUT', searchVal].filter(Boolean).join(' - ').toUpperCase()
        : [hangarLabel, searchVal, statusVal ? (isOk(statusVal)?'SERVICEABLE':'UN-SERVICEABLE') : '', chkVal]
            .filter(Boolean).join(' - ').toUpperCase());

  let selectedItems=[];
  if(hasFilter){
    const qLow=searchVal.toLowerCase();
    selectedItems=baseParts.filter(p=>{
      const matchSt=isCoView
        ? (!statusVal || (statusVal==='AVAIL' ? !p.chk : p.chk==='CHECK-IN'))
        : (isCiView ? true : (!statusVal || isOk(p.status)===isOk(statusVal)));
      const matchChk=(view==='list' && chkVal)
        ? (chkVal==='AVAIL'
            ? !p.chk
            : (chkVal.startsWith('CO:')
                ? (p.chk==='CHECK-OUT' && String(p.coCat||'').trim().toUpperCase()===chkVal.slice(3))
                : p.chk===chkVal))
        : true;
      return matchSt && matchChk && (!qLow || [p.bc,p.pn,p.sn,p.desc,p.loc,p.ac,p.disc,p.coCat].join(' ').toLowerCase().includes(qLow));
    });
  }

  const allLocs=Array.from(new Set([
    ...locations.filter(l=>{
      const u=String(l||'').trim().toUpperCase();
      return curHangar==='H1'?u.startsWith('H1-'):(curHangar==='H3'?u.startsWith('H3-'):true);
    }),
    ...hangarScopedParts.map(p=>String(p.loc||'').trim()).filter(Boolean)
  ]));

  modal(`
    <h3>Export Laporan Holding TB</h3>
    <p style="font-size:13px;color:var(--muted);margin-top:-4px">
      Pilih cakupan data dan format file yang ingin diunduh (Layout Landscape A4).
    </p>
    <label>Cakupan Data / Current Location
      <select id="expLoc">
        ${hasFilter?`<option value="SELECTED" selected>${esc(filterLabel)} (${selectedItems.length} part)</option>`:''}
        <option value="ALL" ${!hasFilter?'selected':''}>${curHangar!=='ALL'?esc(getHangarScopeLabel(curHangar)):'Semua Lokasi'} (${hangarScopedParts.length} part)</option>
        ${allLocs.map(l=>`<option value="${esc(l)}">${esc(l)}</option>`).join('')}
      </select>
    </label>
    <label>Pilih Format Dokumen
      <div class="fmt-grid">
        <button type="button" class="ex" id="btnExpXlsx">${ICO.fileSheet}<span>Excel (.xlsx)</span></button>
        <button type="button" class="p" id="btnExpPdf">${ICO.filePdf}<span>PDF (.pdf)</span></button>
      </div>
    </label>
  `);
  const triggerExport=fmt=>run(async()=>{
    const loc=$('#expLoc').value;
    if(loc==='SELECTED' && selectedItems.length===0){
      throw new Error('Tidak ada data hasil filter/pencarian untuk diexport');
    }
    const payload=loc==='SELECTED'
      ? {loc,fmt,bcs:selectedItems.map(p=>p.bc),label:filterLabel}
      : (loc==='ALL' && curHangar!=='ALL'
          ? {loc:'SELECTED',fmt,bcs:hangarScopedParts.map(p=>p.bc),label:hangarLabel}
          : {loc,fmt});
    const res=await api('export',payload);
    downloadBase64File(res.base64,res.fileName,res.mimeType);
    closeM();
    toast('File '+res.fileName+' berhasil diunduh');
  });
  $('#btnExpXlsx').onclick=()=>triggerExport('xlsx');
  $('#btnExpPdf').onclick=()=>triggerExport('pdf');
}

function triggerBatchLocationUpdate(selectedSet, onDone){
  const bcs=Array.from(selectedSet);
  if(!bcs.length){
    toast('Pilih minimal 1 part terlebih dahulu');
    return;
  }
  const items=bcs.map(bc=>parts.find(p=>p.bc===bc)||{bc,pn:'-',sn:'-',desc:'-',loc:'-'});

  modal(`
    <h3 style="margin-bottom:6px">Update Lokasi Massal (${items.length} Item)</h3>
    <p style="font-size:12.5px;color:#334155;margin:0 0 10px">
      Lokasi &amp; catatan akan diperbarui pada <b>${items.length} item</b> berikut. <b>Status masing-masing item (SVC/UNSVC) tidak berubah.</b>
    </p>
    <div class="batch-preview-wrap">
      <table class="batch-preview-tbl">
        <thead>
          <tr>
            <th style="width:34px;text-align:center">No</th>
            <th>Barcode</th>
            <th>Part Number</th>
            <th>Serial Number</th>
            <th>Lokasi Lama</th>
          </tr>
        </thead>
        <tbody>
          ${items.map((p,idx)=>`
            <tr>
              <td style="text-align:center">${idx+1}</td>
              <td><b>${esc(p.bc)}</b></td>
              <td>${esc(p.pn)||'-'}</td>
              <td>${esc(p.sn)||'-'}</td>
              <td>${esc(p.loc)||'-'}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <label>Current Location Baru <span style="color:var(--red)">*</span>
      <div class="row" style="margin-bottom:0">
        <select id="batchLocSel">${buildLocationOptions('')}</select>
        <button type="button" class="s" id="batchLocAdd" title="Tambah Lokasi Baru" aria-label="Tambah Lokasi Baru" style="padding:0 13px">${ICO.plusSm}</button>
      </div>
    </label>
    <label>Catatan Pergerakan <span style="color:var(--red)">*</span>
      <input id="batchLocNote" type="text" placeholder="Contoh: RELOKASI PENYIMPANAN KE RACK B2">
    </label>
    <div class="row" style="margin-top:14px;margin-bottom:0">
      <button type="button" class="s" id="batchLocCancel" style="flex:1">Batal</button>
      <button type="button" class="p" id="batchLocConfirm" style="flex:1;padding:10px 14px;font-weight:700">
        ${ICO.check}<span>Simpan Update (${items.length})</span>
      </button>
    </div>
  `);

  $('#batchLocAdd').onclick=()=>promptAddLocation($('#batchLocSel'));
  $('#batchLocCancel').onclick=closeM;
  const submitBatchLoc=()=>{
    const loc=$('#batchLocSel').value.trim();
    const note=$('#batchLocNote').value.trim();
    if(!loc){
      $('#batchLocSel').focus();
      toast('Current Location baru wajib dipilih');
      return;
    }
    if(!note){
      $('#batchLocNote').focus();
      toast('Catatan pergerakan wajib diisi');
      return;
    }
    run(async()=>{
      const res=await api('track_batch',{bcs,loc,note});
      await load();
      closeM();
      toast((res.count||items.length)+' part berhasil dipindahkan ke '+loc);
      if(typeof onDone==='function')onDone();
    });
  };
  $('#batchLocConfirm').onclick=submitBatchLoc;
  $('#batchLocNote').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitBatchLoc()}};
  requestAnimationFrame(()=>$('#batchLocSel').focus());
}

function listView(){
  const isPic=canWrite();
  const selected=new Set();
  app.innerHTML=`
    ${renderHangarBarHtml(parts)}
    <div class=card>
      <div class=row>
        <input id=q placeholder="CARI BARCODE / PN / SN / LOKASI" type=search value="${esc(listQuery)}">
        <button class=s id=sc type=button>${ICO.scan}<span>Scan</span></button>
      </div>
      <div class=row style="flex-wrap:wrap">
        <select id=fs>
          <option value="" ${listStatus===''?'selected':''}>Semua Status</option>
          <option value="Serviceable" ${listStatus==='Serviceable'?'selected':''}>Serviceable</option>
          <option value="Unserviceable" ${listStatus==='Unserviceable'?'selected':''}>Un-Serviceable</option>
          <option value="Scrap" ${listStatus==='Scrap'?'selected':''}>Scrap</option>
        </select>
        <select id=fchk>
          <option value="" ${listChk===''?'selected':''}>Semua Check Status</option>
          <option value="AVAIL" ${listChk==='AVAIL'?'selected':''}>Avail (Belum Check-In/Out)</option>
          <option value="CHECK-IN" ${listChk==='CHECK-IN'?'selected':''}>Check-In</option>
          <option value="CHECK-OUT" ${listChk==='CHECK-OUT'?'selected':''}>Semua Check-Out</option>
          ${Array.from(new Set([
            ...coReasons.map(x=>String(x||'').trim().toUpperCase()),
            ...parts.map(p=>String(p.coCat||'').trim().toUpperCase())
          ].filter(Boolean))).sort().map(cat=>
            `<option value="CO:${esc(cat)}" ${listChk==='CO:'+cat?'selected':''}>Check-Out: ${esc(cat)}</option>`
          ).join('')}
          <option value="INSTALLED" ${listChk==='INSTALLED'?'selected':''}>Installed</option>
        </select>
      </div>
      <div class=row>
        <button class=d id=rstList type=button style="flex:1">${ICO.close}<span>Reset Filter</span></button>
        <button class=s id=rf type=button style="flex:1">${ICO.refresh}<span>Muat ulang</span></button>
      </div>
      <div class="list-meta" style="gap:6px">
        <small id=cnt style="white-space:nowrap"></small>
        <div style="display:flex;align-items:center;gap:6px;margin-left:auto">
          <div class="view-toggle" role="group" aria-label="Mode Tampilan">
            <button type="button" id="modeCards" class="${listMode==='cards'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.grid}<span>Cards</span></button>
            <button type="button" id="modeTable" class="${listMode==='table'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.table}<span>Tabel</span></button>
          </div>
          <button type="button" class="ex" id="btnExport" title="Export Excel / PDF" style="padding:5px 9px;font-size:11.5px;gap:4px;white-space:nowrap">
            ${ICO.download}<span>Export</span>
          </button>
        </div>
      </div>
      ${isPic?`
        <div class="batch-bar" id="listBatchBar" hidden>
          <label style="display:inline-flex;align-items:center;gap:10px;margin:0;width:auto;cursor:pointer;font-size:13px;padding:4px 6px">
            <input type="checkbox" id="listSelAll" class="sel-chk">
            <span id="listSelAllLbl">Select All (0)</span>
          </label>
          <button type="button" class="p" id="btnBatchListLoc" disabled style="width:auto;padding:8px 14px;font-size:12.5px">
            ${ICO.edit}<span id="btnBatchListLocTxt">Update Lokasi (0)</span>
          </button>
        </div>
      `:''}
    </div>
    <div id=ls></div>`;

  bindHangarBarEvents(()=>{
    selected.clear();
    listView();
  });

  curPage=1;
  const getFiltered=()=>{
    listQuery=$('#q').value;
    listStatus=$('#fs').value;
    listChk=$('#fchk').value;
    const q=listQuery.toLowerCase(),f=listStatus,fc=listChk;
    return filterByHangarScope(parts).filter(p=>{
      const matchSt=!f || (f==='Serviceable'?isServSt(p.status):(f==='Scrap'?isScrapSt(p.status):isUnservSt(p.status)));
      const matchChk=!fc
        ? true
        : (fc==='AVAIL'
            ? !p.chk
            : (fc.startsWith('CO:')
                ? (p.chk==='CHECK-OUT' && String(p.coCat||'').trim().toUpperCase()===fc.slice(3))
                : p.chk===fc));
      return matchSt &&
        matchChk &&
        (!q||[p.bc,p.pn,p.sn,p.desc,p.loc,p.ac,p.disc,p.scref,p.coCat].join(' ').toLowerCase().includes(q));
    });
  };

  const syncBatchUi=(filtered)=>{
    if(!isPic)return;
    const bar=$('#listBatchBar');
    if(!bar)return;
    bar.hidden=filtered.length===0;
    const filteredBcs=filtered.map(p=>p.bc);
    const selectedInFilter=filteredBcs.filter(bc=>selected.has(bc)).length;
    const allChecked=filteredBcs.length>0 && selectedInFilter===filteredBcs.length;

    const selAll=$('#listSelAll');
    selAll.checked=allChecked;
    selAll.indeterminate=selectedInFilter>0 && !allChecked;
    $('#listSelAllLbl').textContent=`Select All (${filtered.length} hasil filter)`;

    const btn=$('#btnBatchListLoc');
    btn.disabled=selected.size===0;
    $('#btnBatchListLocTxt').textContent=`Update Lokasi (${selected.size})`;
  };

  const draw=()=>{
    const r=getFiltered();
    const total=r.length;
    const totalPages=Math.max(1,Math.ceil(total/pageSize));
    if(curPage>totalPages)curPage=totalPages;
    const startIdx=(curPage-1)*pageSize;
    const paged=r.slice(startIdx,startIdx+pageSize);

    $('#cnt').textContent=total
      ? `${startIdx+1}-${Math.min(startIdx+pageSize,total)} dari ${total} part`
      : '0 part';

    syncBatchUi(r);

    if(!total){
      $('#ls').classList.remove('cards-grid');
      $('#ls').innerHTML=`<div class="card ctr">Belum ada data.${isPic?' Buka menu Input Data untuk menambah part.':''}</div>`;
      return;
    }

    const pgHtml=`
      <div class="pg-bar">
        <div class="pg-size">
          <span>Tampilkan</span>
          <select id="pgSel">
            ${[20,50,100].map(n=>`<option value="${n}" ${pageSize===n?'selected':''}>${n}</option>`).join('')}
          </select>
        </div>
        <div class="pg-ctrl">
          <button type="button" class="s" id="pgPrev" ${curPage<=1?'disabled':''}>&lsaquo; Prev</button>
          <span class="pg-info">Hal ${curPage} / ${totalPages}</span>
          <button type="button" class="s" id="pgNext" ${curPage>=totalPages?'disabled':''}>Next &rsaquo;</button>
        </div>
      </div>`;

    $('#ls').classList.toggle('cards-grid', listMode==='cards');
    if(listMode==='table'){
      $('#ls').innerHTML=`
        <div class="tbl-wrap">
          <table class="part-tbl">
            <thead>
              <tr>
                ${isPic?'<th style="width:46px;text-align:center">Pilih</th>':''}
                <th>Barcode</th>
                <th>A/C Reg</th>
                <th>Description</th>
                <th>Part Number</th>
                <th>Serial Number</th>
                <th>Lokasi</th>
                <th>Status</th>
                <th>Discrepancies</th>
              </tr>
            </thead>
            <tbody>
              ${paged.map(p=>{
                const isSel=selected.has(p.bc);
                return `
                  <tr class="row-item ${getStatusRowCls(p.status)} ${isSel?'selected-row':''}" data-bc="${esc(p.bc)}">
                    ${isPic?`<td class="chk-cell"><input type="checkbox" class="sel-chk item-chk" data-bc="${esc(p.bc)}" ${isSel?'checked':''}></td>`:''}
                    <td><b>${esc(p.bc)}</b></td>
                    <td>${esc(p.ac)||'-'}</td>
                    <td>${esc(p.desc)||'-'}</td>
                    <td>${esc(p.pn)||'-'}</td>
                    <td>${esc(p.sn)||'-'}</td>
                    <td>${esc(p.loc)||'-'}</td>
                    <td>
                      <div style="display:inline-flex;align-items:flex-start;gap:4px;flex-wrap:wrap">
                        <span class="badge ${getStatusBadgeCls(p.status)}">${getStatusLabel(p.status)}</span>
                        ${p.chk?`<div style="display:inline-flex;flex-direction:column;align-items:flex-start;line-height:1.2">
                          <span class="badge ${p.chk==='CHECK-OUT'?'chk-out':(p.chk==='INSTALLED'?'chk-inst':'chk-in')}">${esc(p.chk)}</span>
                          ${p.chk==='CHECK-OUT'&&p.coCat?`<span style="font-size:10px;font-weight:700;color:#9a3412;margin-top:2px;padding-left:2px;letter-spacing:.2px">${esc(p.coCat)}</span>`:''}
                        </div>`:''}
                      </div>
                    </td>
                    <td>${esc(p.disc)||'-'}</td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>${pgHtml}`;
    }else{
      $('#ls').innerHTML=paged.map(p=>{
        const isSel=selected.has(p.bc);
        return `
          <div class="item ${getStatusCardCls(p.status)} ${isSel?'selected-card':''}" data-bc="${esc(p.bc)}">
            <div class=row>
              <div style="display:flex;align-items:center;gap:4px;min-width:0">
                ${isPic?`<label class="chk-zone" aria-label="Pilih ${esc(p.bc)}"><input type="checkbox" class="sel-chk item-chk" data-bc="${esc(p.bc)}" ${isSel?'checked':''}></label>`:''}
                <b>${esc(p.bc)}</b>
              </div>
              <div style="display:flex;align-items:flex-start;gap:5px;flex-wrap:wrap;justify-content:flex-end">
                ${p.chk?`<div style="display:inline-flex;flex-direction:column;align-items:flex-end;line-height:1.2">
                  <span class="badge ${p.chk==='CHECK-OUT'?'chk-out':(p.chk==='INSTALLED'?'chk-inst':'chk-in')}">${esc(p.chk)}</span>
                  ${p.chk==='CHECK-OUT'&&p.coCat?`<span style="font-size:10px;font-weight:700;color:#9a3412;margin-top:2px;padding-right:2px">${esc(p.coCat)}</span>`:''}
                </div>`:''}
                <span class="badge ${getStatusBadgeCls(p.status)}">${getStatusLabel(p.status)}</span>
              </div>
            </div>
            <div>${esc(p.desc)||'-'}</div>
            <small>
              <span>PN ${esc(p.pn)||'-'} | SN ${esc(p.sn)||'-'} | Lokasi: ${esc(p.loc)||'-'}</span>
              ${p.photo?`<span class="has-photo">${ICO.imageSm}<span>Foto</span></span>`:''}
            </small>
          </div>`;
      }).join('')+pgHtml;
    }

    $('#pgSel').onchange=e=>{
      pageSize=+e.target.value;
      localStorage.setItem('pageSize',String(pageSize));
      curPage=1;
      draw();
    };
    $('#pgPrev').onclick=()=>{if(curPage>1){curPage--;draw();window.scrollTo({top:0,behavior:'smooth'})}};
    $('#pgNext').onclick=()=>{if(curPage<totalPages){curPage++;draw();window.scrollTo({top:0,behavior:'smooth'})}};
  };

  draw();
  let searchTimer=null;
  $('#q').oninput=()=>{
    clearTimeout(searchTimer);
    searchTimer=setTimeout(()=>{curPage=1;draw()},120);
  };
  $('#fs').onchange=()=>{curPage=1;draw()};
  $('#fchk').onchange=()=>{curPage=1;draw()};
  $('#modeCards').onclick=()=>{
    listMode='cards';localStorage.setItem('listMode','cards');
    $('#modeCards').classList.add('active');$('#modeTable').classList.remove('active');
    draw();
  };
  $('#modeTable').onclick=()=>{
    listMode='table';localStorage.setItem('listMode','table');
    $('#modeTable').classList.add('active');$('#modeCards').classList.remove('active');
    draw();
  };
  $('#rstList').onclick=()=>{
    listQuery='';
    listStatus='';
    listChk='';
    $('#q').value='';
    $('#fs').value='';
    $('#fchk').value='';
    selected.clear();
    curPage=1;
    draw();
  };
  $('#rf').onclick=()=>run(async()=>{await load();selected.clear();listView()});
  $('#btnExport').onclick=openExportModal;

  const toggleListItem=(bc, forceState)=>{
    const nextState=typeof forceState==='boolean'?forceState:!selected.has(bc);
    if(nextState)selected.add(bc);
    else selected.delete(bc);
    const chk=$('#ls').querySelector(`.item-chk[data-bc="${CSS.escape(bc)}"]`);
    if(chk){
      chk.checked=nextState;
      const card=chk.closest('.item');
      if(card)card.classList.toggle('selected-card', nextState);
      const tr=chk.closest('tr');
      if(tr)tr.classList.toggle('selected-row', nextState);
    }
    syncBatchUi(getFiltered());
  };

  if(isPic){
    $('#listSelAll').onclick=e=>{
      const r=getFiltered();
      if(e.target.checked)r.forEach(p=>selected.add(p.bc));
      else r.forEach(p=>selected.delete(p.bc));
      draw();
    };
    $('#btnBatchListLoc').onclick=()=>{
      triggerBatchLocationUpdate(selected, ()=>{
        selected.clear();
        listView();
      });
    };
  }

  $('#ls').onclick=e=>{
    const zone=e.target.closest('.chk-zone, .chk-cell');
    if(zone){
      const chk=zone.querySelector('.item-chk');
      if(chk){
        if(e.target!==chk)e.preventDefault();
        const nextState=e.target===chk?chk.checked:!chk.checked;
        toggleListItem(chk.dataset.bc, nextState);
      }
      return;
    }
    const target=e.target.closest('.item, .row-item');
    if(target)detail(target.dataset.bc);
  };
  $('#sc').onclick=()=>scan(async c=>{
    const code=c.toUpperCase();
    if(parts.some(p=>p.bc===code))detail(code);
    else if(isPic && await askConfirm({
      title:'Barcode Belum Terdaftar',
      msg:'Barcode '+code+' belum ditemukan di database. Lanjutkan ke form Input Data sekarang?',
      okText:'Input Sekarang',
      cancelText:'Cari Saja'
    })){go('in');$('#f_bc').value=code}
    else{
      if(!isPic)toast('Barcode '+code+' belum terdaftar di database.');
      $('#q').value=code;curPage=1;draw();
    }
  });
}

function formatTrackStatus(st){
  if(st==='Serviceable')return 'Serviceable';
  if(st==='Unserviceable')return 'Un-Serviceable';
  if(isScrapSt(st))return 'Scrap/Condemned';
  return st || '-';
}

function buildCheckOutCategoryOptions(selectedVal=''){
  const sel=String(selectedVal||'').trim().toUpperCase();
  const list=Array.from(new Set(coReasons.map(x=>String(x||'').trim().toUpperCase()).filter(Boolean)));
  if(sel && !list.includes(sel))list.unshift(sel);
  return '<option value="">-- Pilih Kategori Check-Out --</option>'
    +list.map(x=>`<option value="${esc(x)}" ${x===sel?'selected':''}>${esc(x)}</option>`).join('');
}

function ensureCoReasonsLoaded(selectEl){
  api('co_reasons').then(list=>{
    if(Array.isArray(list)){
      coReasons=list;
      saveLocalCache();
      if(selectEl){
        const cur=selectEl.value;
        selectEl.innerHTML=buildCheckOutCategoryOptions(cur);
        if(cur)selectEl.value=cur;
      }
    }
  }).catch(()=>{});
}

function triggerCheckInOutAction(bc, currentChk, afterSuccess, forcedAction){
  const isCheckedOut = currentChk==='CHECK-OUT';
  const nextAction = forcedAction || (isCheckedOut ? 'CHECK-IN' : 'CHECK-OUT');
  const isInstall = nextAction==='INSTALLED';
  const isCheckOut = nextAction==='CHECK-OUT';
  const actionLabel = isInstall ? 'Declare as Installed' : (nextAction==='CHECK-IN' ? 'Check-In' : 'Check-Out');

  if(!isCheckOut){
    askPrompt({
      title: actionLabel + ' (' + bc + ')',
      msg: isInstall
        ? 'Konfirmasi bahwa part ini telah terpasang (INSTALLED) pada pesawat. Item akan hilang dari daftar Check-Out & Check-In.'
        : 'Konfirmasi pengembalian (Check-In) part ini ke penyimpanan.',
      label: 'Reason ' + actionLabel,
      placeholder: isInstall
        ? 'Contoh: INSTALLED ON PK-GIE / WO 80012345'
        : 'Contoh: SELESAI PENGERJAAN / DIKEMBALIKAN KE RACK',
      okText: 'Simpan ' + actionLabel
    }).then(reason=>{
      if(!reason)return;
      run(async()=>{
        await api('checkinout',{bc,action:nextAction,reason});
        await load();
        toast('Status ' + (isInstall?'INSTALLED':actionLabel) + ' berhasil disimpan');
        if(typeof afterSuccess==='function')afterSuccess();
      });
    });
    return;
  }

  const oldSub=$('#subMd');
  if(oldSub)oldSub.remove();
  const overlay=document.createElement('div');
  overlay.id='subMd';
  overlay.innerHTML=`
    <div class="sub-box" role="dialog" aria-modal="true">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <h3 style="margin:0;font-size:15.5px">Check-Out (${esc(bc)})</h3>
        <button type="button" class="s" id="coSingleClose" aria-label="Tutup" style="width:30px;height:30px;padding:0;border-radius:50%">${ICO.close}</button>
      </div>
      <p style="font-size:12.5px;color:#475569;margin:0 0 12px;line-height:1.5">
        Pilih kategori tujuan Check-Out terlebih dahulu sebelum mengisi Reason Check-Out.
      </p>
      <label>Kategori Check-Out <span style="color:var(--red)">*</span>
        <select id="coSingleCat">${buildCheckOutCategoryOptions('')}</select>
      </label>
      <label>Reason Check-Out <span style="color:var(--red)">*</span>
        <textarea id="coSingleReason" rows="3" placeholder="Contoh: DIPINJAM UNTUK PENGERJAAN DI HANGAR 1"></textarea>
      </label>
      <div class="row" style="margin:14px 0 0">
        <button type="button" class="s" id="coSingleCancel" style="flex:1">Batal</button>
        <button type="button" class="p" id="coSingleSave" style="flex:1;padding:10px 14px">Simpan Check-Out</button>
      </div>
    </div>`;
  const closeSub=()=>overlay.remove();
  overlay.onclick=e=>{if(e.target===overlay)closeSub()};
  document.body.append(overlay);
  ensureCoReasonsLoaded($('#coSingleCat'));
  $('#coSingleClose').onclick=closeSub;
  $('#coSingleCancel').onclick=closeSub;
  $('#coSingleSave').onclick=()=>{
    const category=$('#coSingleCat').value.trim();
    const reason=$('#coSingleReason').value.trim();
    if(!category){
      $('#coSingleCat').focus();
      toast('Kategori Check-Out wajib dipilih terlebih dahulu');
      return;
    }
    if(!reason){
      $('#coSingleReason').focus();
      toast('Reason Check-Out wajib diisi');
      return;
    }
    run(async()=>{
      await api('checkinout',{bc,action:'CHECK-OUT',category,reason});
      await load();
      closeSub();
      toast('Status Check-Out berhasil disimpan');
      if(typeof afterSuccess==='function')afterSuccess();
    });
  };
  requestAnimationFrame(()=>$('#coSingleCat').focus());
}

function triggerScrapCondemnedAction(bc, afterSuccess){
  const oldSub=$('#subMd');
  if(oldSub)oldSub.remove();

  let scPhotoData='';
  const overlay=document.createElement('div');
  overlay.id='subMd';
  overlay.innerHTML=`
    <div class="sub-box" role="dialog" aria-modal="true" style="max-width:440px;max-height:90vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <h3 style="margin:0;font-size:15.5px;color:var(--red-text)">Scrap/Condemned (${esc(bc)})</h3>
        <button type="button" class="s" id="scActClose" aria-label="Tutup" style="width:30px;height:30px;padding:0;border-radius:50%">${ICO.close}</button>
      </div>
      <p style="font-size:12px;color:#7f1d1d;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:8px 10px;margin:0 0 12px;line-height:1.45">
        Status <b>Scrap/Condemned</b> bersifat permanen atas persetujuan Customer. Lengkapi seluruh bukti dan catatan di bawah ini.
      </p>
      <div style="margin-bottom:12px">
        <div style="font-size:12.5px;font-weight:600;color:#334155;margin-bottom:6px">
          Foto Tag (Take / Upload) <span style="color:var(--red)">*</span>
        </div>
        <input type="file" id="inpScActCam" accept="image/*" capture="environment" hidden>
        <input type="file" id="inpScActGal" accept="image/*" hidden>
        <div class="photo-box" id="scActPhotoBox" style="padding:10px"></div>
      </div>
      <label>Authorized by (Nama Customer) <span style="color:var(--red)">*</span>
        <input id="scActBy" type="text" placeholder="Contoh: MR. JOHN DOE (KLM REP)">
      </label>
      <label>Tanggal Approval Scrap <span style="color:var(--red)">*</span>
        <input id="scActDate" type="date">
      </label>
      <label>Catatan / Reason <span style="color:var(--red)">*</span>
        <textarea id="scActReason" rows="3" placeholder="Wajib diisi: alasan scrap/condemned sesuai instruksi customer"></textarea>
      </label>
      <div class="row" style="margin:14px 0 0">
        <button type="button" class="s" id="scActCancel" style="flex:1">Batal</button>
        <button type="button" class="d" id="scActSave" style="flex:1;padding:10px 14px;font-weight:700">
          ${ICO.trash}<span>Simpan Scrap/Condemned</span>
        </button>
      </div>
    </div>`;

  const closeSub=()=>overlay.remove();
  overlay.onclick=e=>{if(e.target===overlay)closeSub()};
  document.body.append(overlay);

  const renderScActPhoto=(highlightMissing=false)=>{
    const box=$('#scActPhotoBox');
    if(!box)return;
    box.classList.toggle('missing', Boolean(highlightMissing && !scPhotoData));
    if(scPhotoData){
      box.innerHTML=`
        <div class="photo-preview" style="margin-bottom:8px">
          <img src="${esc(scPhotoData)}" alt="Preview Foto Tag Scrap">
        </div>
        <div class="photo-actions">
          <button type="button" class="s" id="btnScActCam" style="padding:7px 10px;font-size:12px">${ICO.camera}<span>Foto Ulang</span></button>
          <button type="button" class="d" id="btnScActDel" style="padding:7px 10px;font-size:12px">${ICO.trash}<span>Hapus Foto</span></button>
        </div>`;
      $('#btnScActCam').onclick=()=>$('#inpScActCam').click();
      $('#btnScActDel').onclick=()=>{scPhotoData='';renderScActPhoto(true)};
    }else{
      box.innerHTML=`
        <div class="photo-actions">
          <button type="button" class="s" id="btnScActCam" style="padding:8px 10px;font-size:12px">${ICO.camera}<span>Ambil Foto</span></button>
          <button type="button" class="s" id="btnScActGal" style="padding:8px 10px;font-size:12px">${ICO.gallery}<span>Upload Galeri</span></button>
        </div>
        <div class="photo-hint" style="margin-top:6px">Wajib mengambil foto tag atau mengunggah evidence persetujuan scrap.</div>`;
      $('#btnScActCam').onclick=()=>$('#inpScActCam').click();
      $('#btnScActGal').onclick=()=>$('#inpScActGal').click();
    }
  };
  renderScActPhoto(false);

  const handleScFile=async e=>{
    const file=e.target.files && e.target.files[0];
    if(!file)return;
    try{
      scPhotoData=await compressImage(file,1400,0.82);
      renderScActPhoto(false);
      toast('Foto tag scrap siap disimpan');
    }catch(err){
      toast(err.message,'error');
    }finally{
      e.target.value='';
    }
  };
  $('#inpScActCam').onchange=handleScFile;
  $('#inpScActGal').onchange=handleScFile;
  $('#scActClose').onclick=closeSub;
  $('#scActCancel').onclick=closeSub;

  $('#scActSave').onclick=()=>{
    const scby=$('#scActBy').value.trim();
    const scdate=$('#scActDate').value.trim();
    const reason=$('#scActReason').value.trim();
    if(!scPhotoData){
      renderScActPhoto(true);
      $('#scActPhotoBox').scrollIntoView({behavior:'smooth',block:'center'});
      toast('Foto Tag wajib diambil atau diupload terlebih dahulu');
      return;
    }
    if(!scby){
      $('#scActBy').focus();
      toast('Authorized by (Nama Customer) wajib diisi');
      return;
    }
    if(!scdate){
      $('#scActDate').focus();
      toast('Tanggal Approval Scrap wajib diisi');
      return;
    }
    if(!reason){
      $('#scActReason').focus();
      toast('Catatan / Reason wajib diisi');
      return;
    }
    run(async()=>{
      await api('scrap_part',{bc,scphoto:scPhotoData,scby,scdate,reason});
      await load();
      closeSub();
      toast('Part '+bc+' berhasil ditetapkan sebagai Scrap/Condemned');
      if(typeof afterSuccess==='function')afterSuccess();
    });
  };
  requestAnimationFrame(()=>$('#scActBy').focus());
}

function renderTimelineHtml(tl){
  return tl.map(t=>`<div><b>${esc(t.loc)||'-'}</b> (${esc(formatTrackStatus(t.st))})<small>${esc(fmtDateEn(t.ts,true))} oleh ${esc(t.by)}${t.note?' | '+esc(t.note):''}</small></div>`).join('')||'<small>Belum ada riwayat</small>';
}
function detail(bc, cioModeOnly=false){
  const cachedPart=parts.find(item=>item.bc===bc);
  if(!cachedPart){
    run(async()=>{
      const {p}=await api('get',{bc});
      parts.unshift(p);
      detail(bc,cioModeOnly);
    });
    return;
  }

  const p=cachedPart;
  const isPic=canWrite();
  const isCheckedOut=p.chk==='CHECK-OUT';
  const isInstalled=p.chk==='INSTALLED';
  const isScrap=isScrapSt(p.status);
  const wasUnserv=isUnservSt(p.status);
  const nextCioLabel=isCheckedOut?'Check-In':'Check-Out';
  const toThumb=url=>(url && url.includes('lh3.googleusercontent.com/d/') && !url.includes('=')) ? url+'=w800' : url;
  const thumbPhoto=toThumb(p.photo);
  const thumbScPhoto=toThumb(p.scphoto);

  modal(`
    <h3>${esc(p.bc)}</h3>
    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
      <span class="badge ${getStatusBadgeCls(p.status)}">${getStatusLabel(p.status)}</span>
      ${p.chk?`<span class="badge ${isCheckedOut?'chk-out':(isInstalled?'chk-inst':'chk-in')}">${esc(p.chk)}</span>`:'<span class="badge del">BELUM CHECK-IN/OUT</span>'}
      ${!isPic?'<span class="badge del">VIEW ONLY</span>':''}
    </div>
    ${p.photo?`<div class="detail-photo" id="zoomPhoto"><img src="${esc(thumbPhoto)}" loading="lazy" alt="Foto Part ${esc(p.bc)}"></div>`:''}

    ${isScrap ? `
      <div style="background:#fef2f2;border:1px solid #fca5a5;border-left:4px solid var(--red);border-radius:10px;padding:11px 12px;margin:12px 0">
        <div style="font-size:11.5px;font-weight:700;color:var(--red-text);text-transform:uppercase;margin-bottom:6px">Status Final: SCRAP / CONDEMNED</div>
        <dl style="margin:0;background:#fff">
          <dt>Authorized By (Customer)</dt><dd>${esc(p.scby)||'-'}</dd>
          <dt>Tanggal Approval Scrap</dt><dd>${esc(fmtDateEn(p.scdate))||'-'}</dd>
          ${p.scref?`<dt>Catatan / Reason</dt><dd>${esc(p.scref)}</dd>`:''}
        </dl>
        ${p.scphoto ? `
          <div style="margin-top:10px">
            <div style="font-size:11.5px;font-weight:700;color:var(--navy);margin-bottom:5px">Evidence Foto Tag Scrap:</div>
            <div class="detail-photo" id="zoomScPhoto" style="margin:0"><img src="${esc(thumbScPhoto)}" loading="lazy" alt="Foto Tag Scrap ${esc(p.bc)}"></div>
          </div>
        ` : ''}
      </div>
    ` : ''}

    ${!isPic ? `
      <div style="background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin:12px 0;font-size:12px;color:var(--muted)">
        Lokasi Saat Ini: <b style="color:var(--navy)">${esc(p.loc)||'-'}</b> &bull; Status Check-In/Out: <b style="color:var(--navy)">${esc(p.chk||'AVAIL')}</b>
      </div>
    ` : (cioModeOnly ? `
      <div style="background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:12px;margin:12px 0">
        <div style="font-size:12px;color:var(--muted);margin-bottom:8px">
          Status Check-In/Out Saat Ini: <b style="color:var(--navy)">${esc(p.chk||'BELUM PERNAH CHECK-IN/OUT')}</b>
        </div>
        ${(isInstalled || isScrap) ? '' : (isCheckedOut ? `
          <div class="row" style="margin-bottom:0">
            <button type="button" class="ex" id="btnCioAction" style="flex:1">
              ${ICO.chkIn}<span>Check-In</span>
            </button>
            <button type="button" class="p" id="btnInstAction" style="flex:1;padding:10px 14px">
              ${ICO.check}<span>Declare as Installed</span>
            </button>
          </div>
        ` : `
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="p" id="btnCioAction" style="width:100%">
              ${ICO.chkOut}<span>${nextCioLabel} Part Ini</span>
            </button>
            <button type="button" class="d" id="btnScrapPartAction" style="width:100%;padding:10px 14px;font-weight:700">
              ${ICO.trash}<span>Scrap/Condemned Part Ini</span>
            </button>
          </div>
        `)}
      </div>
    ` : `
      ${isInstalled ? `
        <div style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:10px;padding:12px;margin:12px 0">
          <div style="font-size:12px;color:#3730a3;margin-bottom:8px">
            Part ini berstatus <b>INSTALLED</b>. Jika terjadi kesalahan input, kembalikan ke <b>CHECK-IN</b> agar muncul kembali di menu Check-Out.
          </div>
          <button type="button" class="ex" id="btnRevertInst" style="width:100%">
            ${ICO.chkIn}<span>Kembalikan ke Check-In</span>
          </button>
        </div>
      ` : ''}
      ${isScrap ? '' : `
        <h4 style="margin-top:12px">Update lokasi / status</h4>
        <label>Lokasi saat ini<div class="row" style="margin-bottom:0"><select id=ul>${buildLocationOptions(p.loc)}</select><button type="button" class="s" id="ul_add" title="Tambah Lokasi Baru" aria-label="Tambah Lokasi Baru" style="padding:0 13px">${ICO.plusSm}</button></div></label>
        <label>Status
          <select id=us>
            <option value="Unserviceable" ${wasUnserv?'selected':''}>Unserviceable</option>
            <option value="Serviceable" ${isServSt(p.status)?'selected':''}>Serviceable</option>
          </select>
        </label>
        <div id="certBox" style="background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:12px" hidden>
          <h4 style="margin-bottom:10px"><span>Pengesahan (Wajib untuk Serviceable)</span><span class="req-badge">Wajib</span></h4>
          <label>Removed/Inspected by (10) <span style="color:var(--red)">*</span><input id="u_rby" type="text" value="${esc(p.rby||'')}"></label>
          <label>Date (11) <span style="color:var(--red)">*</span><input id="u_rdate" type="date" value="${esc(toIsoInputDate(p.rdate))}"></label>
          <label>Declared Serviceable by (12) <span style="color:var(--red)">*</span><input id="u_dby" type="text" value="${esc(p.dby||'')}"></label>
          <label style="margin-bottom:0">Date (13) <span style="color:var(--red)">*</span><input id="u_ddate" type="date" value="${esc(toIsoInputDate(p.ddate))}"></label>
        </div>
        <label id="unLbl">Catatan <input id=un placeholder="Catatan pergerakan (opsional)"></label>
        <button class=p id=ub>Simpan update</button>
      `}
    `)}

    <h4 style="margin-top:14px">Riwayat pergerakan</h4>
    <div class=tl id="tlBox"><small style="color:var(--muted)">Memuat riwayat pergerakan...</small></div>
    <h4>Data part</h4>
    ${S.map(([,fs])=>fs.filter(([k])=>p[k]&&k!=='status'&&k!=='loc')).filter(a=>a.length).map(fs=>`<dl>${fs.map(([k,l])=>`<dt>${l}</dt><dd>${esc((k==='rdate'||k==='ddate')?fmtDateEn(p[k]):p[k])}</dd>`).join('')}</dl>`).join('')}
    <small>Dibuat ${esc(p.cby)} ${esc(fmtDateEn(p.cat,true))}; diubah ${esc(p.uby)} ${esc(fmtDateEn(p.uat,true))}</small>

    ${(!isPic || cioModeOnly) ? '' : `
      <div class=row style="margin-top:12px">
        ${isScrap ? '' : `<button class=s id=ed type=button style="flex:1">${ICO.edit}<span>Edit</span></button>`}
        <button class=d id=dl type=button style="flex:1">${ICO.trash}<span>Hapus</span></button>
      </div>
    `}`);
  api('get_tracks',{bc}).then(res=>{
    const box=$('#tlBox');
    if(box)box.innerHTML=renderTimelineHtml(res.tl||[]);
  }).catch(err=>{
    const box=$('#tlBox');
    if(box)box.innerHTML=`<small style="color:var(--red-text)">Gagal memuat riwayat: ${esc(err.message)}</small>`;
  });

  if($('#zoomPhoto'))$('#zoomPhoto').onclick=()=>window.open(p.photo,'_blank');
  if($('#zoomScPhoto'))$('#zoomScPhoto').onclick=()=>window.open(p.scphoto,'_blank');

  const onCioDone=()=>{
    closeM();
    if(view==='list'){detail(bc,false);listView();}
    else if(view==='co')checkOutView();
    else if(view==='ci')checkInView();
    else if(view==='sum')sumView();
    else detail(bc, cioModeOnly);
  };
  if($('#btnCioAction')){
    $('#btnCioAction').onclick=()=>triggerCheckInOutAction(bc, p.chk, onCioDone);
  }
  if($('#btnScrapPartAction')){
    $('#btnScrapPartAction').onclick=()=>triggerScrapCondemnedAction(bc, onCioDone);
  }
  if($('#btnInstAction')){
    $('#btnInstAction').onclick=()=>triggerCheckInOutAction(bc, p.chk, onCioDone, 'INSTALLED');
  }
  if($('#btnRevertInst')){
    $('#btnRevertInst').onclick=()=>triggerCheckInOutAction(bc, p.chk, onCioDone, 'CHECK-IN');
  }

  if(isPic && !cioModeOnly){
    if(!isScrap){
      $('#ul_add').onclick=()=>promptAddLocation($('#ul'));
      const toggleStatusBoxes=()=>{
        const selVal=$('#us').value;
        const needCert=wasUnserv && selVal==='Serviceable';
        $('#certBox').hidden=!needCert;
      };
      toggleStatusBoxes();
      $('#us').onchange=toggleStatusBoxes;

      $('#ub').onclick=()=>run(async()=>{
        const newLoc=$('#ul').value.trim();
        if(!newLoc)throw new Error('Lokasi saat ini wajib dipilih');
        const newSt=$('#us').value;
        let cert=null;

        if(wasUnserv && newSt==='Serviceable'){
          const certFields=[
            ['rby','Removed/Inspected by (10)'],
            ['rdate','Date (11)'],
            ['dby','Declared Serviceable by (12)'],
            ['ddate','Date (13)']
          ];
          cert={};
          for(const [k,lbl] of certFields){
            const el=$('#u_'+k);
            if(!el || !String(el.value||'').trim()){
              if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.focus()}
              throw new Error(lbl+' wajib diisi saat mengubah status menjadi Serviceable');
            }
            cert[k]=el.value.trim();
          }
        }

        await api('track',{bc,loc:newLoc,st:newSt,note:$('#un').value,cert});
        await load();
        toast('Update tersimpan');
        closeM();
        detail(bc,false);
        if(view==='list')listView();
        else if(view==='sum')sumView();
      });
      $('#ed').onclick=()=>{closeM();go('in',p)};
    }
    $('#dl').onclick=async()=>{
      const reason=await askPrompt({
        title:'Hapus Data Part ('+bc+')',
        msg:'Data part yang dihapus akan tercatat permanen pada Log Penghapusan Admin beserta riwayat pergerakannya.',
        label:'Reason Deletion',
        placeholder:'Contoh: DOUBLE INPUT / PART SCRAPPED / WRONG BARCODE',
        okText:'Ya, Hapus Part',
        danger:true
      });
      if(reason){
        run(async()=>{
          await api('del',{bc,reason});
          await load();
          closeM();
          toast('Part berhasil dihapus');
          go('list');
        });
      }
    };
  }
}

function triggerBatchCheckInOut(action, selectedSet, onDone){
  const bcs=Array.from(selectedSet);
  if(!bcs.length){
    toast('Pilih minimal 1 part terlebih dahulu');
    return;
  }
  const isOut=action==='CHECK-OUT';
  const isInst=action==='INSTALLED';
  const label=isOut?'Check-Out':(isInst?'Declare as Installed':'Check-In');
  const items=bcs.map(bc=>parts.find(p=>p.bc===bc)||{bc,pn:'-',sn:'-',desc:'-'});

  modal(`
    <h3 style="margin-bottom:6px">Konfirmasi ${label} Massal (${items.length} Item)</h3>
    <p style="font-size:13px;color:#334155;margin:0 0 10px">
      ${isInst
        ? `Apakah Anda yakin ingin mengubah status <b>${items.length} item</b> berikut menjadi <b>INSTALLED</b>? Item akan hilang dari daftar Check-Out &amp; Check-In.`
        : `Apakah Anda yakin ingin melakukan <b>${label}</b> pada <b>${items.length} item</b> berikut?`}
    </p>
    <div class="batch-preview-wrap">
      <table class="batch-preview-tbl">
        <thead>
          <tr>
            <th style="width:34px;text-align:center">No</th>
            <th>Barcode</th>
            <th>Part Number (P/N)</th>
            <th>Serial Number (S/N)</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          ${items.map((p,idx)=>`
            <tr>
              <td style="text-align:center">${idx+1}</td>
              <td><b>${esc(p.bc)}</b></td>
              <td>${esc(p.pn)||'-'}</td>
              <td>${esc(p.sn)||'-'}</td>
              <td>${esc(p.desc)||'-'}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    ${isOut ? `
      <label>Kategori Check-Out <span style="color:var(--red)">*</span>
        <select id="batchCoCat">${buildCheckOutCategoryOptions('')}</select>
      </label>
    ` : ''}
    <label>Reason ${label} <span style="color:var(--red)">*</span>
      <input id="batchReasonInp" type="text" placeholder="${isOut
        ? 'Contoh: DIKELUARKAN UNTUK PENGERJAAN DI HANGAR 1'
        : (isInst
            ? 'Contoh: INSTALLED ON PK-GIE / WO 80012345'
            : 'Contoh: SELESAI PENGERJAAN / DIKEMBALIKAN KE H1-RAK 1')}">
    </label>
    <div class="row" style="margin-top:14px;margin-bottom:0">
      <button type="button" class="s" id="batchCancelBtn" style="flex:1">Batal</button>
      <button type="button" class="${(isOut||isInst)?'p':'ex'}" id="batchConfirmBtn" style="flex:1;padding:10px 14px;font-weight:700">
        ${isOut?ICO.chkOut:(isInst?ICO.check:ICO.chkIn)}<span>Ya, ${label} (${items.length})</span>
      </button>
    </div>
  `);

  if(isOut)ensureCoReasonsLoaded($('#batchCoCat'));
  $('#batchCancelBtn').onclick=closeM;
  const submitBatch=()=>{
    const category=isOut && $('#batchCoCat') ? $('#batchCoCat').value.trim() : '';
    if(isOut && !category){
      $('#batchCoCat').focus();
      toast('Kategori Check-Out wajib dipilih terlebih dahulu');
      return;
    }
    const reasonEl=$('#batchReasonInp');
    const reason=reasonEl.value.trim();
    if(!reason){
      reasonEl.focus();
      toast('Reason '+label+' wajib diisi');
      return;
    }
    run(async()=>{
      const res=await api('checkinout_batch',{action,bcs,category,reason});
      await load();
      closeM();
      toast((res.count||items.length) + ' part berhasil diproses ' + (isInst?'INSTALLED':label));
      if(typeof onDone==='function')onDone();
    });
  };
  $('#batchConfirmBtn').onclick=submitBatch;
  $('#batchReasonInp').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitBatch()}};
  requestAnimationFrame(()=>(isOut && $('#batchCoCat') ? $('#batchCoCat') : $('#batchReasonInp')).focus());
}
  
function checkOutView(){
  const isPic=canCheckInOut();
  const selected=new Set();
  const readyAll=parts.filter(p=>p.chk!=='CHECK-OUT' && p.chk!=='INSTALLED' && !isScrapSt(p.status));
  app.innerHTML=`
    ${renderHangarBarHtml(readyAll)}
    <div class=card>
      <div class=row>
        <input id=qCo placeholder="FILTER LOKASI (MIS: H1-RAK 1) / BARCODE / PN / SN" type=search value="${esc(coQuery)}">
        <button class=s id=scCo type=button>${ICO.scan}<span>Scan</span></button>
      </div>
      <div class=row>
        <select id=fsCo>
          <option value="" ${coStatus===''?'selected':''}>Semua Siap Check-Out (Avail &amp; Check-In)</option>
          <option value="AVAIL" ${coStatus==='AVAIL'?'selected':''}>Avail (Belum Pernah Check-In/Out)</option>
          <option value="CHECK-IN" ${coStatus==='CHECK-IN'?'selected':''}>Check-In</option>
        </select>
      </div>
      <div class=row>
        <button class=d id=rstCo type=button style="flex:1">${ICO.close}<span>Reset Filter</span></button>
        <button class=s id=rfCo type=button style="flex:1">${ICO.refresh}<span>Muat ulang</span></button>
      </div>
      <div class="list-meta" style="gap:6px">
        <small id=cntCo style="white-space:nowrap"></small>
        <div style="display:flex;align-items:center;gap:6px;margin-left:auto">
          <div class="view-toggle" role="group" aria-label="Mode Tampilan">
            <button type="button" id="coCards" class="${coMode==='cards'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.grid}<span>Cards</span></button>
            <button type="button" id="coTable" class="${coMode==='table'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.table}<span>Tabel</span></button>
          </div>
          <button type="button" class="ex" id="btnExportCo" title="Export Excel / PDF" style="padding:5px 9px;font-size:11.5px;gap:4px;white-space:nowrap">
            ${ICO.download}<span>Export</span>
          </button>
        </div>
      </div>
      ${isPic?`
        <div class="batch-bar" id="coBatchBar" hidden>
          <label style="display:inline-flex;align-items:center;gap:10px;margin:0;width:auto;cursor:pointer;font-size:13px;padding:4px 6px">
            <input type="checkbox" id="coSelAll" class="sel-chk">
            <span id="coSelAllLbl">Select All (0)</span>
          </label>
          <button type="button" class="p" id="btnBatchCo" disabled style="width:auto;padding:8px 14px;font-size:12.5px">
            ${ICO.chkOut}<span id="btnBatchCoTxt">Check-Out Terpilih (0)</span>
          </button>
        </div>
      `:''}
    </div>
    <div id=coLs></div>`;

  bindHangarBarEvents(()=>{
    selected.clear();
    checkOutView();
  });

  let coPage=1;
  const isOk=st=>/^serviceable$/i.test(String(st||'').trim());
  const getFiltered=()=>{
    coQuery=$('#qCo').value;
    coStatus=$('#fsCo').value;
    const q=coQuery.toLowerCase(),f=coStatus;
    return filterByHangarScope(parts).filter(p=>
      p.chk!=='CHECK-OUT' && p.chk!=='INSTALLED' && !isScrapSt(p.status) &&
      (!f || (f==='AVAIL' ? !p.chk : p.chk==='CHECK-IN')) &&
      (!q || [p.bc,p.pn,p.sn,p.desc,p.loc,p.ac,p.disc].join(' ').toLowerCase().includes(q))
    );
  };

  const syncBatchUi=(filtered)=>{
    if(!isPic)return;
    const bar=$('#coBatchBar');
    if(!bar)return;
    bar.hidden=filtered.length===0;
    const filteredBcs=filtered.map(p=>p.bc);
    const selectedInFilter=filteredBcs.filter(bc=>selected.has(bc)).length;
    const allChecked=filteredBcs.length>0 && selectedInFilter===filteredBcs.length;

    const selAll=$('#coSelAll');
    selAll.checked=allChecked;
    selAll.indeterminate=selectedInFilter>0 && !allChecked;
    $('#coSelAllLbl').textContent=`Select All (${filtered.length} hasil filter)`;

    const btn=$('#btnBatchCo');
    btn.disabled=selected.size===0;
    $('#btnBatchCoTxt').textContent=`Check-Out Terpilih (${selected.size})`;
  };

  const drawCo=()=>{
    const r=getFiltered();
    const total=r.length;
    const totalPages=Math.max(1,Math.ceil(total/pageSize));
    if(coPage>totalPages)coPage=totalPages;
    const startIdx=(coPage-1)*pageSize;
    const paged=r.slice(startIdx,startIdx+pageSize);

    $('#cntCo').textContent=total
      ? `${startIdx+1}-${Math.min(startIdx+pageSize,total)} dari ${total} part`
      : '0 part';

    syncBatchUi(r);

    if(!total){
      $('#coLs').classList.remove('cards-grid');
      $('#coLs').innerHTML='<div class="card ctr">Tidak ada part Avail / Check-In yang sesuai filter.</div>';
      return;
    }
    $('#coLs').classList.toggle('cards-grid', coMode==='cards');

    const pgHtml=`
      <div class="pg-bar">
        <div class="pg-size">
          <span>Tampilkan</span>
          <select id="coPgSel">
            ${[20,50,100].map(n=>`<option value="${n}" ${pageSize===n?'selected':''}>${n}</option>`).join('')}
          </select>
        </div>
        <div class="pg-ctrl">
          <button type="button" class="s" id="coPgPrev" ${coPage<=1?'disabled':''}>&lsaquo; Prev</button>
          <span class="pg-info">Hal ${coPage} / ${totalPages}</span>
          <button type="button" class="s" id="coPgNext" ${coPage>=totalPages?'disabled':''}>Next &rsaquo;</button>
        </div>
      </div>`;

    const chkBadge=p=>p.chk==='CHECK-IN'
      ? '<span class="badge chk-in">CHECK-IN</span>'
      : '<span class="badge chk-avail">AVAIL</span>';

    if(coMode==='table'){
      $('#coLs').innerHTML=`
        <div class="tbl-wrap">
          <table class="part-tbl">
            <thead>
              <tr>
                ${isPic?'<th style="width:46px;text-align:center">Pilih</th>':''}
                <th>Barcode</th>
                <th>A/C Reg</th>
                <th>Description</th>
                <th>Part Number</th>
                <th>Serial Number</th>
                <th>Lokasi</th>
                <th>Status</th>
                <th>Discrepancies</th>
              </tr>
            </thead>
            <tbody>
              ${paged.map(p=>{
                const isSel=selected.has(p.bc);
                return `
                  <tr class="row-item ${isOk(p.status)?'row-ok':'row-un'} ${isSel?'selected-row':''}" data-bc="${esc(p.bc)}">
                    ${isPic?`<td class="chk-cell"><input type="checkbox" class="sel-chk item-chk" data-bc="${esc(p.bc)}" ${isSel?'checked':''}></td>`:''}
                    <td><b>${esc(p.bc)}</b></td>
                    <td>${esc(p.ac)||'-'}</td>
                    <td>${esc(p.desc)||'-'}</td>
                    <td>${esc(p.pn)||'-'}</td>
                    <td>${esc(p.sn)||'-'}</td>
                    <td>${esc(p.loc)||'-'}</td>
                    <td>
                      ${chkBadge(p)}
                      <span class="badge ${isOk(p.status)?'ok':''}" style="margin-left:4px">${isOk(p.status)?'SVC':'UNSVC'}</span>
                    </td>
                    <td>${esc(p.disc)||'-'}</td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>${pgHtml}`;
    }else{
      $('#coLs').innerHTML=paged.map(p=>{
        const isSel=selected.has(p.bc);
        return `
          <div class="item ${isOk(p.status)?'ok':''} ${isSel?'selected-card':''}" data-bc="${esc(p.bc)}">
            <div class=row>
              <div style="display:flex;align-items:center;gap:4px;min-width:0">
                ${isPic?`<label class="chk-zone" aria-label="Pilih ${esc(p.bc)}"><input type="checkbox" class="sel-chk item-chk" data-bc="${esc(p.bc)}" ${isSel?'checked':''}></label>`:''}
                <b>${esc(p.bc)}</b>
              </div>
              <div style="display:flex;align-items:center;gap:5px">
                ${chkBadge(p)}
                <span class="badge ${isOk(p.status)?'ok':''}">${isOk(p.status)?'SVC':'UNSVC'}</span>
              </div>
            </div>
            <div>${esc(p.desc)||'-'}</div>
            <small>
              <span>PN ${esc(p.pn)||'-'} | SN ${esc(p.sn)||'-'} | Lokasi: ${esc(p.loc)||'-'}</span>
              ${p.photo?`<span class="has-photo">${ICO.imageSm}<span>Foto</span></span>`:''}
            </small>
          </div>`;
      }).join('')+pgHtml;
    }

    $('#coPgSel').onchange=e=>{
      pageSize=+e.target.value;
      localStorage.setItem('pageSize',String(pageSize));
      coPage=1;
      drawCo();
    };
    $('#coPgPrev').onclick=()=>{if(coPage>1){coPage--;drawCo();window.scrollTo({top:0,behavior:'smooth'})}};
    $('#coPgNext').onclick=()=>{if(coPage<totalPages){coPage++;drawCo();window.scrollTo({top:0,behavior:'smooth'})}};
  };

  drawCo();
  let searchTimer=null;
  $('#qCo').oninput=()=>{
    clearTimeout(searchTimer);
    searchTimer=setTimeout(()=>{coPage=1;drawCo()},120);
  };
  $('#fsCo').onchange=()=>{coPage=1;drawCo()};
  $('#coCards').onclick=()=>{
    coMode='cards';localStorage.setItem('coMode','cards');
    $('#coCards').classList.add('active');$('#coTable').classList.remove('active');
    drawCo();
  };
  $('#coTable').onclick=()=>{
    coMode='table';localStorage.setItem('coMode','table');
    $('#coTable').classList.add('active');$('#coCards').classList.remove('active');
    drawCo();
  };
  $('#rstCo').onclick=()=>{
    coQuery='';
    coStatus='';
    $('#qCo').value='';
    $('#fsCo').value='';
    selected.clear();
    coPage=1;
    drawCo();
  };
  $('#rfCo').onclick=()=>run(async()=>{await load();selected.clear();checkOutView()});
  $('#btnExportCo').onclick=openExportModal;

  const toggleCoItem=(bc, forceState)=>{
    const nextState=typeof forceState==='boolean'?forceState:!selected.has(bc);
    if(nextState)selected.add(bc);
    else selected.delete(bc);
    const chk=$('#coLs').querySelector(`.item-chk[data-bc="${CSS.escape(bc)}"]`);
    if(chk){
      chk.checked=nextState;
      const card=chk.closest('.item');
      if(card)card.classList.toggle('selected-card', nextState);
      const tr=chk.closest('tr');
      if(tr)tr.classList.toggle('selected-row', nextState);
    }
    syncBatchUi(getFiltered());
  };

  if(isPic){
    const handleCoSelAll=e=>{
      const r=getFiltered();
      if(e.target.checked)r.forEach(p=>selected.add(p.bc));
      else r.forEach(p=>selected.delete(p.bc));
      drawCo();
    };
    $('#coSelAll').onclick=handleCoSelAll;
    $('#btnBatchCo').onclick=()=>{
      triggerBatchCheckInOut('CHECK-OUT', selected, ()=>{
        selected.clear();
        checkOutView();
      });
    };
  }

  $('#coLs').onclick=e=>{
    const zone=e.target.closest('.chk-zone, .chk-cell');
    if(zone){
      const chk=zone.querySelector('.item-chk');
      if(chk){
        if(e.target!==chk)e.preventDefault();
        const nextState=e.target===chk?chk.checked:!chk.checked;
        toggleCoItem(chk.dataset.bc, nextState);
      }
      return;
    }
    const target=e.target.closest('.item, .row-item');
    if(target)detail(target.dataset.bc, true);
  };
  $('#scCo').onclick=()=>scan(c=>{
    const code=c.toUpperCase();
    const matched=parts.find(p=>p.bc===code && p.chk!=='CHECK-OUT' && p.chk!=='INSTALLED' && !isScrapSt(p.status));
    if(matched){
      if(isPic){
        selected.add(code);
        $('#qCo').value=code;
        coPage=1;
        drawCo();
        toast('Barcode '+code+' ditambahkan ke pilihan Check-Out');
      }else{
        detail(code, true);
      }
    }else if(parts.some(p=>p.bc===code && isScrapSt(p.status))){
      toast('Part '+code+' berstatus SCRAP dan tidak dapat di-Check-Out.');
    }else if(parts.some(p=>p.bc===code && p.chk==='INSTALLED')){
      toast('Part '+code+' sudah berstatus INSTALLED.');
    }else if(parts.some(p=>p.bc===code && p.chk==='CHECK-OUT')){
      toast('Part '+code+' sedang berstatus CHECK-OUT.');
    }else{
      toast('Barcode '+code+' tidak ditemukan di database.');
    }
  });
}

function checkInView(){
  const isPic=canCheckInOut();
  const selected=new Set();
  const checkedOutAll=parts.filter(p=>p.chk==='CHECK-OUT' && !isSendToCardex(p));
  app.innerHTML=`
    ${renderHangarBarHtml(checkedOutAll)}
    <div class=card>
      <div class=row>
        <input id=qCi placeholder="FILTER LOKASI / BARCODE / PN / SN (STATUS CHECK-OUT)" type=search value="${esc(ciQuery)}">
        <button class=s id=scCi type=button>${ICO.scan}<span>Scan</span></button>
      </div>
      <div class=row>
        <button type="button" class="d" id="rstCi" style="flex:1">${ICO.close}<span>Reset Filter</span></button>
        <button type="button" class="s" id="rfCi" style="flex:1">${ICO.refresh}<span>Muat ulang</span></button>
      </div>
      <div class="list-meta" style="gap:6px">
        <small id=cntCi style="white-space:nowrap"></small>
        <div style="display:flex;align-items:center;gap:6px;margin-left:auto">
          <div class="view-toggle" role="group" aria-label="Mode Tampilan">
            <button type="button" id="ciCards" class="${ciMode==='cards'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.grid}<span>Cards</span></button>
            <button type="button" id="ciTable" class="${ciMode==='table'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.table}<span>Tabel</span></button>
          </div>
          <button type="button" class="ex" id="btnExportCi" title="Export Excel / PDF" style="padding:5px 9px;font-size:11.5px;gap:4px;white-space:nowrap">
            ${ICO.download}<span>Export</span>
          </button>
        </div>
      </div>
      ${isPic?`
        <div class="batch-bar" id="ciBatchBar" hidden>
          <label style="display:flex;align-items:center;gap:10px;margin:0;width:100%;cursor:pointer;font-size:13px;padding:2px 4px">
            <input type="checkbox" id="ciSelAll" class="sel-chk">
            <span id="ciSelAllLbl">Select All (0)</span>
          </label>
          <div class="batch-bar-actions">
            <button type="button" class="ex" id="btnBatchCi" disabled style="font-weight:700">
              ${ICO.chkIn}<span id="btnBatchCiTxt">Check-In (0)</span>
            </button>
            <button type="button" class="p" id="btnBatchInst" disabled style="font-weight:700">
              ${ICO.check}<span id="btnBatchInstTxt">Declare as Installed (0)</span>
            </button>
          </div>
        </div>
      `:''}
    </div>
    <div id=ciLs></div>`;

  bindHangarBarEvents(()=>{
    selected.clear();
    checkInView();
  });

  let ciPage=1;
  const isOk=st=>/^serviceable$/i.test(String(st||'').trim());
  const getFiltered=()=>{
    ciQuery=$('#qCi').value;
    const q=ciQuery.toLowerCase();
    return filterByHangarScope(parts).filter(p=>
      p.chk==='CHECK-OUT' && !isSendToCardex(p) &&
      (!q || [p.bc,p.pn,p.sn,p.desc,p.loc,p.ac,p.disc].join(' ').toLowerCase().includes(q))
    );
  };

  const syncBatchUi=(filtered)=>{
    if(!isPic)return;
    const bar=$('#ciBatchBar');
    if(!bar)return;
    bar.hidden=filtered.length===0;
    const filteredBcs=filtered.map(p=>p.bc);
    const selectedInFilter=filteredBcs.filter(bc=>selected.has(bc)).length;
    const allChecked=filteredBcs.length>0 && selectedInFilter===filteredBcs.length;

    const selAll=$('#ciSelAll');
    selAll.checked=allChecked;
    selAll.indeterminate=selectedInFilter>0 && !allChecked;
    $('#ciSelAllLbl').textContent=`Select All (${filtered.length} hasil filter)`;

    const btn=$('#btnBatchCi');
    btn.disabled=selected.size===0;
    $('#btnBatchCiTxt').textContent=`Check-In (${selected.size})`;

    const btnInst=$('#btnBatchInst');
    btnInst.disabled=selected.size===0;
    $('#btnBatchInstTxt').textContent=`Declare as Installed (${selected.size})`;
  };

  const drawCi=()=>{
    const r=getFiltered();
    const total=r.length;
    const totalPages=Math.max(1,Math.ceil(total/pageSize));
    if(ciPage>totalPages)ciPage=totalPages;
    const startIdx=(ciPage-1)*pageSize;
    const paged=r.slice(startIdx,startIdx+pageSize);

    $('#cntCi').textContent=total
      ? `${startIdx+1}-${Math.min(startIdx+pageSize,total)} dari ${total} part`
      : '0 part';

    syncBatchUi(r);

    if(!total){
      $('#ciLs').classList.remove('cards-grid');
      $('#ciLs').innerHTML='<div class="card ctr">Tidak ada part berstatus Check-Out saat ini.</div>';
      return;
    }
    $('#ciLs').classList.toggle('cards-grid', ciMode==='cards');

    const pgHtml=`
      <div class="pg-bar">
        <div class="pg-size">
          <span>Tampilkan</span>
          <select id="ciPgSel">
            ${[20,50,100].map(n=>`<option value="${n}" ${pageSize===n?'selected':''}>${n}</option>`).join('')}
          </select>
        </div>
        <div class="pg-ctrl">
          <button type="button" class="s" id="ciPgPrev" ${ciPage<=1?'disabled':''}>&lsaquo; Prev</button>
          <span class="pg-info">Hal ${ciPage} / ${totalPages}</span>
          <button type="button" class="s" id="ciPgNext" ${ciPage>=totalPages?'disabled':''}>Next &rsaquo;</button>
        </div>
      </div>`;

    if(ciMode==='table'){
      $('#ciLs').innerHTML=`
        <div class="tbl-wrap">
          <table class="part-tbl">
            <thead>
              <tr>
                ${isPic?'<th style="width:46px;text-align:center">Pilih</th>':''}
                <th>Barcode</th>
                <th>A/C Reg</th>
                <th>Description</th>
                <th>Part Number</th>
                <th>Serial Number</th>
                <th>Lokasi</th>
                <th>Status</th>
                <th>Discrepancies</th>
              </tr>
            </thead>
            <tbody>
              ${paged.map(p=>{
                const isSel=selected.has(p.bc);
                return `
                  <tr class="row-item ${isOk(p.status)?'row-ok':'row-un'} ${isSel?'selected-row':''}" data-bc="${esc(p.bc)}">
                    ${isPic?`<td class="chk-cell"><input type="checkbox" class="sel-chk item-chk" data-bc="${esc(p.bc)}" ${isSel?'checked':''}></td>`:''}
                    <td><b>${esc(p.bc)}</b></td>
                    <td>${esc(p.ac)||'-'}</td>
                    <td>${esc(p.desc)||'-'}</td>
                    <td>${esc(p.pn)||'-'}</td>
                    <td>${esc(p.sn)||'-'}</td>
                    <td>${esc(p.loc)||'-'}</td>
                    <td>
                      <span class="badge chk-out">CHECK-OUT</span>
                      <span class="badge ${isOk(p.status)?'ok':''}" style="margin-left:4px">${isOk(p.status)?'SVC':'UNSVC'}</span>
                    </td>
                    <td>${esc(p.disc)||'-'}</td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>${pgHtml}`;
    }else{
      $('#ciLs').innerHTML=paged.map(p=>{
        const isSel=selected.has(p.bc);
        return `
          <div class="item ${isOk(p.status)?'ok':''} ${isSel?'selected-card':''}" data-bc="${esc(p.bc)}">
            <div class=row>
              <div style="display:flex;align-items:center;gap:4px;min-width:0">
                ${isPic?`<label class="chk-zone" aria-label="Pilih ${esc(p.bc)}"><input type="checkbox" class="sel-chk item-chk" data-bc="${esc(p.bc)}" ${isSel?'checked':''}></label>`:''}
                <b>${esc(p.bc)}</b>
              </div>
              <div style="display:flex;align-items:center;gap:5px">
                <span class="badge chk-out">CHECK-OUT</span>
                <span class="badge ${isOk(p.status)?'ok':''}">${isOk(p.status)?'SVC':'UNSVC'}</span>
              </div>
            </div>
            <div>${esc(p.desc)||'-'}</div>
            <small>
              <span>PN ${esc(p.pn)||'-'} | SN ${esc(p.sn)||'-'} | Lokasi: ${esc(p.loc)||'-'}</span>
              ${p.photo?`<span class="has-photo">${ICO.imageSm}<span>Foto</span></span>`:''}
            </small>
          </div>`;
      }).join('')+pgHtml;
    }

    $('#ciPgSel').onchange=e=>{
      pageSize=+e.target.value;
      localStorage.setItem('pageSize',String(pageSize));
      ciPage=1;
      drawCi();
    };
    $('#ciPgPrev').onclick=()=>{if(ciPage>1){ciPage--;drawCi();window.scrollTo({top:0,behavior:'smooth'})}};
    $('#ciPgNext').onclick=()=>{if(ciPage<totalPages){ciPage++;drawCi();window.scrollTo({top:0,behavior:'smooth'})}};
  };

  drawCi();
  let searchTimer=null;
  $('#qCi').oninput=()=>{
    clearTimeout(searchTimer);
    searchTimer=setTimeout(()=>{ciPage=1;drawCi()},120);
  };
  $('#ciCards').onclick=()=>{
    ciMode='cards';localStorage.setItem('ciMode','cards');
    $('#ciCards').classList.add('active');$('#ciTable').classList.remove('active');
    drawCi();
  };
  $('#ciTable').onclick=()=>{
    ciMode='table';localStorage.setItem('ciMode','table');
    $('#ciTable').classList.add('active');$('#ciCards').classList.remove('active');
    drawCi();
  };
  $('#rstCi').onclick=()=>{
    ciQuery='';
    $('#qCi').value='';
    selected.clear();
    ciPage=1;
    drawCi();
  };
  $('#rfCi').onclick=()=>run(async()=>{await load();selected.clear();checkInView()});
  $('#btnExportCi').onclick=openExportModal;

  const toggleCiItem=(bc, forceState)=>{
    const nextState=typeof forceState==='boolean'?forceState:!selected.has(bc);
    if(nextState)selected.add(bc);
    else selected.delete(bc);
    const chk=$('#ciLs').querySelector(`.item-chk[data-bc="${CSS.escape(bc)}"]`);
    if(chk){
      chk.checked=nextState;
      const card=chk.closest('.item');
      if(card)card.classList.toggle('selected-card', nextState);
      const tr=chk.closest('tr');
      if(tr)tr.classList.toggle('selected-row', nextState);
    }
    syncBatchUi(getFiltered());
  };

  if(isPic){
    const handleCiSelAll=e=>{
      const r=getFiltered();
      if(e.target.checked)r.forEach(p=>selected.add(p.bc));
      else r.forEach(p=>selected.delete(p.bc));
      drawCi();
    };
    $('#ciSelAll').onclick=handleCiSelAll;
    $('#btnBatchCi').onclick=()=>{
      triggerBatchCheckInOut('CHECK-IN', selected, ()=>{
        selected.clear();
        checkInView();
      });
    };
    $('#btnBatchInst').onclick=()=>{
      triggerBatchCheckInOut('INSTALLED', selected, ()=>{
        selected.clear();
        checkInView();
      });
    };
  }

  $('#ciLs').onclick=e=>{
    const zone=e.target.closest('.chk-zone, .chk-cell');
    if(zone){
      const chk=zone.querySelector('.item-chk');
      if(chk){
        if(e.target!==chk)e.preventDefault();
        const nextState=e.target===chk?chk.checked:!chk.checked;
        toggleCiItem(chk.dataset.bc, nextState);
      }
      return;
    }
    const target=e.target.closest('.item, .row-item');
    if(target)detail(target.dataset.bc, true);
  };

  $('#scCi').onclick=()=>scan(c=>{
    const code=c.toUpperCase();
    const matched=parts.find(p=>p.bc===code && p.chk==='CHECK-OUT' && !isSendToCardex(p));
    if(matched){
      if(isPic){
        selected.add(code);
        $('#qCi').value=code;
        ciPage=1;
        drawCi();
      }
      detail(code, true);
    }else if(parts.some(p=>p.bc===code && p.chk==='CHECK-OUT' && isSendToCardex(p))){
      toast('Part '+code+' berstatus CHECK-OUT (Send to Cardex) dan tidak perlu Check-In.');
    }else if(parts.some(p=>p.bc===code)){
      toast('Part '+code+' tidak sedang berstatus CHECK-OUT.');
    }else{
      toast('Barcode '+code+' tidak ditemukan di database.');
    }
  });
}

let savedScrollY=0;
function lockBodyScroll(){
  if(document.body.style.position==='fixed')return;
  savedScrollY=window.scrollY||window.pageYOffset||0;
  document.body.style.position='fixed';
  document.body.style.top=-savedScrollY+'px';
  document.body.style.left='0';
  document.body.style.right='0';
  document.body.style.width='100%';
  document.body.style.overflow='hidden';
}
function unlockBodyScroll(){
  if(document.body.style.position!=='fixed')return;
  document.body.style.position='';
  document.body.style.top='';
  document.body.style.left='';
  document.body.style.right='';
  document.body.style.width='';
  document.body.style.overflow='';
  window.scrollTo(0,savedScrollY);
}

function modal(h,c){
  closeM();onc=c;
  lockBodyScroll();
  const d=document.createElement('div');
  d.id='md';
  d.innerHTML=`<div class=sheet><button class=x type=button aria-label="Tutup">${ICO.close}</button>${h}</div>`;
  d.querySelector('.x').onclick=closeM;
  d.onclick=e=>{if(e.target===d)closeM()};
  d.addEventListener('touchmove',e=>{
    if(!e.target.closest('.sheet'))e.preventDefault();
  },{passive:false});
  document.body.append(d);
  requestAnimationFrame(()=>{const s=d.querySelector('.sheet');if(s)s.scrollTop=0});
}
function closeM(){
  const d=$('#md');if(d)d.remove();
  unlockBodyScroll();
  if(onc){const f=onc;onc=null;f()}
}

function askConfirm({title='Konfirmasi',msg='',okText='Ya, Lanjutkan',cancelText='Batal',danger=false}){
  return new Promise(resolve=>{
    const oldSub=$('#subMd');
    if(oldSub)oldSub.remove();

    const overlay=document.createElement('div');
    overlay.id='subMd';
    overlay.innerHTML=`
      <div class="sub-box" role="dialog" aria-modal="true">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <h3 style="margin:0;font-size:15.5px">${esc(title)}</h3>
          <button type="button" class="s" id="cfClose" aria-label="Tutup" style="width:30px;height:30px;padding:0;border-radius:50%">${ICO.close}</button>
        </div>
        <p style="font-size:13px;color:#334155;margin:0 0 16px;line-height:1.5">${esc(msg)}</p>
        <div class="row" style="margin:0">
          ${cancelText?`<button type="button" class="s" id="cfCancel" style="flex:1">${esc(cancelText)}</button>`:''}
          <button type="button" class="${danger?'d':'p'}" id="cfOk" style="flex:1;padding:10px 14px">${esc(okText)}</button>
        </div>
      </div>`;

    const finish=val=>{
      overlay.remove();
      resolve(val);
    };

    overlay.onclick=e=>{if(e.target===overlay)finish(false)};
    document.body.append(overlay);
    $('#cfClose').onclick=()=>finish(false);
    if($('#cfCancel'))$('#cfCancel').onclick=()=>finish(false);
    $('#cfOk').onclick=()=>finish(true);
    requestAnimationFrame(()=>$('#cfOk').focus());
  });
}

function askPrompt({title='Input',msg='',label='Alasan',placeholder='',okText='Simpan',cancelText='Batal',danger=false}){
  return new Promise(resolve=>{
    const oldSub=$('#subMd');
    if(oldSub)oldSub.remove();

    const overlay=document.createElement('div');
    overlay.id='subMd';
    overlay.innerHTML=`
      <div class="sub-box" role="dialog" aria-modal="true">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <h3 style="margin:0;font-size:15.5px">${esc(title)}</h3>
          <button type="button" class="s" id="prClose" aria-label="Tutup" style="width:30px;height:30px;padding:0;border-radius:50%">${ICO.close}</button>
        </div>
        ${msg?`<p style="font-size:12.5px;color:#475569;margin:0 0 12px;line-height:1.5">${esc(msg)}</p>`:''}
        <label>${esc(label)} <span style="color:var(--red)">*</span>
          <textarea id="prInp" rows="3" placeholder="${esc(placeholder)}"></textarea>
        </label>
        <div class="row" style="margin:14px 0 0">
          <button type="button" class="s" id="prCancel" style="flex:1">${esc(cancelText)}</button>
          <button type="button" class="${danger?'d':'p'}" id="prOk" style="flex:1;padding:10px 14px">${esc(okText)}</button>
        </div>
      </div>`;

    const finish=val=>{
      overlay.remove();
      resolve(val);
    };

    overlay.onclick=e=>{if(e.target===overlay)finish(null)};
    document.body.append(overlay);
    const inp=$('#prInp');
    $('#prClose').onclick=()=>finish(null);
    $('#prCancel').onclick=()=>finish(null);
    $('#prOk').onclick=()=>{
      const val=inp.value.trim();
      if(!val){
        inp.focus();
        toast(label+' wajib diisi');
        return;
      }
      finish(val);
    };
    requestAnimationFrame(()=>inp.focus());
  });
}

// ---- Scan barcode + OCR teks GMFAAxxxxxx di bawah barcode ----
const BC_PREFIX='GMFAA';
const TESSERACT_URL='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
let tessLoading=null;
function loadTesseract(){
  if(window.Tesseract)return Promise.resolve();
  if(!tessLoading)tessLoading=new Promise((res,rej)=>{
    const el=document.createElement('script');
    el.src=TESSERACT_URL;el.onload=res;
    el.onerror=()=>{tessLoading=null;el.remove();rej(new Error('Gagal memuat OCR'))};
    document.head.append(el);
  });
  return tessLoading;
}
function normalizeBarcode(raw){
  const v=String(raw||'').toUpperCase().replace(/\s+/g,'');
  return /^\d{6}$/.test(v)?BC_PREFIX+v:v;
}
function parseOcrBarcode(text){
  const fix={O:'0',Q:'0',D:'0',I:'1',L:'1',Z:'2',S:'5',G:'6',B:'8'};
  for(const line of String(text||'').toUpperCase().split('\n')){
    const m=line.replace(/[^A-Z0-9]/g,'').match(/[G6]MF[A4]{2}([0-9OQDILZSGB]{6})(?![0-9])/);
    if(m)return BC_PREFIX+m[1].replace(/[A-Z]/g,c=>fix[c]);
  }
  return '';
}
// Potong area tengah video (barcode + teks di bawahnya) lalu perbesar untuk OCR
function grabScanArea(video){
  const vw=video.videoWidth,vh=video.videoHeight;
  if(!vw||!vh)return null;
  const k=vw/(video.clientWidth||vw);
  const w=Math.min(vw,Math.min((video.clientWidth||vw)*.9,320)*k);
  const h=Math.min(vh,230*k);
  const c=document.createElement('canvas');
  c.width=900;c.height=Math.round(900*h/w);
  const x=c.getContext('2d');
  x.filter='grayscale(1) contrast(1.4)';
  x.drawImage(video,(vw-w)/2,(vh-h)/2,w,h,0,0,c.width,c.height);
  return c;
}

function scan(cb){
  let done=false,closed=false,started=false,worker=null,typed=false,last='';
  const scanner={obj:null};
  const stopCam=()=>{
    const s=scanner.obj;
    // stop() melempar error bila kamera belum/gagal berjalan, jadi hanya dipanggil bila sudah start
    if(s&&started){started=false;s.stop().then(()=>s.clear()).catch(()=>{})}
  };
  modal('<h3>Scan barcode</h3>'
    +'<div class=row><input id=man type=text inputmode=text autocapitalize=characters autocomplete=off spellcheck=false enterkeyhint=done placeholder="Ketik GMFAAxxxxxx / 6 angka"><button class=s id=ok type=button>OK</button></div>'
    +'<div id=rd></div><p><small id=ocrSt>Arahkan kamera ke barcode. Teks '+BC_PREFIX+' di bawahnya ikut terbaca otomatis.</small></p>',
    ()=>{closed=true;stopCam();if(worker){worker.terminate();worker=null}});
  $('#md').classList.add('top');
  const man=$('#man'),status=$('#ocrSt');
  const fin=t=>{const code=normalizeBarcode(t);if(done||!code)return;done=true;closeM();cb(code)};
  $('#ok').onclick=()=>fin(man.value);
  man.oninput=()=>{typed=man.value!==''};
  man.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();fin(man.value)}};

  const ocrLoop=async()=>{
    try{
      await loadTesseract();
      if(closed)return;
      const w=await Tesseract.createWorker('eng');
      if(closed){w.terminate();return}
      worker=w;
      await w.setParameters({tessedit_char_whitelist:'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',tessedit_pageseg_mode:'11'});
      while(!closed){
        const video=document.querySelector('#rd video');
        const img=video&&!typed&&grabScanArea(video);
        if(img){
          const {data}=await w.recognize(img);
          if(closed)return;
          const code=parseOcrBarcode(data.text);
          // wajib terbaca sama dua kali agar salah baca angka tidak lolos
          if(code&&code===last&&!typed){
            man.value=code;
            status.innerHTML='<b>Teks terbaca: '+esc(code)+'</b>. Cocokkan dengan label, lalu tekan OK.';
            if(navigator.vibrate)navigator.vibrate(80);
          }
          if(code)last=code;
        }
        await new Promise(r=>setTimeout(r,500));
      }
    }catch(e){
      if(!closed)status.textContent='OCR teks tidak tersedia. Scan barcode atau ketik kodenya.';
    }
  };

  const camFail=()=>{const rd=$('#rd');if(rd)rd.innerHTML='<p style="color:#fff;padding:14px">Kamera tidak bisa dibuka. Izinkan akses kamera di browser. Anda tetap bisa mengetik kode di atas.</p>'};
  try{
    const H=Html5QrcodeSupportedFormats;
    const s=scanner.obj=new Html5Qrcode('rd',{formatsToSupport:[H.CODE_128,H.CODE_39,H.CODE_93,H.QR_CODE,H.EAN_13,H.EAN_8,H.ITF,H.UPC_A,H.DATA_MATRIX],experimentalFeatures:{useBarCodeDetectorIfSupported:true},verbose:false});
    s.start({facingMode:'environment'},{fps:10,qrbox:(w,h)=>({width:Math.floor(Math.min(w*.9,320)),height:Math.floor(Math.min(h*.75,190))})},fin,()=>{})
      .then(()=>{started=true;if(closed)stopCam();else ocrLoop()})
      .catch(camFail);
  }catch(e){camFail()}
}

// ---- Cek barcode ganda ----
// Mengembalikan data part bila sudah ada, {outOfScope:true,msg} bila ada di hangar lain, null bila belum ada
async function findPart(code){
  try{
    const res=await api('get',{bc:code});
    return res.p;
  }catch(e){
    if(/tidak ditemukan/i.test(e.message))return null;
    if(/di luar lokasi/i.test(e.message))return {outOfScope:true,msg:e.message};
    const local=parts.find(r=>r.bc===code);
    if(local)return local;
    throw e;
  }
}
async function openExisting(code,part){
  if(part.outOfScope){
    await askConfirm({title:'Data Sudah Ada',msg:'Barcode '+code+' sudah terdaftar dan tidak bisa diinput lagi. '+part.msg,okText:'OK',cancelText:''});
    const el=$('#f_bc');if(el&&view==='in')el.value='';
    return;
  }
  const idx=parts.findIndex(r=>r.bc===code);
  if(idx<0)parts.unshift(part);else parts[idx]=part;
  listQuery=code;listStatus='';listChk='';
  go('list');
  detail(code);
  await askConfirm({title:'Data Sudah Ada',msg:'Barcode '+code+' sudah terdaftar. Data tidak bisa diinput lagi, hanya bisa di-update lewat tombol Edit.',okText:'OK',cancelText:''});
}

function parsePartDate(raw){
  const s=String(raw||'').replace(/^'+/,'').trim();
  if(!s)return null;
  let y,m,d;
  let match=s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if(match){
    y=+match[1];m=+match[2]-1;d=+match[3];
  }else if((match=s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/))){
    d=+match[1];m=+match[2]-1;y=+match[3];
  }else if((match=s.match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})/))){
    const idx=EN_MONTHS.findIndex(mon=>mon.toLowerCase()===match[2].toLowerCase());
    if(idx<0)return null;
    d=+match[1];m=idx;y=+match[3];
  }else{
    return null;
  }
  const dt=new Date(y,m,d);
  if(isNaN(dt.getTime()) || dt.getFullYear()!==y || dt.getMonth()!==m || dt.getDate()!==d)return null;
  dt.setHours(0,0,0,0);
  return dt;
}
function getEffectiveRemovedRaw(p){
  if(!p)return '';
  const r=String(p.rdate||'').replace(/^'+/,'').trim();
  if(r && r!=='-')return r;
  return String(p.cat||'').replace(/^'+/,'').trim();
}
function getRemovedAgeDays(rdate, fallbackCat=''){
  const primary=String(rdate||'').replace(/^'+/,'').trim();
  const dt=parsePartDate(primary) || parsePartDate(fallbackCat);
  if(!dt)return null;
  const today=new Date();
  today.setHours(0,0,0,0);
  return Math.floor((today.getTime()-dt.getTime())/86400000);
}
function filterBySummaryScope(list){
  const byHangar=filterByHangarScope(list);
  if(!sumAcFilter)return byHangar;
  return byHangar.filter(p=>(String(p.ac||'').trim().toUpperCase()||'TIDAK DIKETAHUI')===sumAcFilter);
}

function sumView(){
  const isOk=isServSt;
  const hangarOnlyParts=filterByHangarScope(parts);
  const sumAcOpts=Array.from(new Set(hangarOnlyParts.map(p=>String(p.ac||'').trim().toUpperCase()).filter(Boolean))).sort();
  if(sumAcFilter && !sumAcOpts.includes(sumAcFilter))sumAcFilter='';

  const scopedAllParts=filterBySummaryScope(parts);
  const totalOver3InScope=scopedAllParts.filter(p=>{
    if(!isUnservSt(p.status))return false;
    const age=getRemovedAgeDays(p.rdate,p.cat);
    return age!==null && age>3;
  }).length;
  const totalScrapInScope=scopedAllParts.filter(p=>isScrapSt(p.status)).length;

  app.innerHTML=`
    ${renderHangarBarHtml(parts)}
    <div class="card" style="padding:11px 14px">
      <div class="row" style="margin-bottom:0;align-items:center">
        <select id="sumAcSel" aria-label="Filter Aircraft Registrasi">
          <option value="" ${sumAcFilter===''?'selected':''}>Semua Aircraft Registrasi (${hangarOnlyParts.length} Part)</option>
          ${sumAcOpts.map(ac=>`<option value="${esc(ac)}" ${sumAcFilter===ac?'selected':''}>A/C Reg: ${esc(ac)}</option>`).join('')}
        </select>
        <button type="button" class="d" id="rstSumAc" ${sumAcFilter===''?'disabled':''} title="Hapus Filter A/C Reg" style="white-space:nowrap;padding:10px 12px">
          ${ICO.close}<span>Hapus Filter</span>
        </button>
      </div>
    </div>
    <div class="sub-tabs cols-3" role="tablist">
      <button type="button" id="tabSumOverview" class="${sumSub==='overview'?'active':''}">${ICO.chart}<span>Ringkasan Umum</span></button>
      <button type="button" id="tabSumOver3" class="${sumSub==='over3'?'active':''}">${ICO.list}<span>Removal &gt; 3 Hari (${totalOver3InScope})</span></button>
      <button type="button" id="tabSumScrap" class="${sumSub==='scrap'?'active':''}">${ICO.trash}<span>Scrap/Condemned (${totalScrapInScope})</span></button>
    </div>
    <div id="sumWrap"></div>`;

  bindHangarBarEvents(()=>{
    sumAcFilter='';
    over3Loc='';
    scrapLoc='';
    scrapOwner='';
    sumView();
  });

  $('#sumAcSel').onchange=e=>{
    sumAcFilter=e.target.value;
    sumView();
  };
  $('#rstSumAc').onclick=()=>{
    if(!sumAcFilter)return;
    sumAcFilter='';
    sumView();
  };

  $('#tabSumOverview').onclick=()=>{
    if(sumSub==='overview')return;
    sumSub='overview';
    sumView();
  };
  $('#tabSumOver3').onclick=()=>{
    if(sumSub==='over3')return;
    sumSub='over3';
    sumView();
  };
  $('#tabSumScrap').onclick=()=>{
    if(sumSub==='scrap')return;
    sumSub='scrap';
    sumView();
  };

  if(sumSub==='over3'){
    renderOver3View();
    return;
  }
  if(sumSub==='scrap'){
    renderScrapView();
    return;
  }

  $('#sumWrap').innerHTML=`
    <div class="card" style="padding:12px 14px">
      <div class="row" style="margin-bottom:0">
        <select id="sumSt">
          <option value="">Semua Status</option>
          <option value="Serviceable">Serviceable</option>
          <option value="Unserviceable">Un-Serviceable</option>
          <option value="Scrap">Scrap/Condemned</option>
        </select>
        <button type="button" class="s" id="sumRf" title="Muat Ulang Data">${ICO.refresh}</button>
        <button type="button" class="ex" id="sumExp">${ICO.download}<span>Export</span></button>
      </div>
    </div>
    <div id="sumBody"></div>`;

  const renderSum=()=>{
    const baseParts=filterBySummaryScope(parts);
    const stFilter=$('#sumSt').value;
    const matchStFilter=p=>!stFilter || (stFilter==='Serviceable'?isServSt(p.status):(stFilter==='Scrap'?isScrapSt(p.status):isUnservSt(p.status)));
    const filtered=baseParts.filter(matchStFilter);

    const chkOutList=filtered.filter(p=>p.chk==='CHECK-OUT');
    const chkOutCount=chkOutList.length;
    const chkOutSvc=chkOutList.filter(p=>isServSt(p.status)).length;
    const chkOutUnsvc=chkOutCount-chkOutSvc;

    // Total Part aktif dikurangi item berstatus CHECK-OUT
    const total=Math.max(0, filtered.length - chkOutCount);
    const serv=filtered.filter(p=>isServSt(p.status)).length;
    const unserv=filtered.filter(p=>isUnservSt(p.status)).length;
    const pctServ=filtered.length?Math.round((serv/filtered.length)*100):0;
    const pctUnserv=filtered.length?Math.round((unserv/filtered.length)*100):0;
    const pctScrapScope=baseParts.length?Math.round((totalScrapInScope/baseParts.length)*100):0;

    // Removal > 3 Hari HANYA untuk item Un-Serviceable
    const over3List=filtered.filter(p=>{
      if(!isUnservSt(p.status))return false;
      const age=getRemovedAgeDays(p.rdate,p.cat);
      return age!==null && age>3;
    });
    const over3Count=over3List.length;

    const instList=filtered.filter(p=>p.chk==='INSTALLED');
    const instCount=instList.length;
    const pctInst=filtered.length?Math.round((instCount/filtered.length)*100):0;

    const groupBy=(fn)=>{
      const map=new Map();
      filtered.forEach(p=>{
        const key=fn(p)||'TIDAK DIKETAHUI';
        if(!map.has(key))map.set(key,{name:key,ok:0,un:0,sc:0,tot:0});
        const g=map.get(key);
        if(isServSt(p.status))g.ok++;
        else if(isScrapSt(p.status))g.sc++;
        else g.un++;
        g.tot++;
      });
      return Array.from(map.values()).sort((a,b)=>b.tot-a.tot);
    };

    const renderGroup=(items,filterType)=>items.length
      ? items.map(g=>{
          const pct=g.tot?Math.round((g.ok/g.tot)*100):0;
          return `
            <div class="sum-row" style="cursor:pointer" data-ftype="${filterType}" data-fval="${esc(g.name)}">
              <div class="sum-head">
                <span class="sum-name">${esc(g.name)}</span>
                <div class="sum-pills">
                  ${g.ok>0?`<span class="pill-ok">${g.ok} SVC</span>`:''}
                  ${g.un>0?`<span class="pill-un">${g.un} UNSVC</span>`:''}
                  ${g.sc>0?`<span class="pill-scrap">${g.sc} SCRAP</span>`:''}
                  <span class="pill-tot">${g.tot}</span>
                </div>
              </div>
              <div class="prog-bar" title="Serviceable ${pct}%">
                <div class="prog-ok" style="width:${pct}%"></div>
              </div>
            </div>`;
        }).join('')
      : '<small style="color:var(--muted)">Tidak ada data untuk filter ini.</small>';

    const groupAcByChk=(chkTarget)=>{
      const acTotMap=new Map();
      filtered.forEach(p=>{
        const key=String(p.ac||'').trim().toUpperCase()||'TIDAK DIKETAHUI';
        acTotMap.set(key,(acTotMap.get(key)||0)+1);
      });
      const map=new Map();
      filtered.filter(p=>p.chk===chkTarget).forEach(p=>{
        const key=String(p.ac||'').trim().toUpperCase()||'TIDAK DIKETAHUI';
        if(!map.has(key))map.set(key,{name:key,ok:0,un:0,count:0,acTot:acTotMap.get(key)||0});
        const g=map.get(key);
        if(isServSt(p.status))g.ok++;else g.un++;
        g.count++;
      });
      return Array.from(map.values()).sort((a,b)=>b.count-a.count);
    };

    const renderChkAcGroup=(items,chkTarget)=>items.length
      ? items.map(g=>{
          const pctAc=g.acTot?Math.round((g.count/g.acTot)*100):0;
          const isInst=chkTarget==='INSTALLED';
          return `
            <div class="sum-row" style="cursor:pointer" data-ftype="chk_ac" data-chk="${chkTarget}" data-fval="${esc(g.name)}">
              <div class="sum-head">
                <span class="sum-name">${esc(g.name)}</span>
                <div class="sum-pills">
                  ${stFilter!=='Unserviceable'?`<span class="pill-ok">${g.ok} SVC</span>`:''}
                  ${stFilter!=='Serviceable'?`<span class="pill-un">${g.un} UNSVC</span>`:''}
                  <span class="${isInst?'pill-inst':'pill-out'}">${g.count}/${g.acTot} (${pctAc}%)</span>
                </div>
              </div>
              <div class="prog-bar chk-bar" title="${chkTarget}: ${g.count} dari ${g.acTot} part (${pctAc}%)">
                <div class="${isInst?'prog-inst':'prog-out'}" style="width:${pctAc}%"></div>
              </div>
            </div>`;
        }).join('')
      : `<small style="color:var(--muted)">Belum ada part berstatus ${chkTarget}.</small>`;

    const byLoc=groupBy(p=>String(p.loc||'').trim().toUpperCase());
    const byAc=groupBy(p=>String(p.ac||'').trim().toUpperCase());
    const byDisc=groupBy(p=>String(p.disc||'').trim().toUpperCase()||'TANPA DISCREPANCY');
    const chkOutByAc=groupAcByChk('CHECK-OUT');
    const instByAc=groupAcByChk('INSTALLED');

    $('#sumBody').innerHTML=`
      <div class="kpi-grid kpi-6">
        <div class="kpi-card">
          <div class="kpi-lbl" title="Total Part On-Hand (Total ${filtered.length} dikurangi ${chkOutCount} Check-Out)">Total Part</div>
          <div class="kpi-val">${total}</div>
          <div class="kpi-sub">${byLoc.length} Lokasi | ${byAc.length} A/C${chkOutCount>0?` (-${chkOutCount} Out)`:''}</div>
        </div>
        <div class="kpi-card ok">
          <div class="kpi-lbl">Serviceable</div>
          <div class="kpi-val">${serv}</div>
          <div class="kpi-sub">${pctServ}% dari populasi</div>
        </div>
        <div class="kpi-card un">
          <div class="kpi-lbl" title="Un-Serviceable">Unserviceable</div>
          <div class="kpi-val">${unserv}</div>
          <div class="kpi-sub">${pctUnserv}% dari populasi</div>
        </div>
        <div class="kpi-card orange" id="kpiOver3Card" style="cursor:pointer" title="Klik untuk melihat daftar part Unserviceable Removal > 3 hari">
          <div class="kpi-lbl" title="Unserviceable Removed > 3 Hari">Removal &gt; 3 Hari</div>
          <div class="kpi-val">${over3Count}</div>
          <div class="kpi-sub">Khusus Unserviceable &bull; Lihat &rsaquo;</div>
        </div>
        <div class="kpi-card warn" id="kpiChkOutCard" style="cursor:pointer" title="Klik untuk melihat daftar part Check-Out">
          <div class="kpi-lbl" title="Part sedang Check-Out (belum Check-In)">Check-Out</div>
          <div class="kpi-val">${chkOutCount}</div>
          <div class="kpi-sub">${chkOutSvc} SVC | ${chkOutUnsvc} UNSVC &bull; Lihat &rsaquo;</div>
        </div>
        <div class="kpi-card inst" id="kpiInstCard" style="cursor:pointer" title="Klik untuk melihat daftar part Installed">
          <div class="kpi-lbl">Installed</div>
          <div class="kpi-val">${instCount}</div>
          <div class="kpi-sub">${pctInst}% dari populasi (${instCount}/${filtered.length})</div>
        </div>
      </div>
      <div class="scrap-strip" id="scrapBannerBtn" role="button" tabindex="0" title="Buka Sub-Menu Detail Item Scrap/Condemned">
        <div style="display:flex;align-items:center;gap:10px;min-width:0">
          <span class="badge scrap" style="font-size:12px;padding:4px 11px">SCRAP / CONDEMNED</span>
          <div style="font-size:12.5px;color:#7f1d1d;line-height:1.35">
            <b>Customer Approved Scrap / Condemned</b> &bull; ${pctScrapScope}% dari populasi ${esc(getHangarScopeLabel())}${sumAcFilter?` (${esc(sumAcFilter)})`:''}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;margin-left:auto">
          <span style="font-size:20px;font-weight:800;color:var(--red-text);font-variant-numeric:tabular-nums">${totalScrapInScope} <small style="font-size:12px;font-weight:700">Part</small></span>
          <span style="font-size:12px;font-weight:700;color:var(--red-text);background:#fff;padding:5px 10px;border-radius:8px;border:1px solid #fecaca">Detail Scrap &rsaquo;</span>
        </div>
      </div>
      <div class="card">
        <h4><span>Ringkasan per Current Location</span><span style="font-size:10.5px;color:var(--muted);text-transform:none;font-weight:500">Klik baris untuk filter</span></h4>
        ${renderGroup(byLoc,'loc')}
      </div>
      <div class="card">
        <h4><span>Ringkasan per A/C Reg / NHA</span><span style="font-size:10.5px;color:var(--muted);text-transform:none;font-weight:500">Klik baris untuk filter</span></h4>
        ${renderGroup(byAc,'ac')}
      </div>
      <div class="card">
        <h4><span>Check-Out per A/C Reg</span><span style="font-size:10.5px;color:var(--muted);text-transform:none;font-weight:500">Klik baris untuk filter</span></h4>
        ${renderChkAcGroup(chkOutByAc,'CHECK-OUT')}
      </div>
      <div class="card">
        <h4><span>Installed per A/C Reg</span><span style="font-size:10.5px;color:var(--muted);text-transform:none;font-weight:500">Klik baris untuk filter</span></h4>
        ${renderChkAcGroup(instByAc,'INSTALLED')}
      </div>
      <div class="card">
        <h4><span>Ringkasan per Discrepancy (8)</span><span style="font-size:10.5px;color:var(--muted);text-transform:none;font-weight:500">Klik untuk rincian</span></h4>
        ${renderGroup(byDisc,'disc')}
      </div>`;

    $('#scrapBannerBtn').onclick=()=>{
      sumSub='scrap';
      sumView();
    };
    $('#kpiOver3Card').onclick=()=>{
      over3Chk=[];
      sumSub='over3';
      sumView();
    };
    $('#kpiChkOutCard').onclick=()=>{
      listStatus=stFilter||'';
      listChk='CHECK-OUT';
      listQuery=sumAcFilter||'';
      go('list');
    };
    $('#kpiInstCard').onclick=()=>{
      listStatus=stFilter||'';
      listChk='INSTALLED';
      listQuery=sumAcFilter||'';
      go('list');
    };
  };

  const openDiscDetailModal=(discName)=>{
    const curHangar=getEffectiveHangarScope();
    const baseParts=filterBySummaryScope(parts);
    const stFilter=$('#sumSt').value;
    const matched=baseParts.filter(p=>{
      const dVal=String(p.disc||'').trim().toUpperCase()||'TANPA DISCREPANCY';
      return dVal===discName && (!stFilter || (stFilter==='Serviceable'?isServSt(p.status):(stFilter==='Scrap'?isScrapSt(p.status):isUnservSt(p.status))));
    });

    const totalD=matched.length;
    const okD=matched.filter(p=>isOk(p.status)).length;
    const unD=totalD-okD;
    let curDiscMode='loc';

    modal(`
      <h3 style="margin-bottom:6px">Rincian Discrepancy (8)</h3>
      <div style="background:#f8fafc;border:1px solid var(--border);border-left:4px solid var(--accent);border-radius:9px;padding:10px 12px;margin-bottom:12px">
        <div style="font-size:11px;font-weight:700;color:var(--blue);margin-bottom:2px">${esc(getHangarScopeLabel(curHangar))}${sumAcFilter?' &bull; '+esc(sumAcFilter):''}</div>
        <div style="font-weight:700;color:var(--navy);font-size:13.5px;word-break:break-word">${esc(discName)}</div>
        <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">
          <span class="pill-tot">Total: ${totalD}</span>
          <span class="pill-ok">${okD} SVC</span>
          <span class="pill-un">${unD} UNSVC</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
        <span style="font-size:11.5px;font-weight:700;color:var(--muted)">KELOMPOKKAN:</span>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-left:auto">
          <div class="view-toggle" role="group">
            <button type="button" id="discByLoc" class="active" style="padding:5px 9px;font-size:11.5px">Location</button>
            <button type="button" id="discByAc" style="padding:5px 9px;font-size:11.5px">A/C Reg</button>
          </div>
          <button type="button" class="ex" id="btnDiscExpXlsx" title="Export Excel sesuai urutan aktif" style="padding:5px 8px;font-size:11.5px;gap:4px">
            ${ICO.fileSheet}<span>Excel</span>
          </button>
          <button type="button" class="p" id="btnDiscExpPdf" title="Export PDF sesuai urutan aktif" style="width:auto;padding:5px 8px;font-size:11.5px;gap:4px">
            ${ICO.filePdf}<span>PDF</span>
          </button>
        </div>
      </div>
      <div id="discBreakdown"></div>
    `);

    const getGroupedDisc=(mode)=>{
      const map=new Map();
      matched.forEach(p=>{
        const key=mode==='loc'
          ? (String(p.loc||'').trim().toUpperCase()||'TIDAK DIKETAHUI')
          : (String(p.ac||'').trim().toUpperCase()||'TIDAK DIKETAHUI');
        if(!map.has(key))map.set(key,{name:key,ok:0,un:0,items:[]});
        const g=map.get(key);
        if(isOk(p.status))g.ok++;else g.un++;
        g.items.push(p);
      });
      return Array.from(map.values()).sort((a,b)=>{
        const diff=b.items.length-a.items.length;
        return diff!==0 ? diff : a.name.localeCompare(b.name);
      });
    };

    const renderBreakdown=(mode)=>{
      curDiscMode=mode;
      const groups=getGroupedDisc(mode);

      $('#discBreakdown').innerHTML=groups.length
        ? groups.map(g=>{
            const pct=g.items.length?Math.round((g.ok/g.items.length)*100):0;
            return `
              <div style="border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:10px;background:#fff">
                <div class="sum-head">
                  <span class="sum-name">${esc(g.name)}</span>
                  <div class="sum-pills">
                    <span class="pill-ok">${g.ok} SVC</span>
                    <span class="pill-un">${g.un} UNSVC</span>
                    <span class="pill-tot">${g.items.length}</span>
                  </div>
                </div>
                <div class="prog-bar" style="margin-bottom:8px">
                  <div class="prog-ok" style="width:${pct}%"></div>
                </div>
                <div style="display:flex;flex-direction:column;gap:5px">
                  ${g.items.map(item=>`
                    <div class="disc-part-row" data-bc="${esc(item.bc)}" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:7px;background:${isOk(item.status)?'#f2fbf5':'#fff5f5'};border:1px solid ${isOk(item.status)?'#bbf7d0':'#fecaca'};cursor:pointer;font-size:12px">
                      <div style="min-width:0">
                        <b style="color:var(--navy)">${esc(item.bc)}</b>
                        <span style="color:#334155"> &bull; ${esc(item.desc)||'-'}</span>
                        <div style="color:var(--muted);font-size:11px">PN: ${esc(item.pn)||'-'} | ${mode==='loc'?'A/C: '+(esc(item.ac)||'-'):'Loc: '+(esc(item.loc)||'-')}</div>
                      </div>
                      <span class="badge ${getStatusBadgeCls(item.status)}" style="font-size:10.5px;padding:2px 8px">${getStatusShort(item.status)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>`;
          }).join('')
        : '<small style="color:var(--muted)">Tidak ada rincian data.</small>';

      $('#discBreakdown').onclick=ev=>{
        const itemRow=ev.target.closest('.disc-part-row[data-bc]');
        if(!itemRow)return;
        const targetBc=itemRow.dataset.bc;
        closeM();
        detail(targetBc);
      };
    };

    const triggerDiscExport=fmt=>run(async()=>{
      const groups=getGroupedDisc(curDiscMode);
      const sortedBcs=groups.flatMap(g=>g.items.map(item=>item.bc));
      if(!sortedBcs.length)throw new Error('Tidak ada data rincian untuk diexport');
      const hangarTag=curHangar!=='ALL'?getHangarScopeLabel(curHangar).toUpperCase():'';
      const modeLabel=curDiscMode==='loc'?'BY LOCATION':'BY A/C REG';
      const stLabel=stFilter ? (stFilter==='Serviceable'?'SERVICEABLE':(stFilter==='Scrap'?'SCRAP/CONDEMNED':'UN-SERVICEABLE')) : '';
      const exportLabel=[hangarTag, sumAcFilter, 'DISCREPANCY: '+discName, stLabel, modeLabel].filter(Boolean).join(' - ').toUpperCase();
      const res=await api('export',{
        loc:'SELECTED',
        fmt,
        bcs:sortedBcs,
        label:exportLabel,
        sortBy:curDiscMode
      });
      downloadBase64File(res.base64,res.fileName,res.mimeType);
      toast('File '+res.fileName+' berhasil diunduh');
    });

    renderBreakdown('loc');
    $('#discByLoc').onclick=()=>{
      $('#discByLoc').classList.add('active');
      $('#discByAc').classList.remove('active');
      renderBreakdown('loc');
    };
    $('#discByAc').onclick=()=>{
      $('#discByAc').classList.add('active');
      $('#discByLoc').classList.remove('active');
      renderBreakdown('ac');
    };
    $('#btnDiscExpXlsx').onclick=()=>triggerDiscExport('xlsx');
    $('#btnDiscExpPdf').onclick=()=>triggerDiscExport('pdf');
  };

  renderSum();
  $('#sumSt').onchange=renderSum;
  $('#sumRf').onclick=()=>run(async()=>{await load();sumView();toast('Data diperbarui')});
  $('#sumExp').onclick=()=>{
    const curHangar=getEffectiveHangarScope();
    const baseParts=filterBySummaryScope(parts);
    const stFilter=$('#sumSt').value;
    const filtered=baseParts.filter(p=>!stFilter || (stFilter==='Serviceable'?isServSt(p.status):(stFilter==='Scrap'?isScrapSt(p.status):isUnservSt(p.status))));
    if(!filtered.length){
      toast('Tidak ada data Summary yang sesuai filter untuk diexport');
      return;
    }
    const labelParts=[
      'SUMMARY',
      getHangarScopeLabel(curHangar).toUpperCase(),
      sumAcFilter,
      stFilter ? (stFilter==='Serviceable'?'SERVICEABLE':(stFilter==='Scrap'?'SCRAP/CONDEMNED':'UN-SERVICEABLE')) : ''
    ].filter(Boolean);
    const filterLabel=labelParts.join(' - ');

    modal(`
      <h3>Export Laporan Summary</h3>
      <p style="font-size:13px;color:var(--muted);margin-top:-4px">
        Mengekspor <b>${filtered.length} part</b> sesuai cakupan <b>${esc(filterLabel)}</b> (Layout Landscape A4).
      </p>
      <label>Pilih Format Dokumen
        <div class="fmt-grid">
          <button type="button" class="ex" id="btnExpSumXlsx">${ICO.fileSheet}<span>Excel (.xlsx)</span></button>
          <button type="button" class="p" id="btnExpSumPdf">${ICO.filePdf}<span>PDF (.pdf)</span></button>
        </div>
      </label>
    `);
    const triggerSumExport=fmt=>run(async()=>{
      const payload=(curHangar==='ALL' && !stFilter && !sumAcFilter)
        ? {loc:'ALL',fmt}
        : {loc:'SELECTED',fmt,bcs:filtered.map(p=>p.bc),label:filterLabel};
      const res=await api('export',payload);
      downloadBase64File(res.base64,res.fileName,res.mimeType);
      closeM();
      toast('File '+res.fileName+' berhasil diunduh');
    });
    $('#btnExpSumXlsx').onclick=()=>triggerSumExport('xlsx');
    $('#btnExpSumPdf').onclick=()=>triggerSumExport('pdf');
  };

  $('#sumBody').onclick=e=>{
    const row=e.target.closest('.sum-row[data-fval]');
    if(!row)return;
    const ftype=row.dataset.ftype;
    const val=row.dataset.fval;
    if(ftype==='disc'){
      openDiscDetailModal(val);
      return;
    }
    const stFilter=$('#sumSt').value;
    listStatus=stFilter||'';
    listChk=ftype==='chk_ac'?(row.dataset.chk||''):'';
    listQuery=(val!=='TIDAK DIKETAHUI')?val:(sumAcFilter||'');
    go('list');
  };
}

function renderOver3View(){
  // Removal > 3 Hari khusus item Unserviceable (menggunakan Date (11) atau fallback Created At)
  const baseOver3=filterBySummaryScope(parts)
    .filter(p=>isUnservSt(p.status))
    .map(p=>({...p,_age:getRemovedAgeDays(p.rdate,p.cat),_effDate:getEffectiveRemovedRaw(p)}))
    .filter(p=>p._age!==null && p._age>3)
    .sort((a,b)=>b._age-a._age);

  const locOpts=Array.from(new Set(baseOver3.map(p=>String(p.loc||'').trim().toUpperCase()).filter(Boolean))).sort();
  if(over3Loc && !locOpts.includes(over3Loc))over3Loc='';

  $('#sumWrap').innerHTML=`
    <div class="card">
      <div style="font-size:12px;color:#9a3412;background:#fff7ed;border:1px solid #fed7aa;border-radius:8px;padding:8px 10px;margin-bottom:10px">
        Menampilkan khusus item <b>Un-Serviceable</b> dengan durasi removal &gt; 3 hari (dihitung dari <b>Date (11)</b> atau <b>Created At</b> jika Date (11) kosong).
      </div>
      <div class="row">
        <input id="qOver3" placeholder="CARI BARCODE / PN / SN / DESC / A/C / LOKASI" type="search" value="${esc(over3Query)}">
      </div>
      <div class="row" style="flex-wrap:wrap">
        <select id="fsOver3Loc">
          <option value="" ${over3Loc===''?'selected':''}>Semua Lokasi</option>
          ${locOpts.map(l=>`<option value="${esc(l)}" ${over3Loc===l?'selected':''}>${esc(l)}</option>`).join('')}
        </select>
      </div>
      <div class="chip-group" id="fsOver3ChkGroup" role="group" aria-label="Filter Multi Check Status">
        <span class="chip-lbl">Check Status:</span>
        ${[
          ['AVAIL','Avail'],
          ['CHECK-IN','Check-In'],
          ['CHECK-OUT','Check-Out'],
          ['INSTALLED','Installed']
        ].map(([val,lbl])=>`
          <button type="button" class="fchip ${over3Chk.includes(val)?'on':''}" data-val="${val}">
            ${over3Chk.includes(val)?ICO.check:''}<span>${lbl}</span>
          </button>
        `).join('')}
      </div>
      <div class="row">
        <button class="d" id="rstOver3" type="button" style="flex:1">${ICO.close}<span>Reset Filter</span></button>
        <button class="s" id="rfOver3" type="button" style="flex:1">${ICO.refresh}<span>Muat ulang</span></button>
      </div>
      <div class="list-meta" style="gap:6px">
        <small id="cntOver3" style="white-space:nowrap"></small>
        <div style="display:flex;align-items:center;gap:6px;margin-left:auto">
          <div class="view-toggle" role="group" aria-label="Mode Tampilan Aging">
            <button type="button" id="over3Cards" class="${over3Mode==='cards'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.grid}<span>Cards</span></button>
            <button type="button" id="over3Table" class="${over3Mode==='table'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.table}<span>Tabel</span></button>
          </div>
          <button type="button" class="ex" id="btnExportOver3" title="Export Excel / PDF" style="padding:5px 9px;font-size:11.5px;gap:4px;white-space:nowrap">
            ${ICO.download}<span>Export</span>
          </button>
        </div>
      </div>
    </div>
    <div id="over3Ls"></div>`;

  let over3Page=1;
  const getFiltered=()=>{
    over3Query=$('#qOver3').value;
    over3Loc=$('#fsOver3Loc').value;
    const q=over3Query.toLowerCase();
    return baseOver3.filter(p=>{
      const partChk=p.chk||'AVAIL';
      return (!over3Chk.length || over3Chk.includes(partChk)) &&
        (!over3Loc || String(p.loc||'').trim().toUpperCase()===over3Loc) &&
        (!q || [p.bc,p.pn,p.sn,p.desc,p.loc,p.ac,p._effDate,p.disc].join(' ').toLowerCase().includes(q));
    });
  };
  const drawOver3=()=>{
    const r=getFiltered();
    const total=r.length;
    const totalPages=Math.max(1,Math.ceil(total/pageSize));
    if(over3Page>totalPages)over3Page=totalPages;
    const startIdx=(over3Page-1)*pageSize;
    const paged=r.slice(startIdx,startIdx+pageSize);

    $('#cntOver3').textContent=total
      ? `${startIdx+1}-${Math.min(startIdx+pageSize,total)} dari ${total} part (> 3 hari)`
      : '0 part (> 3 hari)';

    const box=$('#over3Ls');
    if(!total){
      box.classList.remove('cards-grid');
      box.innerHTML='<div class="card ctr">Tidak ada part Un-Serviceable &gt; 3 hari yang sesuai filter.</div>';
      return;
    }

    const pgHtml=`
      <div class="pg-bar">
        <div class="pg-size">
          <span>Tampilkan</span>
          <select id="over3PgSel">
            ${[20,50,100].map(n=>`<option value="${n}" ${pageSize===n?'selected':''}>${n}</option>`).join('')}
          </select>
        </div>
        <div class="pg-ctrl">
          <button type="button" class="s" id="over3PgPrev" ${over3Page<=1?'disabled':''}>&lsaquo; Prev</button>
          <span class="pg-info">Hal ${over3Page} / ${totalPages}</span>
          <button type="button" class="s" id="over3PgNext" ${over3Page>=totalPages?'disabled':''}>Next &rsaquo;</button>
        </div>
      </div>`;

    box.classList.toggle('cards-grid', over3Mode==='cards');
    if(over3Mode==='table'){
      box.innerHTML=`
        <div class="tbl-wrap">
          <table class="part-tbl">
            <thead>
              <tr>
                <th>Barcode</th>
                <th>A/C Reg</th>
                <th>Description</th>
                <th>Part Number</th>
                <th>Serial Number</th>
                <th>Lokasi</th>
                <th>Removed / Created</th>
                <th>Durasi</th>
                <th>Status</th>
                <th>Discrepancies</th>
              </tr>
            </thead>
            <tbody>
              ${paged.map(p=>`
                <tr class="row-item row-un" data-bc="${esc(p.bc)}">
                  <td><b>${esc(p.bc)}</b></td>
                  <td>${esc(p.ac)||'-'}</td>
                  <td>${esc(p.desc)||'-'}</td>
                  <td>${esc(p.pn)||'-'}</td>
                  <td>${esc(p.sn)||'-'}</td>
                  <td>${esc(p.loc)||'-'}</td>
                  <td style="white-space:nowrap">${esc(fmtDateEn(p._effDate))||'-'}</td>
                  <td><span class="age-pill">${p._age} Hari</span></td>
                  <td>
                    <span class="badge">Un-Serviceable</span>
                    ${p.chk?`<span class="badge ${p.chk==='CHECK-OUT'?'chk-out':(p.chk==='INSTALLED'?'chk-inst':'chk-in')}" style="margin-left:4px">${esc(p.chk)}</span>`:''}
                  </td>
                  <td>${esc(p.disc)||'-'}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>${pgHtml}`;
    }else{
      box.innerHTML=paged.map(p=>`
        <div class="item" data-bc="${esc(p.bc)}">
          <div class=row>
            <b>${esc(p.bc)}</b>
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end">
              <span class="age-pill">${p._age} Hari</span>
              ${p.chk?`<span class="badge ${p.chk==='CHECK-OUT'?'chk-out':(p.chk==='INSTALLED'?'chk-inst':'chk-in')}">${esc(p.chk)}</span>`:''}
              <span class="badge">Un-Serviceable</span>
            </div>
          </div>
          <div>${esc(p.desc)||'-'}</div>
          <small>
            <span>A/C: ${esc(p.ac)||'-'} | PN ${esc(p.pn)||'-'} | Lokasi: ${esc(p.loc)||'-'} | Removed: ${esc(fmtDateEn(p._effDate))||'-'}</span>
            ${p.photo?`<span class="has-photo">${ICO.imageSm}<span>Foto</span></span>`:''}
          </small>
        </div>`).join('')+pgHtml;
    }

    $('#over3PgSel').onchange=e=>{
      pageSize=+e.target.value;
      localStorage.setItem('pageSize',String(pageSize));
      over3Page=1;
      drawOver3();
    };
    $('#over3PgPrev').onclick=()=>{if(over3Page>1){over3Page--;drawOver3();window.scrollTo({top:0,behavior:'smooth'})}};
    $('#over3PgNext').onclick=()=>{if(over3Page<totalPages){over3Page++;drawOver3();window.scrollTo({top:0,behavior:'smooth'})}};
  };

  drawOver3();
  let searchTimer=null;
  $('#qOver3').oninput=()=>{
    clearTimeout(searchTimer);
    searchTimer=setTimeout(()=>{over3Page=1;drawOver3()},120);
  };
  const syncChkChips=()=>{
    $('#fsOver3ChkGroup').querySelectorAll('.fchip').forEach(btn=>{
      const val=btn.dataset.val;
      const active=over3Chk.includes(val);
      btn.classList.toggle('on', active);
      const lbl=btn.querySelector('span').textContent;
      btn.innerHTML=(active?ICO.check:'')+`<span>${esc(lbl)}</span>`;
    });
  };

  $('#fsOver3ChkGroup').onclick=e=>{
    const btn=e.target.closest('.fchip');
    if(!btn)return;
    const val=btn.dataset.val;
    if(over3Chk.includes(val))over3Chk=over3Chk.filter(x=>x!==val);
    else over3Chk.push(val);
    syncChkChips();
    over3Page=1;
    drawOver3();
  };

  $('#fsOver3Loc').onchange=()=>{over3Page=1;drawOver3()};

  $('#over3Cards').onclick=()=>{
    over3Mode='cards';localStorage.setItem('over3Mode','cards');
    $('#over3Cards').classList.add('active');$('#over3Table').classList.remove('active');
    drawOver3();
  };
  $('#over3Table').onclick=()=>{
    over3Mode='table';localStorage.setItem('over3Mode','table');
    $('#over3Table').classList.add('active');$('#over3Cards').classList.remove('active');
    drawOver3();
  };
  $('#rstOver3').onclick=()=>{
    over3Query='';
    over3Chk=[];
    over3Loc='';
    $('#qOver3').value='';
    $('#fsOver3Loc').value='';
    syncChkChips();
    over3Page=1;
    drawOver3();
  };
  $('#rfOver3').onclick=()=>run(async()=>{await load();sumView();toast('Data diperbarui')});
  $('#over3Ls').onclick=e=>{
    const target=e.target.closest('.item, .row-item');
    if(target)detail(target.dataset.bc);
  };

  $('#btnExportOver3').onclick=()=>{
    const filtered=getFiltered();
    if(!filtered.length){
      toast('Tidak ada data Removal > 3 hari yang sesuai filter untuk diexport');
      return;
    }
    const curHangar=getEffectiveHangarScope();
    const labelParts=[
      curHangar!=='ALL' ? getHangarScopeLabel(curHangar).toUpperCase() : '',
      sumAcFilter,
      'REMOVAL > 3 HARI (UNSERVICEABLE)',
      over3Chk.length ? over3Chk.join('+') : '',
      over3Loc,
      over3Query.trim()
    ].filter(Boolean);
    const filterLabel=labelParts.join(' - ').toUpperCase();

    modal(`
      <h3>Export Part Removal &gt; 3 Hari</h3>
      <p style="font-size:13px;color:var(--muted);margin-top:-4px">
        Mengekspor <b>${filtered.length} part</b> sesuai filter aktif (<b>${esc(filterLabel)}</b>) dalam layout Landscape A4.
      </p>
      <label>Pilih Format Dokumen
        <div class="fmt-grid">
          <button type="button" class="ex" id="btnExpOver3Xlsx">${ICO.fileSheet}<span>Excel (.xlsx)</span></button>
          <button type="button" class="p" id="btnExpOver3Pdf">${ICO.filePdf}<span>PDF (.pdf)</span></button>
        </div>
      </label>
    `);
    const triggerOver3Export=fmt=>run(async()=>{
      const res=await api('export',{
        loc:'SELECTED',
        fmt,
        bcs:filtered.map(p=>p.bc),
        label:filterLabel
      });
      downloadBase64File(res.base64,res.fileName,res.mimeType);
      closeM();
      toast('File '+res.fileName+' berhasil diunduh');
    });
    $('#btnExpOver3Xlsx').onclick=()=>triggerOver3Export('xlsx');
    $('#btnExpOver3Pdf').onclick=()=>triggerOver3Export('pdf');
  };
}

function renderScrapView(){
  const curHangar=getEffectiveHangarScope();
  const baseScopeParts=filterBySummaryScope(parts);
  const baseScrap=baseScopeParts.filter(p=>isScrapSt(p.status));

  const locOpts=Array.from(new Set(baseScrap.map(p=>String(p.loc||'').trim().toUpperCase()).filter(Boolean))).sort();
  const ownerOpts=Array.from(new Set(baseScrap.map(p=>String(p.owner||'').trim().toUpperCase()).filter(Boolean))).sort();

  if(scrapLoc && !locOpts.includes(scrapLoc))scrapLoc='';
  if(scrapOwner && !ownerOpts.includes(scrapOwner))scrapOwner='';

  const totScrap=baseScrap.length;
  const totQty=baseScrap.reduce((acc,p)=>acc+(parseInt(String(p.qty||'1').replace(/\D/g,''),10)||1),0);
  const withEvidence=baseScrap.filter(p=>Boolean(p.scphoto)).length;
  const withoutEvidence=totScrap-withEvidence;
  const pctOfScope=baseScopeParts.length?Math.round((totScrap/baseScopeParts.length)*100):0;

  const groupScrapBy=(fn)=>{
    const map=new Map();
    baseScrap.forEach(p=>{
      const k=fn(p)||'TIDAK DIKETAHUI';
      map.set(k,(map.get(k)||0)+1);
    });
    return Array.from(map.entries()).map(([name,cnt])=>({name,cnt})).sort((a,b)=>b.cnt-a.cnt);
  };
  const scrapByAc=groupScrapBy(p=>String(p.ac||'').trim().toUpperCase());
  const scrapByOwner=groupScrapBy(p=>String(p.owner||'').trim().toUpperCase());
  const scrapByLoc=groupScrapBy(p=>String(p.loc||'').trim().toUpperCase());

  $('#sumWrap').innerHTML=`
    <div class="kpi-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:12px">
      <div class="kpi-card scrap">
        <div class="kpi-lbl">Total Scrap/Condemned</div>
        <div class="kpi-val">${totScrap} <small style="font-size:12px;font-weight:600;color:var(--muted)">(${totQty} Qty)</small></div>
        <div class="kpi-sub">${pctOfScope}% dari ${baseScopeParts.length} part (${esc(getHangarScopeLabel(curHangar))}${sumAcFilter?' &bull; '+esc(sumAcFilter):''})</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-lbl">Evidence Foto Tag</div>
        <div class="kpi-val">${withEvidence} <small style="font-size:12px;font-weight:600;color:var(--muted)">/ ${totScrap}</small></div>
        <div class="kpi-sub">${withEvidence} berfoto tag &bull; ${withoutEvidence} tanpa foto</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-lbl">Sebaran A/C &amp; Customer</div>
        <div class="kpi-val">${scrapByAc.length} <small style="font-size:12px;font-weight:600;color:var(--muted)">A/C</small></div>
        <div class="kpi-sub">${scrapByOwner.length} Owner &bull; ${scrapByLoc.length} Lokasi</div>
      </div>
      <div class="kpi-card scrap">
        <div class="kpi-lbl">A/C Terbanyak Scrap</div>
        <div class="kpi-val" style="font-size:17px">${scrapByAc[0]?esc(scrapByAc[0].name):'-'}</div>
        <div class="kpi-sub">${scrapByAc[0]?scrapByAc[0].cnt+' item scrap/condemned':'Belum ada item scrap'}</div>
      </div>
    </div>

    ${totScrap>0 ? `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-bottom:12px">
        <div class="card" style="margin-bottom:0">
          <h4><span>Scrap/Condemned per A/C Reg</span><span style="font-size:10.5px;color:var(--muted);text-transform:none;font-weight:500">Klik untuk filter</span></h4>
          ${scrapByAc.map(g=>{
            const pct=Math.round((g.cnt/totScrap)*100);
            return `
              <div class="sum-row scrap-quick-filter" data-ftype="ac" data-fval="${esc(g.name)}" style="cursor:pointer">
                <div class="sum-head">
                  <span class="sum-name">${esc(g.name)}</span>
                  <div class="sum-pills"><span class="pill-scrap">${g.cnt} SCRAP (${pct}%)</span></div>
                </div>
                <div class="prog-bar" style="background:#fee2e2"><div style="background:var(--red);height:100%;width:${pct}%"></div></div>
              </div>`;
          }).join('')}
        </div>
        <div class="card" style="margin-bottom:0">
          <h4><span>Scrap/Condemned per Owner</span><span style="font-size:10.5px;color:var(--muted);text-transform:none;font-weight:500">Klik untuk filter</span></h4>
          ${scrapByOwner.map(g=>{
            const pct=Math.round((g.cnt/totScrap)*100);
            return `
              <div class="sum-row scrap-quick-filter" data-ftype="owner" data-fval="${esc(g.name)}" style="cursor:pointer">
                <div class="sum-head">
                  <span class="sum-name">${esc(g.name)}</span>
                  <div class="sum-pills"><span class="pill-scrap">${g.cnt} SCRAP (${pct}%)</span></div>
                </div>
                <div class="prog-bar" style="background:#fee2e2"><div style="background:var(--red);height:100%;width:${pct}%"></div></div>
              </div>`;
          }).join('')}
        </div>
      </div>
    ` : ''}

    <div class="card">
      <div class="row">
        <input id="qScrap" placeholder="CARI BARCODE / PN / SN / AUTHORIZED BY / REASON" type="search" value="${esc(scrapQuery)}">
      </div>
      <div class="row" style="flex-wrap:wrap">
        <select id="fsScrapOwner">
          <option value="" ${scrapOwner===''?'selected':''}>Semua Owner</option>
          ${ownerOpts.map(o=>`<option value="${esc(o)}" ${scrapOwner===o?'selected':''}>${esc(o)}</option>`).join('')}
        </select>
        <select id="fsScrapLoc">
          <option value="" ${scrapLoc===''?'selected':''}>Semua Lokasi</option>
          ${locOpts.map(l=>`<option value="${esc(l)}" ${scrapLoc===l?'selected':''}>${esc(l)}</option>`).join('')}
        </select>
      </div>
      <div class="row">
        <button class="d" id="rstScrap" type="button" style="flex:1">${ICO.close}<span>Reset Filter</span></button>
        <button class="s" id="rfScrap" type="button" style="flex:1">${ICO.refresh}<span>Muat ulang</span></button>
      </div>
      <div class="list-meta" style="gap:6px">
        <small id="cntScrap" style="white-space:nowrap"></small>
        <div style="display:flex;align-items:center;gap:6px;margin-left:auto">
          <div class="view-toggle" role="group" aria-label="Mode Tampilan Scrap">
            <button type="button" id="scrapCards" class="${scrapMode==='cards'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.grid}<span>Cards</span></button>
            <button type="button" id="scrapTable" class="${scrapMode==='table'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.table}<span>Tabel</span></button>
          </div>
          <button type="button" class="ex" id="btnExportScrap" title="Export Excel / PDF" style="padding:5px 9px;font-size:11.5px;gap:4px;white-space:nowrap">
            ${ICO.download}<span>Export</span>
          </button>
        </div>
      </div>
    </div>
    <div id="scrapLs"></div>`;

  let scrapPage=1;
  const getFiltered=()=>{
    scrapQuery=$('#qScrap').value;
    scrapOwner=$('#fsScrapOwner').value;
    scrapLoc=$('#fsScrapLoc').value;
    const q=scrapQuery.toLowerCase();
    return baseScrap.filter(p=>
      (!scrapOwner || String(p.owner||'').trim().toUpperCase()===scrapOwner) &&
      (!scrapLoc || String(p.loc||'').trim().toUpperCase()===scrapLoc) &&
      (!q || [p.bc,p.pn,p.sn,p.desc,p.loc,p.ac,p.owner,p.scref,p.scby,p.scdate,p.disc].join(' ').toLowerCase().includes(q))
    );
  };

  const drawScrap=()=>{
    const r=getFiltered();
    const total=r.length;
    const totalPages=Math.max(1,Math.ceil(total/pageSize));
    if(scrapPage>totalPages)scrapPage=totalPages;
    const startIdx=(scrapPage-1)*pageSize;
    const paged=r.slice(startIdx,startIdx+pageSize);

    $('#cntScrap').textContent=total
      ? `${startIdx+1}-${Math.min(startIdx+pageSize,total)} dari ${total} item scrap/condemned`
      : '0 item scrap/condemned';

    const box=$('#scrapLs');
    if(!total){
      box.classList.remove('cards-grid');
      box.innerHTML='<div class="card ctr">Tidak ada item berstatus Scrap/Condemned yang sesuai filter.</div>';
      return;
    }

    const pgHtml=`
      <div class="pg-bar">
        <div class="pg-size">
          <span>Tampilkan</span>
          <select id="scrapPgSel">
            ${[20,50,100].map(n=>`<option value="${n}" ${pageSize===n?'selected':''}>${n}</option>`).join('')}
          </select>
        </div>
        <div class="pg-ctrl">
          <button type="button" class="s" id="scrapPgPrev" ${scrapPage<=1?'disabled':''}>&lsaquo; Prev</button>
          <span class="pg-info">Hal ${scrapPage} / ${totalPages}</span>
          <button type="button" class="s" id="scrapPgNext" ${scrapPage>=totalPages?'disabled':''}>Next &rsaquo;</button>
        </div>
      </div>`;

    box.classList.toggle('cards-grid', scrapMode==='cards');
    if(scrapMode==='table'){
      box.innerHTML=`
        <div class="tbl-wrap">
          <table class="part-tbl">
            <thead>
              <tr>
                <th>Barcode</th>
                <th>A/C Reg</th>
                <th>Owner</th>
                <th>Description</th>
                <th>Part Number</th>
                <th>Serial Number</th>
                <th>Lokasi</th>
                <th>Authorized By (Customer)</th>
                <th>Tgl Approval</th>
                <th>Catatan / Reason</th>
                <th>Evidence</th>
              </tr>
            </thead>
            <tbody>
              ${paged.map(p=>`
                <tr class="row-item row-scrap" data-bc="${esc(p.bc)}">
                  <td><b>${esc(p.bc)}</b></td>
                  <td>${esc(p.ac)||'-'}</td>
                  <td>${esc(p.owner)||'-'}</td>
                  <td>${esc(p.desc)||'-'}</td>
                  <td>${esc(p.pn)||'-'}</td>
                  <td>${esc(p.sn)||'-'}</td>
                  <td>${esc(p.loc)||'-'}</td>
                  <td><b style="color:var(--red-text)">${esc(p.scby)||'-'}</b></td>
                  <td style="white-space:nowrap">${esc(fmtDateEn(p.scdate))||'-'}</td>
                  <td>${esc(p.scref)||'-'}</td>
                  <td>${p.scphoto?'<span class="badge ok" style="font-size:10.5px">Foto Tag</span>':'<span class="badge del" style="font-size:10.5px">-</span>'}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>${pgHtml}`;
    }else{
      box.innerHTML=paged.map(p=>`
        <div class="item scrap" data-bc="${esc(p.bc)}">
          <div class=row>
            <b>${esc(p.bc)}</b>
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end">
              ${p.scphoto?`<span class="badge ok" style="font-size:10.5px">Foto Tag</span>`:''}
              <span class="badge scrap">Scrap/Condemned</span>
            </div>
          </div>
          <div>${esc(p.desc)||'-'}</div>
          <div style="font-size:12px;color:#7f1d1d;background:#fff;border:1px solid #fecaca;border-radius:7px;padding:6px 8px;margin-bottom:6px">
            <b>Authorized By:</b> ${esc(p.scby)||'-'} (${esc(fmtDateEn(p.scdate))||'-'})<br>
            <b>Reason:</b> ${esc(p.scref)||'-'}
          </div>
          <small>
            <span>A/C: ${esc(p.ac)||'-'} | Owner: ${esc(p.owner)||'-'} | PN ${esc(p.pn)||'-'} | Loc: ${esc(p.loc)||'-'}</span>
            ${(p.scphoto||p.photo)?`<span class="has-photo">${ICO.imageSm}<span>Foto</span></span>`:''}
          </small>
        </div>`).join('')+pgHtml;
    }

    $('#scrapPgSel').onchange=e=>{
      pageSize=+e.target.value;
      localStorage.setItem('pageSize',String(pageSize));
      scrapPage=1;
      drawScrap();
    };
    $('#scrapPgPrev').onclick=()=>{if(scrapPage>1){scrapPage--;drawScrap();window.scrollTo({top:0,behavior:'smooth'})}};
    $('#scrapPgNext').onclick=()=>{if(scrapPage<totalPages){scrapPage++;drawScrap();window.scrollTo({top:0,behavior:'smooth'})}};
  };

  drawScrap();
  let searchTimer=null;
  $('#qScrap').oninput=()=>{
    clearTimeout(searchTimer);
    searchTimer=setTimeout(()=>{scrapPage=1;drawScrap()},120);
  };
  $('#fsScrapOwner').onchange=()=>{scrapPage=1;drawScrap()};
  $('#fsScrapLoc').onchange=()=>{scrapPage=1;drawScrap()};

  $('#scrapCards').onclick=()=>{
    scrapMode='cards';localStorage.setItem('scrapMode','cards');
    $('#scrapCards').classList.add('active');$('#scrapTable').classList.remove('active');
    drawScrap();
  };
  $('#scrapTable').onclick=()=>{
    scrapMode='table';localStorage.setItem('scrapMode','table');
    $('#scrapTable').classList.add('active');$('#scrapCards').classList.remove('active');
    drawScrap();
  };
  $('#rstScrap').onclick=()=>{
    scrapQuery='';
    scrapOwner='';
    scrapLoc='';
    $('#qScrap').value='';
    $('#fsScrapOwner').value='';
    $('#fsScrapLoc').value='';
    scrapPage=1;
    drawScrap();
  };
  $('#rfScrap').onclick=()=>run(async()=>{await load();sumView();toast('Data diperbarui')});
  $('#scrapLs').onclick=e=>{
    const target=e.target.closest('.item, .row-item');
    if(target)detail(target.dataset.bc);
  };
  $('#sumWrap').querySelectorAll('.scrap-quick-filter').forEach(el=>{
    el.onclick=()=>{
      const ft=el.dataset.ftype;
      const fv=el.dataset.fval;
      if(ft==='ac' && fv!=='TIDAK DIKETAHUI'){
        sumAcFilter=fv;
        sumView();
        return;
      }else if(ft==='owner' && fv!=='TIDAK DIKETAHUI'){
        scrapOwner=fv;
        $('#fsScrapOwner').value=fv;
      }
      scrapPage=1;
      drawScrap();
      $('#qScrap').scrollIntoView({behavior:'smooth',block:'center'});
    };
  });

  $('#btnExportScrap').onclick=()=>{
    const filtered=getFiltered();
    if(!filtered.length){
      toast('Tidak ada data Scrap/Condemned yang sesuai filter untuk diexport');
      return;
    }
    const labelParts=[
      curHangar!=='ALL' ? getHangarScopeLabel(curHangar).toUpperCase() : '',
      sumAcFilter,
      'SCRAP / CONDEMNED',
      scrapOwner,
      scrapLoc,
      scrapQuery.trim()
    ].filter(Boolean);
    const filterLabel=labelParts.join(' - ').toUpperCase();

    modal(`
      <h3>Export Laporan Part Scrap/Condemned</h3>
      <p style="font-size:13px;color:var(--muted);margin-top:-4px">
        Mengekspor <b>${filtered.length} item scrap/condemned</b> sesuai filter aktif (<b>${esc(filterLabel)}</b>) dalam layout Landscape A4.
      </p>
      <label>Pilih Format Dokumen
        <div class="fmt-grid">
          <button type="button" class="ex" id="btnExpScrapXlsx">${ICO.fileSheet}<span>Excel (.xlsx)</span></button>
          <button type="button" class="p" id="btnExpScrapPdf">${ICO.filePdf}<span>PDF (.pdf)</span></button>
        </div>
      </label>
    `);
    const triggerScrapExport=fmt=>run(async()=>{
      const res=await api('export',{
        loc:'SELECTED',
        fmt,
        bcs:filtered.map(p=>p.bc),
        label:filterLabel
      });
      downloadBase64File(res.base64,res.fileName,res.mimeType);
      closeM();
      toast('File '+res.fileName+' berhasil diunduh');
    });
    $('#btnExpScrapXlsx').onclick=()=>triggerScrapExport('xlsx');
    $('#btnExpScrapPdf').onclick=()=>triggerScrapExport('pdf');
  };
}

function admView(){
  app.classList.toggle('narrow-view', admSub==='users' || admSub==='email');
  app.innerHTML=`
    <div class="sub-tabs cols-3" role="tablist">
      <button type="button" id="tabAdmUsers" class="${admSub==='users'?'active':''}">${ICO.user}<span>Pengguna</span></button>
      <button type="button" id="tabAdmEmail" class="${admSub==='email'?'active':''}">${ICO.download}<span>Auto-Email</span></button>
      <button type="button" id="tabAdmLogs" class="${admSub==='logs'?'active':''}">${ICO.trash}<span>Log Hapus</span></button>
    </div>
    <div id="admWrap"></div>`;

  $('#tabAdmUsers').onclick=()=>{
    if(admSub==='users')return;
    admSub='users';
    admView();
  };
  $('#tabAdmEmail').onclick=()=>{
    if(admSub==='email')return;
    admSub='email';
    admView();
  };
  $('#tabAdmLogs').onclick=()=>{
    if(admSub==='logs')return;
    admSub='logs';
    admView();
  };

  if(admSub==='email'){
    run(async()=>{
      const [cfg, initialLogs] = await Promise.all([
        api('get_email_cfg'),
        api('email_logs').catch(()=>[])
      ]);
      const isSuperAdmin = String((me && me.nip) || '').trim() === '583453';
      let emLogs = Array.isArray(initialLogs) ? initialLogs : [];
      let state = {
        enabled: Boolean(cfg && cfg.enabled),
        hour: (cfg && cfg.hour !== undefined) ? cfg.hour : 7,
        daysMode: (cfg && cfg.daysMode) || 'DAILY',
        to: Array.isArray(cfg && cfg.to) ? [...cfg.to] : [],
        cc: Array.isArray(cfg && cfg.cc) ? [...cfg.cc] : [],
        lastSent: (cfg && cfg.lastSent) || '-'
      };

      $('#admWrap').innerHTML=`
        <div class="card">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px">
            <div>
              <h3 style="margin:0 0 4px">Jadwal Auto-Email Report PIC</h3>
              <small style="color:var(--muted);display:block">Kirim otomatis 4 laporan PDF &amp; Excel (H1/H3 DIRTY &amp; Unserviceable Removal &gt; 3 Hari).</small>
            </div>
            <span id="emLastBadge" class="badge chk-in" style="font-size:11px">Terakhir terkirim: ${esc(state.lastSent)}</span>
          </div>

          <div style="background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:12px">
            <label>Status Jadwal Otomatis
              <select id="emEnabled">
                <option value="false" ${!state.enabled?'selected':''}>NONAKTIF (Mati)</option>
                <option value="true" ${state.enabled?'selected':''}>AKTIF (Kirim Otomatis)</option>
              </select>
            </label>
            <div class="row" style="margin-bottom:0">
              <label style="flex:1;margin-bottom:0">Jam Pengiriman (WIB)
                <select id="emHour">
                  ${Array.from({length:24},(_,h)=>`<option value="${h}" ${+state.hour===h?'selected':''}>${String(h).padStart(2,'0')}:00 - ${String((h+1)%24).padStart(2,'0')}:00 WIB</option>`).join('')}
                </select>
              </label>
              <label style="flex:1;margin-bottom:0">Frekuensi Hari
                <select id="emDays">
                  <option value="DAILY" ${state.daysMode==='DAILY'?'selected':''}>Setiap Hari</option>
                  <option value="WEEKDAYS" ${state.daysMode==='WEEKDAYS'?'selected':''}>Senin - Sabtu</option>
                </select>
              </label>
            </div>
          </div>

          <h4><span>Penerima Email (TO &amp; CC)</span></h4>
          <div class="row">
            <select id="emType" style="flex:0 0 92px;font-weight:700;color:var(--navy)">
              <option value="to">TO :</option>
              <option value="cc">CC :</option>
            </select>
            <input id="emInput" type="email" placeholder="nama@gmf-aeroasia.co.id" autocomplete="off">
            <button type="button" class="s" id="btnAddEm">${ICO.plusSm}<span>Tambah</span></button>
          </div>

          <div style="background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:10px">
            <div style="font-size:11.5px;font-weight:700;color:var(--navy);margin-bottom:6px">Daftar TO (<span id="cntEmTo">0</span>)</div>
            <div id="listEmTo" style="display:flex;flex-wrap:wrap;gap:6px"></div>
          </div>

          <div style="background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:14px">
            <div style="font-size:11.5px;font-weight:700;color:var(--muted);margin-bottom:6px">Daftar CC (<span id="cntEmCc">0</span>)</div>
            <div id="listEmCc" style="display:flex;flex-wrap:wrap;gap:6px"></div>
          </div>

          ${isSuperAdmin ? `
            <div class="row" style="margin-bottom:8px">
              <button type="button" class="s" id="btnTestEmSelf" style="width:100%;background:#f0fdf4;color:#15803d;border-color:#bbf7d0">
                <span>Test Kirim Sekarang (ryandhika.putra@gmf-aeroasia.co.id)</span>
              </button>
            </div>
          ` : ''}

          <div class="row" style="margin-bottom:0">
            <button type="button" class="s" id="btnSendEmNow" style="flex:1;background:#fff7ed;color:#c2410c;border-color:#fed7aa">
              <span>Kirim Sekarang</span>
            </button>
            <button type="button" class="p" id="btnSaveEm" style="flex:1;padding:10px 14px">
              ${ICO.check}<span>Simpan Jadwal</span>
            </button>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
            <h4 style="margin:0"><span>Log Aktivitas Auto-Email (<span id="cntEmLogs">${emLogs.length}</span>)</span></h4>
            <button type="button" class="s" id="rfEmLogs" style="padding:5px 9px;font-size:11.5px">${ICO.refresh}<span>Muat ulang</span></button>
          </div>
          <div id="emLogBox"></div>
        </div>`;

      const renderEmailLogs=()=>{
        $('#cntEmLogs').textContent=emLogs.length;
        const box=$('#emLogBox');
        if(!emLogs.length){
          box.innerHTML='<small style="color:var(--muted)">Belum ada riwayat eksekusi Auto-Email.</small>';
          return;
        }
        const sliceLogs=emLogs.slice(0,30);
        box.innerHTML=`
          <div class="tbl-wrap" style="max-height:320px;overflow:auto">
            <table class="part-tbl" style="min-width:560px;font-size:11.5px">
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>Aksi</th>
                  <th>Eksekutor</th>
                  <th>Jadwal</th>
                  <th>Keterangan</th>
                </tr>
              </thead>
              <tbody>
                ${sliceLogs.map(l=>{
                  const isSend=/KIRIM/i.test(l.action);
                  const isTest=/TEST/i.test(l.action);
                  const badgeCls=isTest?'chk-in':(isSend?'ok':'chk-avail');
                  return `
                    <tr>
                      <td style="white-space:nowrap">${esc(l.ts)}</td>
                      <td><span class="badge ${badgeCls}" style="font-size:10.5px">${esc(l.action)}</span></td>
                      <td><b>${esc(l.by)}</b></td>
                      <td style="white-space:nowrap">${esc(l.status)} &bull; ${esc(l.hour)}</td>
                      <td>${esc(l.detail)}</td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          ${emLogs.length>30?`<small style="display:block;margin-top:6px;color:var(--muted)">Menampilkan 30 log terbaru dari ${emLogs.length} total log (seluruh riwayat tersimpan di sheet <b>AutoEmail_Logs</b>).</small>`:''}`;
      };

      const refreshLogs=async()=>{
        try{
          const latest=await api('email_logs');
          if(Array.isArray(latest)){
            emLogs=latest;
            renderEmailLogs();
          }
        }catch(e){}
      };

      renderEmailLogs();
      $('#rfEmLogs').onclick=()=>run(refreshLogs);

      const renderBadges=()=>{
        $('#cntEmTo').textContent=state.to.length;
        $('#cntEmCc').textContent=state.cc.length;
        $('#listEmTo').innerHTML=state.to.length
          ? state.to.map((em,i)=>`<span class="email-badge"><span>${esc(em)}</span><button type="button" data-t="to" data-i="${i}" aria-label="Hapus">&times;</button></span>`).join('')
          : '<small style="color:var(--muted)">Belum ada email TO</small>';
        $('#listEmCc').innerHTML=state.cc.length
          ? state.cc.map((em,i)=>`<span class="email-badge cc"><span>${esc(em)}</span><button type="button" data-t="cc" data-i="${i}" aria-label="Hapus">&times;</button></span>`).join('')
          : '<small style="color:var(--muted)">Belum ada email CC</small>';
      };
      renderBadges();

      const addEmail=()=>{
        const type=$('#emType').value==='cc'?'cc':'to';
        const val=$('#emInput').value.trim().toLowerCase();
        if(!val){toast('Masukkan alamat email terlebih dahulu','error');return}
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)){toast('Format alamat email tidak valid','error');return}
        if(state.to.includes(val)||state.cc.includes(val)){toast('Email sudah ada di daftar TO atau CC','error');return}
        state[type].push(val);
        $('#emInput').value='';
        renderBadges();
      };
      $('#btnAddEm').onclick=addEmail;
      $('#emInput').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addEmail()}};

      $('#admWrap').onclick=e=>{
        const rm=e.target.closest('button[data-t][data-i]');
        if(!rm)return;
        state[rm.dataset.t].splice(+rm.dataset.i,1);
        renderBadges();
      };

      $('#btnSaveEm').onclick=()=>run(async()=>{
        const enabled=$('#emEnabled').value==='true';
        const hour=parseInt($('#emHour').value,10);
        const daysMode=$('#emDays').value;
        if(enabled && state.to.length===0){
          throw new Error('Minimal masukkan 1 email pada daftar TO sebelum mengaktifkan jadwal');
        }
        const saved=await api('save_email_cfg',{enabled,hour,daysMode,to:state.to,cc:state.cc});
        state={...state,...saved};
        renderBadges();
        await refreshLogs();
        toast(enabled?'Jadwal auto-email aktif & tersimpan':'Pengaturan auto-email disimpan');
      });

      if($('#btnTestEmSelf')){
        $('#btnTestEmSelf').onclick=async()=>{
          const targetTest='ryandhika.putra@gmf-aeroasia.co.id';
          const ok=await askConfirm({
            title:'Test Kirim ke Email Pribadi?',
            msg:'Laporan (PDF & Excel) hanya akan dikirim ke '+targetTest+' tanpa mengubah daftar TO/CC yang sudah tersimpan. Lanjutkan?',
            okText:'Ya, Kirim Test'
          });
          if(!ok)return;
          run(async()=>{
            const res=await api('send_email_test',{email:targetTest});
            await refreshLogs();
            toast('Test email terkirim ke '+targetTest+' ('+(res.attachedCount||0)+' file terlampir)');
          });
        };
      }

      $('#btnSendEmNow').onclick=async()=>{
        if(state.to.length===0){
          toast('Tambahkan minimal 1 email TO terlebih dahulu','error');
          return;
        }
        const ok=await askConfirm({
          title:'Kirim Email Laporan Sekarang?',
          msg:'Sistem akan membuat 4 laporan (PDF & Excel) dan mengirimkannya langsung ke '+state.to.length+' TO dan '+state.cc.length+' CC. Lanjutkan?',
          okText:'Ya, Kirim Sekarang'
        });
        if(!ok)return;
        run(async()=>{
          await api('save_email_cfg',{
            enabled:$('#emEnabled').value==='true',
            hour:parseInt($('#emHour').value,10),
            daysMode:$('#emDays').value,
            to:state.to,
            cc:state.cc,
            _skipLog:true
          });
          const res=await api('send_email_now');
          $('#emLastBadge').textContent='Terakhir terkirim: '+(res.lastSent||'-');
          await refreshLogs();
          toast('Email berhasil dikirim ('+(res.attachedCount||0)+' file terlampir)');
        });
      };
    });
    return;
  }

  if(admSub==='users'){
    run(async()=>{
      const us=await api('users');
      const roleLabels={
        'user':'View Only',
        'pic-h1':'PIC H1',
        'pic-h3':'PIC H3',
        'pic':'PIC All',
        'admin':'Admin'
      };
      const roleClasses={
        'user':'role-user',
        'pic-h1':'role-pic-h1',
        'pic-h3':'role-pic-h3',
        'pic':'role-pic',
        'admin':'role-admin'
      };
      const roleOrder={'admin':0,'pic-h1':1,'pic-h3':2,'pic':3,'user':4};
      const sortedUs=[...us].sort((a,b)=>{
        const stA=String(a.s||a.st||'').trim().toLowerCase();
        const stB=String(b.s||b.st||'').trim().toLowerCase();
        const pendA=stA!=='active' && stA!=='off';
        const pendB=stB!=='active' && stB!=='off';
        if(pendA!==pendB)return pendA?-1:1;
        const ra=roleOrder[a.r]??9, rb=roleOrder[b.r]??9;
        if(ra!==rb)return ra-rb;
        return String(a.n||'').localeCompare(String(b.n||''));
      });
      $('#admWrap').innerHTML=`
        <div class=card>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px">
            <h3 style="margin:0">Kelola Pengguna (${us.length})</h3>
            <button type="button" class="s" id="rfAdmUsers" style="padding:6px 10px;font-size:12px">${ICO.refresh}<span>Muat ulang</span></button>
          </div>
          ${sortedUs.map(u=>{
            const rLabel=roleLabels[u.r]||u.r;
            const rCls=roleClasses[u.r]||'role-user';
            const rawSt=String(u.s||u.st||'pending').trim();
            const stClean=rawSt.toLowerCase();
            const isPending=stClean!=='active' && stClean!=='off';
            return `
            <div class="u ${isPending?'u-pending':''}">
              <div class="u-info">
                <div class="u-name">${esc(u.n)} (${esc(u.nip)})</div>
                <div class="u-meta">
                  <span class="role-badge ${rCls}">${esc(rLabel)}</span>
                  <span style="${isPending?'color:var(--red-text);font-weight:700':''}">&bull; ${esc(rawSt)}</span>
                </div>
              </div>
              <div class="a">
                ${isPending
                  ? `<button type="button" class="ex" data-a=approve data-nip="${esc(u.nip)}">${ICO.userCheck}<span>Setujui</span></button>
                     <button type="button" class="d" data-a=reject data-nip="${esc(u.nip)}">${ICO.userX}<span>Tolak</span></button>`
                  : `<select class="role-sel ${rCls}" data-nip="${esc(u.nip)}" aria-label="Ubah role ${esc(u.n)}">
                       <option value="user" ${u.r==='user'?'selected':''}>View Only</option>
                       <option value="pic-h1" ${u.r==='pic-h1'?'selected':''}>PIC H1</option>
                       <option value="pic-h3" ${u.r==='pic-h3'?'selected':''}>PIC H3</option>
                       <option value="pic" ${u.r==='pic'?'selected':''}>PIC All</option>
                       <option value="admin" ${u.r==='admin'?'selected':''}>Admin</option>
                     </select>
                     <button type="button" class="s" data-a=reset data-nip="${esc(u.nip)}">${ICO.key}<span>Reset PW</span></button>
                     <button type="button" class="d" data-a=deluser data-nip="${esc(u.nip)}" data-name="${esc(u.n)}" title="Hapus User">${ICO.trash}</button>`
                }
              </div>
            </div>`;
          }).join('')}
        </div>`;

      $('#rfAdmUsers').onclick=()=>admView();
      $('#admWrap').onchange=e=>{
        const sel=e.target.closest('.role-sel');
        if(!sel)return;
        const nip=sel.dataset.nip;
        const newRole=sel.value;
        run(async()=>{
          await api('setrole',{nip,role:newRole});
          toast('Role '+nip+' diubah menjadi '+(roleLabels[newRole]||newRole));
          admView();
        });
      };
      $('#admWrap').onclick=async e=>{
        const b=e.target.closest('button[data-a]');if(!b)return;
        const {a,nip,name}=b.dataset;
        if(a==='approve'){
          const ok=await askConfirm({
            title:'Setujui Pendaftaran',
            msg:'Setujui akun '+nip+' sebagai pengguna aktif?',
            okText:'Ya, Setujui'
          });
          if(!ok)return;
          run(async()=>{await api('approve',{nip});toast('Akun '+nip+' disetujui');admView()});
          return;
        }
        if(a==='reject'){
          const ok=await askConfirm({
            title:'Tolak Pendaftaran',
            msg:'Tolak dan hapus pengajuan akun '+nip+'?',
            okText:'Ya, Tolak',
            danger:true
          });
          if(!ok)return;
          run(async()=>{await api('reject',{nip});toast('Pengajuan '+nip+' ditolak');admView()});
          return;
        }
        if(a==='deluser'){
          const ok=await askConfirm({
            title:'Hapus Akun Pengguna',
            msg:'Yakin ingin menghapus akun '+(name||'')+' ('+nip+') secara permanen?',
            okText:'Ya, Hapus Akun',
            danger:true
          });
          if(!ok)return;
          run(async()=>{await api('deluser',{nip});toast('Akun '+nip+' dihapus');admView()});
          return;
        }
        if(a==='reset'){
          const pw=await askPrompt({
            title:'Reset Password ('+nip+')',
            msg:'Masukkan password sementara baru (minimal 8 karakter, kombinasi huruf dan karakter spesial).',
            label:'Password Sementara',
            placeholder:'Contoh: Gmf@2026!',
            okText:'Simpan Password'
          });
          if(!pw)return;
          run(async()=>{await api('resetpw',{nip,pw});toast('Password berhasil direset')});
        }
      };
    });
  }else{
    run(async()=>{
      const logs=await api('dellogs');
      $('#admWrap').innerHTML=`
        <div class=card>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
            <h3 style="margin:0">Riwayat Penghapusan Part (${logs.length})</h3>
            <div style="display:flex;align-items:center;gap:6px">
              <div class="view-toggle" role="group" aria-label="Mode Tampilan Log">
                <button type="button" id="logModeCards" class="${logMode==='cards'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.grid}<span>Cards</span></button>
                <button type="button" id="logModeTable" class="${logMode==='table'?'active':''}" style="padding:5px 8px;font-size:11.5px;gap:4px">${ICO.table}<span>Tabel</span></button>
              </div>
              <button type="button" class="s" id="rfAdmLogs" title="Muat Ulang" style="padding:6px 10px;font-size:12px">${ICO.refresh}</button>
            </div>
          </div>
          <div class="row" style="margin-bottom:6px">
            <input id="qLog" type="search" placeholder="CARI BARCODE / PN / SN / ALASAN / PENGHAPUS" value="${esc(logQuery)}">
          </div>
          <small id="cntLog" style="display:block;font-size:12px;font-weight:600;color:var(--muted)"></small>
        </div>
        <div id="logList"></div>`;

      let logPage=1;
      const openDeletedDetail=(l)=>{
        const p=l.snapshot||{};
        let tl=Array.isArray(l.history)?l.history:[];
        if(!tl.length && l.tracksJson){
          try{tl=JSON.parse(l.tracksJson||'[]')}catch(e){}
        }
        const statusVal=p.status||l.lastStatus||l.status||'Unserviceable';
        const delByVal=l.by||l.delBy||'-';
        const delAtVal=l.ts||l.delAt||'';

        modal(`
          <h3>${esc(l.bc)}</h3>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px">
            <span class="badge del">DELETED</span>
            <span class="badge ${getStatusBadgeCls(statusVal)}">${getStatusLabel(statusVal)}</span>
          </div>
          <div style="background:#fef2f2;border:1px solid #fecaca;border-left:4px solid var(--red);border-radius:9px;padding:10px 12px;margin-bottom:12px;font-size:13px">
            <div style="font-weight:700;color:var(--red-text);margin-bottom:3px">Informasi Penghapusan</div>
            <div><b>Reason Deletion:</b> ${esc(l.reason)||'-'}</div>
            <small style="color:#7f1d1d;display:block;margin-top:3px">Dihapus oleh <b>${esc(delByVal)}</b> pada ${esc(fmtDateEn(delAtVal,true))}</small>
          </div>
          ${p.photo?`<div class="detail-photo" id="zoomDelPhoto"><img src="${esc(p.photo)}" alt="Foto Part ${esc(l.bc)}"></div>`:''}
          <h4>Riwayat pergerakan terakhir</h4>
          <div class=tl>${tl.map(t=>`<div><b>${esc(t.loc)||'-'}</b> (${esc(formatTrackStatus(t.st))})<small>${esc(fmtDateEn(t.ts,true))} oleh ${esc(t.by)}${t.note?' | '+esc(t.note):''}</small></div>`).join('')||'<small>Belum ada riwayat pergerakan</small>'}</div>
          <h4>Data part saat dihapus</h4>
          ${Object.keys(p).length
            ? S.map(([,fs])=>fs.filter(([k])=>p[k])).filter(a=>a.length).map(fs=>`<dl>${fs.map(([k,lbl])=>`<dt>${lbl}</dt><dd>${esc((k==='rdate'||k==='ddate')?fmtDateEn(p[k]):p[k])}</dd>`).join('')}</dl>`).join('')
            : `<dl>
                <dt>A/C REG / NHA (1)</dt><dd>${esc(l.ac)||'-'}</dd>
                <dt>Description (3)</dt><dd>${esc(l.desc)||'-'}</dd>
                <dt>Part Number (4)</dt><dd>${esc(l.pn)||'-'}</dd>
                <dt>Serial Number (5)</dt><dd>${esc(l.sn)||'-'}</dd>
                <dt>Lokasi Terakhir</dt><dd>${esc(l.loc)||'-'}</dd>
              </dl>`
          }
          ${p.cby?`<small>Dibuat ${esc(p.cby)} ${esc(fmtDateEn(p.cat,true))}${p.uby?'; diubah '+esc(p.uby)+' '+esc(fmtDateEn(p.uat,true)):''}</small>`:''}
        `);
        if($('#zoomDelPhoto'))$('#zoomDelPhoto').onclick=()=>window.open(p.photo,'_blank');
      };

      const drawLogs=()=>{
        logQuery=$('#qLog').value;
        const q=logQuery.toLowerCase();
        const filtered=logs.filter(l=>!q || [l.bc,l.pn,l.sn,l.desc,l.ac,l.loc,l.reason,l.by||l.delBy,l.ts||l.delAt].join(' ').toLowerCase().includes(q));
        const total=filtered.length;
        const totalPages=Math.max(1,Math.ceil(total/pageSize));
        if(logPage>totalPages)logPage=totalPages;
        const startIdx=(logPage-1)*pageSize;
        const paged=filtered.slice(startIdx,startIdx+pageSize);

        $('#cntLog').textContent=total
          ? `${startIdx+1}-${Math.min(startIdx+pageSize,total)} dari ${total} log penghapusan`
          : '0 log penghapusan';

        const box=$('#logList');
        if(!total){
          box.classList.remove('cards-grid');
          box.innerHTML='<div class="card ctr"><small style="color:var(--muted)">Belum ada riwayat penghapusan data.</small></div>';
          return;
        }

        const pgHtml=`
          <div class="pg-bar">
            <div class="pg-size">
              <span>Tampilkan</span>
              <select id="logPgSel">
                ${[20,50,100].map(n=>`<option value="${n}" ${pageSize===n?'selected':''}>${n}</option>`).join('')}
              </select>
            </div>
            <div class="pg-ctrl">
              <button type="button" class="s" id="logPgPrev" ${logPage<=1?'disabled':''}>&lsaquo; Prev</button>
              <span class="pg-info">Hal ${logPage} / ${totalPages}</span>
              <button type="button" class="s" id="logPgNext" ${logPage>=totalPages?'disabled':''}>Next &rsaquo;</button>
            </div>
          </div>`;

        box.classList.toggle('cards-grid', logMode==='cards');
        if(logMode==='table'){
          box.innerHTML=`
            <div class="tbl-wrap">
              <table class="part-tbl">
                <thead>
                  <tr>
                    <th>Waktu Hapus</th>
                    <th>Barcode</th>
                    <th>A/C Reg</th>
                    <th>Description</th>
                    <th>PN / SN</th>
                    <th>Lokasi Terakhir</th>
                    <th>Dihapus Oleh</th>
                    <th>Reason Deletion</th>
                  </tr>
                </thead>
                <tbody>
                  ${paged.map((l,idx)=>`
                    <tr class="row-item row-un" data-idx="${startIdx+idx}">
                      <td style="white-space:nowrap">${esc(fmtDateEn(l.ts||l.delAt,true))}</td>
                      <td><b>${esc(l.bc)}</b></td>
                      <td>${esc(l.ac)||'-'}</td>
                      <td>${esc(l.desc)||'-'}</td>
                      <td>${esc(l.pn)||'-'} / ${esc(l.sn)||'-'}</td>
                      <td>${esc(l.loc)||'-'}</td>
                      <td>${esc(l.by||l.delBy||'-')}</td>
                      <td style="color:var(--red-text);font-weight:600">${esc(l.reason)||'-'}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>${pgHtml}`;
        }else{
          box.innerHTML=paged.map((l,idx)=>`
            <div class="log-item" data-idx="${startIdx+idx}">
              <div class="top">
                <b>${esc(l.bc)} &mdash; ${esc(l.desc)||'-'}</b>
                <span class="badge del">DELETED</span>
              </div>
              <small><b>PN:</b> ${esc(l.pn)||'-'} | <b>SN:</b> ${esc(l.sn)||'-'} | <b>Lokasi Terakhir:</b> ${esc(l.loc)||'-'}</small>
              <small style="color:var(--red-text);font-weight:600;margin-top:3px">Alasan: ${esc(l.reason)||'-'}</small>
              <small style="margin-top:2px">Dihapus oleh: <b>${esc(l.by||l.delBy||'-')}</b> pada ${esc(fmtDateEn(l.ts||l.delAt,true))}</small>
            </div>`).join('')+pgHtml;
        }

        box.onclick=e=>{
          const el=e.target.closest('[data-idx]');
          if(el)openDeletedDetail(filtered[+el.dataset.idx]);
        };
        $('#logPgSel').onchange=e=>{
          pageSize=+e.target.value;
          localStorage.setItem('pageSize',String(pageSize));
          logPage=1;
          drawLogs();
        };
        $('#logPgPrev').onclick=()=>{if(logPage>1){logPage--;drawLogs();window.scrollTo({top:0,behavior:'smooth'})}};
        $('#logPgNext').onclick=()=>{if(logPage<totalPages){logPage++;drawLogs();window.scrollTo({top:0,behavior:'smooth'})}};
      };

      drawLogs();
      let logSearchTimer=null;
      $('#qLog').oninput=()=>{
        clearTimeout(logSearchTimer);
        logSearchTimer=setTimeout(()=>{logPage=1;drawLogs()},120);
      };
      $('#logModeCards').onclick=()=>{
        logMode='cards';localStorage.setItem('logMode','cards');
        $('#logModeCards').classList.add('active');$('#logModeTable').classList.remove('active');
        drawLogs();
      };
      $('#logModeTable').onclick=()=>{
        logMode='table';localStorage.setItem('logMode','table');
        $('#logModeTable').classList.add('active');$('#logModeCards').classList.remove('active');
        drawLogs();
      };
      $('#rfAdmLogs').onclick=()=>admView();
    });
  }
}

// ---- Auto refresh agar input dari user lain langsung terlihat ----
const SYNC_MS=30000;
let isSaving=false,isSyncing=false,lastSync=0;
async function syncData(){
  if(!tok || !me || isSaving || isSyncing || document.hidden)return;
  isSyncing=true;
  lastSync=Date.now();
  try{
    const before=JSON.stringify(parts);
    await load();
    if(isSaving)return;
    const idle=!$('#md') && !$('#subMd') && !$('#bz').classList.contains('on');
    if(!idle)return;
    if(view==='in' && !edit){
      const el=$('#f_bc');
      const code=el?normalizeBarcode(el.value):'';
      const found=code && parts.find(r=>r.bc===code);
      // tanpa await: pop up yang belum ditutup tidak boleh menghentikan refresh berikutnya
      if(found)openExisting(code,found);
      return;
    }
    // gambar ulang daftar hanya bila data berubah dan user tidak sedang mengetik atau memilih
    const busy=app.querySelector('input[type=checkbox]:checked') || /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName);
    if(view==='list' && !busy && JSON.stringify(parts)!==before){
      const y=window.scrollY;listView();window.scrollTo(0,y);
    }
  }catch(e){
    // gagal refresh (sinyal lemah) diabaikan, dicoba lagi pada putaran berikutnya
  }finally{
    isSyncing=false;
  }
}
setInterval(syncData,SYNC_MS);
document.addEventListener('visibilitychange',()=>{if(!document.hidden && Date.now()-lastSync>3000)syncData()});

(async()=>{hdr();if(!tok||!me){authView();return}go('list');await run(load);go('list')})();
