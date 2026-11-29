/* State, storage, pesticide identity matching, waiting-period logic */

const $=s=>document.querySelector(s);
const ls={get(k){
  try{
    return localStorage.getItem(k)
  }catch(e){
    return null
  }
},set(k,v){
  try{
    localStorage.setItem(k,v)
  }catch(e){}
}
};
let DATA={meta:{},pesticides:[]},dataErr=false;
let lang=ls.get('ksai.lang')||'pa',tab='home',diary=[],armed=null,chk=null;
if(!{pa:1,hi:1,en:1}[lang])lang='pa';
try{
  diary=JSON.parse(ls.get('ksai.diary')||'[]')
}catch(e){
  diary=[]
}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date());
const addDays=(s,n)=>{
  const d=new Date(s+'T00:00:00');
  d.setDate(d.getDate()+n);
  return iso(d)
};
const diffDays=(a,b)=>Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5);
const fmt=s=>new Date(s+'T00:00:00').toLocaleDateString(LOC[lang],{day:'numeric',month:'short',year:'numeric'});
const matchCrop=s=>CROPS.find(c=>c.k.some(k=>s.toLowerCase().includes(k.toLowerCase())));
const cn=e=>{
  const c=CROPS.find(x=>x.id===e.crop);
  return c?c[lang]:(e.crop==='other'?e.cropLabel:'')
};
const norm=s=>String(s||'').toLowerCase().replace(/[\s\-_.,]+/g,'');
const idOK=p=>p&&p.identity_verified===true&&!!p.name_en&&!!p.active_ingredient&&!!p.formulation;
/* exact full-name match only; never guess identity */
function findPest(q){
  q=norm(q);
  if(!q)return null;
  return DATA.pesticides.find(p=>idOK(p)&&[p.name_en,p.phon_pa,p.phon_hi].some(n=>n&&norm(n)===q))||null
}
const ph=p=>lang==='pa'?p.phon_pa:lang==='hi'?p.phon_hi:'';
const spk=s=>`<button class="spk" data-s="${esc(s)}" onclick="hear(this.dataset.s)" aria-label="hear">🔊</button>`;
const nameH=p=>`<b>${esc(p.name_en)}</b>${ph(p)?` <span class="ph">${esc(ph(p))}</span>`:''}${spk(p.name_en)}`;
const idCard=p=>`<div class="al idc"><p>${t('prod')}: ${nameH(p)}</p><p>${t('ai')}: <b>${esc(p.active_ingredient)}</b></p><p>${t('form')}: <b>${esc(p.formulation)}</b></p></div>`;
function hear(s,l){
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(s);
    u.lang=l||'en-IN';
    u.onstart=()=>document.body.classList.add('talk');
    u.onend=u.onerror=()=>document.body.classList.remove('talk');
    speechSynthesis.speak(u)
  }catch(e){}
}
function verify(p,crop){
  if(!idOK(p))return{s:'nopest'};
  const c=p.crops&&p.crops[crop];
  if(!c||c.verified!==true||!Number.isInteger(c.waiting_days))return{s:'unverified'};
  return{s:'ok',days:c.waiting_days}
}
function alertOf(e){
  const p=DATA.pesticides.find(x=>x.id===e.pestId);
  if(!p)return{lv:'id'};
  const v=verify(p,e.crop);
  if(v.s!=='ok'||!e.date)return{lv:'unk'};
  const safe=addDays(e.date,v.days),left=diffDays(today(),safe);
  return{lv:left>0?'wait':'safe',days:v.days,safe,left}
}
