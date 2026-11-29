/* Screens, voice flow, pesticide check, demo player and app start */

function alertHTML(a){
  if(a.lv==='id')return `<div class="al unk"><b>⚠ ${t('unkT')}</b><p>${t('idUnk')}</p></div>`;
  if(a.lv==='unk')return `<div class="al unk"><b>⚠ ${t('unkT')}</b><p>${t('unkM')}</p></div>`;
  if(a.lv==='wait')return `<div class="al bad"><b>⛔ ${t('waitT')}</b><p>${t('waitM')(fmt(a.safe),a.left)}</p><div class="bar"><i style="width:${Math.min(100,Math.max(4,Math.round((a.days-a.left)/a.days*100)))}%"></i></div><small>${t('basis')(a.days)}</small></div>`;
  return `<div class="al ok"><b>✔ ${t('safeT')}</b><p>${t('safeM')}</p><small>${t('basis')(a.days)}</small></div>`
}
const R=(i,l,v)=>`<p>${i} <small>${l}</small><br>${v?v:`<span class="un">${t('uncf')}</span>`}</p>`;
function entryCard(e,del){
  const a=alertOf(e);
  const p=DATA.pesticides.find(x=>x.id===e.pestId);
  const pest=p?nameH(p)+`<br><small>${esc(p.active_ingredient)} · ${esc(p.formulation)}</small>`:(e.pestText?esc(e.pestText)+spk(e.pestText)+` <span class="un">${t('uncf')}</span>`:'');
  return `<div class="card lv-${a.lv}"><div class="eh"><div class="cimg">${cropArt(e.crop)}</div><div class="who"><b>${esc(cn(e))||`<span class="un">${t('uncf')}</span>`}</b><br><span class="demo">${DEMO_TAG}</span></div>${a.lv==='wait'?`<div class="cd"><b>${a.left}</b><small>${t('daysLeft')}</small></div>`:''}</div>${R('💊',t('pestL'),pest)}${R('📅',t('date'),e.date?fmt(e.date):'')}${R('📍',t('area'),esc(e.area))}${R('🧪',t('qty'),esc(e.qty))}${e.symptoms?R('🌿',t('sym'),esc(e.symptoms)):''}${alertHTML(a)}${del?`<button class="del" onclick="del(${e.id})">${armed===e.id?t('sure'):t('del')}</button>`:''}</div>`
}
const saveD=()=>ls.set('ksai.diary',JSON.stringify(diary));
const cropArt=id=>ART.crops[id]||ART.crops.other;
/* Home banner: field scene with the farmer greeting */
function hero(){
  return `<section class="hero"><div class="scene">${ART.scene}</div><div class="hbub"><b>${t('greet')}</b>${t('heroSub')}</div><div class="farmer">${ART.farmer}</div></section>`
}
/* Crop -> spray -> wait -> harvest cycle */
function flowStrip(){
  const st=[['🌱','f1'],['💊','f2'],['⏳','f3'],['🧺','f4']];
  return `<div class="flow">${st.map(x=>`<div><span>${x[0]}</span>${t(x[1])}</div>`).join('<i>›</i>')}</div>`
}
/* One tile per crop, ring colour = most urgent harvest status for that crop */
function fieldStrip(){
  const ids=[...new Set(diary.map(e=>e.crop||'other'))];
  if(!ids.length)return '';
  const rank={wait:3,id:2,unk:2,safe:1};
  return `<h2>${t('myCrops')}</h2><div class="fields">`+ids.map(id=>{
    const es=diary.filter(e=>(e.crop||'other')===id);
    const worst=es.map(alertOf).sort((x,y)=>rank[y.lv]-rank[x.lv])[0].lv;
    const cls=worst==='wait'?'bad':worst==='safe'?'ok':'unk';
    const c=CROPS.find(x=>x.id===id);
    return `<div class="fld ${cls}">${cropArt(id)}<b>${c?c[lang]:t('other')}</b><small>${es.length} ${t('sprays')}</small></div>`
  }).join('')+'</div>'
}
function home(){
  const al=diary.map(alertOf);
  const n=l=>al.filter(a=>a.lv===l).length;
  return `${hero()}${flowStrip()}<div class="tiles"><div class="tile"><b>${diary.length}</b>${t('sprays')}</div><div class="tile bad"><b>${n('wait')}</b>${t('active')}</div><div class="tile unk"><b>${n('unk')+n('id')}</b>${t('unver')}</div></div><button class="btn" onclick="go('voice')">🎤 ${t('rec')}</button>${fieldStrip()}<h2>${t('history')}</h2>`+(diary.length?diary.slice(0,20).map(e=>entryCard(e)).join(''):`<p>${t('empty')}</p>`)+`<p class="hint">${t('foot')}</p>`
}
function diaryS(){
  return `<button class="btn" onclick="go('voice')">🎤 ${t('rec')}</button><h2>${t('all')}</h2>${diary.length?diary.map(e=>entryCard(e,1)).join(''):`<p>${t('empty')}</p>`}`
}
/* ---- voice flow: answers become a record automatically ---- */
const STEPS=['crop','symptoms','pest','area','qty','date'];
let flow={i:0,d:{},log:[],done:null,err:'',pend:null};
const ask=()=>t('q_'+STEPS[flow.i]);
function resetFlow(){
  flow={i:0,d:{},log:[],done:null,err:'',pend:null};
  render()
}
function next(){
  if(flow.i<STEPS.length-1)flow.i++;
  else{
    const e=Object.assign({id:Date.now()},flow.d);
    diary.unshift(e);
    saveD();
    flow.done=e
  }
  render()
}
function answer(txt,skip){
  txt=(txt||'').trim();
  if(!skip&&!txt)return;
  flow.err='';
  const st=STEPS[flow.i],item={q:ask(),a:skip?'—':txt};
  if(!skip){
    if(st==='crop'){
      const c=matchCrop(txt);
      flow.d.crop=c?c.id:'other';
      flow.d.cropLabel=txt
    }
    else if(st==='symptoms')flow.d.symptoms=txt;
    else if(st==='pest'){
      flow.d.pestText=txt;
      const p=findPest(txt);
      if(p){
        flow.pend=p;
        flow.log.push(item);
        return render()
      }
      item.note=t('notfound')
    }
    else if(st==='area')flow.d.area=txt;
    else if(st==='qty')flow.d.qty=txt;
    else{
      const m=txt.match(/\d{4}-\d{2}-\d{2}/);
      const dt=m?m[0]:(/today|ਅੱਜ|आज/i.test(txt)?today():null);
      if(!dt){
        flow.err=t('badDate');
        return render()
      }
      flow.d.date=dt
    }
  }
  flow.log.push(item);
  next()
}
function confirmPest(ok){
  const p=flow.pend;
  flow.pend=null;
  const last=flow.log[flow.log.length-1];
  if(ok){
    flow.d.pestId=p.id;
    flow.d.pestText=p.name_en;
    last.note=t('idOk')
  }else last.note=t('uncf');
  next()
}
function voice(){
  if(flow.done)return `<div class="card pop"><div class="ask"><div class="fav">${ART.farmer}</div><div class="bub"><h2>${t('saved')}</h2></div></div></div>${entryCard(flow.done)}<button class="btn" onclick="resetFlow()">${t('newChat')}</button><button class="btn sec" onclick="go('home')">${t('n_home')}</button>`;
  if(flow.pend)return `<div class="card"><div class="q">${t('idQ')}</div>${idCard(flow.pend)}<button class="btn" onclick="confirmPest(true)">✔ ${t('yes')}</button><button class="btn sec" onclick="confirmPest(false)">${t('no')}</button></div>`;
  const st=STEPS[flow.i];
  let ctl='';
  if(st==='crop')ctl=`<div class="cropgrid">${CROPS.map(c=>`<button class="crop" onclick="answer('${c[lang]}')">${ART.crops[c.id]}<span>${c[lang]}</span></button>`).join('')}</div>`;
  if(st==='date')ctl=`<div class="row"><button class="btn sec" onclick="answer(today())">${t('today')}</button><button class="btn sec" onclick="answer(addDays(today(),-1))">${t('yest')}</button></div><input type="date" max="${today()}" onchange="answer(this.value)" aria-label="${t('date')}">`;
  return `<div class="card"><div class="ask"><div class="fav">${ART.farmer}</div><div class="bub"><small>${t('step')} ${flow.i+1}/6</small><div class="q">${esc(ask())} <button class="spk" onclick="hear(ask(),LOC[lang])" aria-label="speak">🔊</button></div></div></div><div class="dots">${STEPS.map((s,k)=>`<i class="${k<flow.i?'d':k===flow.i?'c':''}"></i>`).join('')}</div>${ctl}<button class="chip" onclick="answer('',1)">${t('skip')}</button> <button class="chip" onclick="runDemo()">▶ ${t('demoBtn')}</button></div>
${flow.err?`<div class="al unk">${flow.err}</div>`:''}
<button id="mic" class="mic" onclick="listen()" aria-label="mic">🎤</button><p class="hint" id="mh">${t('tapMic')}</p>
<div class="row"><input id="vt" placeholder="${t('type')}" onkeydown="if(event.key==='Enter')sendT()"><button class="btn" style="flex:0 0 96px;margin:4px 0 10px" onclick="sendT()">${t('send')}</button></div>
${flow.log.map(x=>`<div class="log">${esc(x.q)}<br><b>${esc(/^\d{4}-\d\d-\d\d$/.test(x.a)?fmt(x.a):x.a)}</b>${x.note?`<br>ℹ ${esc(x.note)}`:''}</div>`).join('')}`
}
const sendT=()=>answer($('#vt').value);
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null;
function listen(){
  const h=$('#mh');
  if(!SR){
    h.textContent=t('nosr');
    return
  }
  if(rec){
    rec.stop();
    return
  }
  rec=new SR();
  rec.lang=LOC[lang];
  rec.interimResults=false;
  rec.onstart=()=>{
    $('#mic').classList.add('on');
    h.textContent=t('listening')
  };
  rec.onresult=e=>{
    const x=e.results[0][0].transcript;
    rec=null;
    answer(x)
  };
  rec.onend=()=>{
    rec=null;
    const m=$('#mic');
    if(m){
      m.classList.remove('on');
      $('#mh').textContent=t('tapMic')
    }
  };
  rec.onerror=()=>{};
  try{
    rec.start()
  }catch(e){
    rec=null
  }
}
/* ---- scripted demo for screen recording (sample answers, demo data) ---- */
const DEMO_A={pa:['ਕਣਕ','ਪੱਤੇ ਪੀਲੇ ਹੋ ਰਹੇ ਹਨ','Demo Pesticide A','2 ਏਕੜ','200 ml'],hi:['गेहूं','पत्तियां पीली हो रही हैं','Demo Pesticide A','2 एकड़','200 ml'],en:['Wheat','Leaves turning yellow','Demo Pesticide A','2 acre','200 ml']};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let demoOn=false;
async function runDemo(){
  if(demoOn)return;
  demoOn=true;
  resetFlow();
  const A=DEMO_A[lang];
  try{
    await sleep(600);
    while(!flow.done&&tab==='voice'){
      if(flow.pend){
        await sleep(2800);
        confirmPest(true);
        await sleep(900);
        continue
      }
      const st=STEPS[flow.i];
      hear(ask(),LOC[lang]);
      await sleep(2200);
      const m=$('#mic');
      if(m){
        m.classList.add('on');
        $('#mh').textContent=t('listening')
      }
      await sleep(1600);
      answer(st==='date'?today():A[flow.i]);
      await sleep(1100)
    }
  }
  finally{
    demoOn=false
  }
}
/* ---- check screen ---- */
function check(){
  let r='';
  if(chk){
    if(!chk.p)r=`<div class="al unk"><b>⚠ ${t('notfound')}</b><p>${t('idUnk')}</p></div>`;
    else{
      r=`<div class="card"><span class="demo">${DEMO_TAG}</span>${idCard(chk.p)}`;
      if(!chk.ok)r+=`<div class="q">${t('idQ')}</div><button class="btn" onclick="chk.ok=true;render()">✔ ${t('yes')}</button>`;
      else{
        const v=verify(chk.p,chk.crop);
        r+=v.s==='ok'?`<div class="al ok"><b>✔ ${t('wd')(v.days)}</b></div>`:`<div class="al unk"><b>⚠ ${t('unkT')}</b><p>${t('unkM')}</p></div>`;
        r+=`<p>${t('dose')}</p>`
      }
      r+='</div>'
    }
  }
  return `<h2>${t('chkT')}</h2><div class="card"><label>${t('pestName')}</label><input id="cq" autocomplete="off"><label>${t('crop')}</label><select id="cc">${CROPS.map(c=>`<option value="${c.id}"${chk&&chk.crop===c.id?' selected':''}>${c[lang]}</option>`).join('')}</select><button class="btn" onclick="doCheck()">${t('check')}</button><p>${t('demoList')}</p><div class="chips">${DATA.pesticides.map(p=>`<button class="chip" onclick="$('#cq').value='${p.name_en}'">${esc(p.name_en)}</button>`).join('')}</div></div>${r}`
}
function doCheck(){
  chk={p:findPest($('#cq').value),crop:$('#cc').value,ok:false};
  render()
}
/* ---- shell ---- */
function del(id){
  if(armed===id){
    diary=diary.filter(e=>e.id!==id);
    saveD();
    armed=null
  }else armed=id;
  render()
}
function go(x){
  tab=x;
  armed=null;
  render();
  window.scrollTo(0,0)
}
function setLang(l){
  lang=l;
  ls.set('ksai.lang',l);
  render()
}
function render(){
  document.documentElement.lang=lang;
  $('#ttl').textContent=t('app');
  $('#sub').textContent=t('sub');
  $('#demo').innerHTML='🧪 '+esc(t('demo'))+'<br><b>'+DEMO_TAG+'</b>'+(dataErr?'<br>⚠ data/pesticides.demo.json not loaded. Serve the folder with a web server (see README).':'');
  $('#lg').innerHTML=['pa','hi','en'].map(l=>`<button class="${l===lang?'on':''}" onclick="setLang('${l}')">${{pa:'ਪੰਜਾਬੀ',hi:'हिंदी',en:'EN'}[l]}</button>`).join('');
  document.querySelectorAll('nav button').forEach(b=>{
    b.classList.toggle('on',b.dataset.t===tab);
    b.querySelector('span').textContent=t('n_'+b.dataset.t)
  });
  $('#main').innerHTML={home:home,voice:voice,check:check,diary:diaryS}[tab]()
}
async function boot(){
  try{
    const r=await fetch('data/pesticides.demo.json');
    if(!r.ok)throw new Error(r.status);
    DATA=await r.json()
  }catch(e){
    dataErr=true
  }
  render()
}
boot();
