/* K7 Atelier — diagnostic et réparation */
(function(){
'use strict';

const KEY='k7atelier.v1';
const BASE=(window.BASE_DEFAUTS||{});
const $=(s,r)=>(r||document).querySelector(s);
const app=$('#app');

/* ---------- stockage ---------- */
function load(){
  try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.vehicles)return s;}catch(e){}
  return {vehicles:[],prog:{},settings:{}};
}
let state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){alert('Mémoire du téléphone pleine : exportez vos données.');}}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const veh=id=>state.vehicles.find(v=>v.id===id);
const rep=(v,id)=>v&&v.reports.find(r=>r.id===id);
const progKey=(v,r,c)=>v+'|'+r+'|'+norm(c);
function prog(v,r,c){const k=progKey(v,r,c);state.prog[k]=state.prog[k]||{steps:{},status:'',notes:''};return state.prog[k];}

/* ---------- lecture du PDF ---------- */
if(window.pdfjsLib){window.pdfjsLib.GlobalWorkerOptions.workerSrc='js/pdf.worker.min.js';}
async function pdfText(file){
  const buf=await file.arrayBuffer();
  const pdf=await window.pdfjsLib.getDocument({data:buf}).promise;
  let out='';
  for(let p=1;p<=pdf.numPages;p++){
    const page=await pdf.getPage(p);
    const tc=await page.getTextContent();
    let line='';
    for(const it of tc.items){
      line+=it.str;
      if(it.hasEOL){out+=line+'\n';line='';}
      else if(it.str&&!/\s$/.test(it.str)) line+=' ';
    }
    if(line.trim())out+=line+'\n';
  }
  return out;
}

/* ---------- analyse du rapport ---------- */
function field(txt,labels){
  for(const lab of labels){
    const re=new RegExp(lab+'\\s*:\\s*([^\\n]+)','i');
    const m=txt.match(re);
    if(m) return m[1].trim();
  }
  return '';
}
function splitDesc(d){
  if(!d)return{titre:'',detail:''};
  const m=d.match(/^([^,;]{4,90})[,;](.+)$/);
  if(m) return {titre:cap(m[1].trim()),detail:m[2].trim()};
  const cut=d.length>90?d.slice(0,90):d;
  return {titre:cap(cut.trim()),detail:d.length>90?d:''};
}
function cap(s){
  const t=String(s).toLowerCase().replace(/\s+/g,' ');
  return t.charAt(0).toUpperCase()+t.slice(1);
}
function parseReport(txt){
  const raw=txt.replace(/\r/g,'');
  const head={
    marque:field(raw,['Marque']),
    modele:field(raw,['Modèle','Modele']),
    annee:field(raw,['Année','Annee']),
    vin:field(raw,['VIN']),
    odo:field(raw,['Odomètre','Kilométrage']),
    when:field(raw,['Heure du test','Date du test'])
  };
  const lines=raw.split('\n').map(l=>l.replace(/\s+$/,'').trim()).filter(Boolean);
  const modules=[];
  let cur=null,last=null;
  const headRe=/^(.*?)\s+(\d+)\s+probl[eè]mes?\s+existent/i;
  const stopRe=/^Les syst[eè]mes suivants sont/i;
  const itemRe=/^(\d+)[.)]\s*([A-Za-z0-9]{4,10})\s*[,:;]?\s*(.*)$/;
  for(const line of lines){
    if(stopRe.test(line)){cur=null;last=null;continue;}
    const hm=line.match(headRe);
    if(hm){
      cur={module:hm[1].trim().replace(/\s+/g,' '),codes:[]};
      modules.push(cur);last=null;continue;
    }
    if(!cur)continue;
    const im=line.match(itemRe);
    if(im){
      const code=norm(im[2]);
      if(code.length>=4 && (/[A-Z]/.test(code)||code.length>=5)){
        last={code,desc:im[3].trim(),module:cur.module};
        cur.codes.push(last);
        continue;
      }
    }
    if(last){last.desc=(last.desc?last.desc+' ':'')+line;}
  }
  const byCode=new Map();
  for(const m of modules){
    m.codes.forEach(c=>{
      c.desc=c.desc.replace(/\s+/g,' ').trim();
      const sd=splitDesc(c.desc);
      const ex=byCode.get(c.code);
      if(ex){ if(ex.modules.indexOf(m.module)<0)ex.modules.push(m.module); }
      else byCode.set(c.code,{code:c.code,titre:sd.titre,detail:sd.detail,modules:[m.module]});
    });
  }
  const ok=[];
  const om=raw.match(/Les syst[eè]mes suivants sont OK\s*:?([\s\S]*)$/i);
  if(om){
    om[1].split('\n').forEach(l=>{
      const t=l.trim().replace(/^\d+[.)]\s*/,'');
      if(t&&t.length<80)ok.push(t);
    });
  }
  return {head,modules:modules.map(m=>m.module),faults:Array.from(byCode.values()),ok};
}

/* ---------- fiche ---------- */
function sevInfo(g){
  const full=String(g||'');
  const t=full.toLowerCase();
  const short=full.split(/[:;]/)[0].trim().slice(0,46)||'À vérifier';
  if(/immédiat|immediat|danger|arrêt|arret/.test(t))return{cls:'danger',lab:short};
  if(/vérifier|verifier|rapide|surveil/.test(t))return{cls:'warn',lab:short};
  if(/info|aucun|bénin|benin/.test(t))return{cls:'ok',lab:short};
  return{cls:'info',lab:short};
}
function fiche(f){const b=BASE[norm(f.code)];return b?Object.assign({},b,{generique:false}):genericFault(f);}
function genericFault(f){
  const d=(f.detail||f.titre||'').trim();
  return{
    titre:f.titre||('Défaut '+f.code),
    systeme:(f.modules||[]).join(', '),
    gravite:'À vérifier rapidement',
    signification:(d?d+'. ':'')+"Ce code n'est pas encore documenté dans la bibliothèque locale. La méthode ci-dessous permet de l'identifier par la mesure plutôt que de remplacer des pièces au hasard.",
    symptomes:['Voyant allumé','Fonctionnement dégradé possible','Parfois aucun symptôme visible'],
    causes:['Connecteur ou faisceau abîmé','Capteur ou actionneur fatigué','Masse ou alimentation défaillante','Calculateur concerné'],
    outils:['Valise K7','Multimètre','Tournevis et pinces','Lampe frontale','Nettoyant contacts'],
    temps_min:60,difficulte:2,pieces:['À déterminer après mesure'],
    tests:[
      {nom:'Relever le contexte',outil:'Valise K7',procedure:"Noter le régime, la température et l'état du véhicule au moment de l'apparition (données figées si disponibles).",attendu:'Un contexte précis oriente vers un capteur ou un faisceau'},
      {nom:'Contrôle visuel',outil:'Lampe',procedure:"Inspecter le connecteur du composant concerné : broches oxydées, fil pincé, gaine fondue, prise d'eau.",attendu:'Connecteur propre et sec'},
      {nom:'Alimentation et masse',outil:'Multimètre',procedure:"Contact mis, mesurer la tension d'alimentation du capteur et la continuité de sa masse.",attendu:'Environ 5 V ou 12 V selon le capteur, masse inférieure à 1 ohm'},
      {nom:'Effacement et relecture',outil:'Valise K7',procedure:'Effacer, effectuer un cycle complet, relire.',attendu:'Code absent après cycle, ou retour immédiat qui confirme le défaut'}
    ],
    etapes:[
      {titre:'Noter le code et le contexte',detail:"Écrire le code, le calculateur et les conditions d'apparition sur la fiche du véhicule."},
      {titre:'Vérifier la partie accessible',detail:'Contrôler connecteur, faisceau et fixation du composant avant tout démontage.'},
      {titre:'Mesurer',detail:'Comparer la valeur mesurée à la valeur attendue. Une mesure hors plage désigne le composant ou son circuit.'},
      {titre:'Réparer la cause',detail:'Remplacer le composant seulement si la mesure le confirme ; sinon réparer le fil ou le connecteur.'},
      {titre:'Valider',detail:'Effacer les défauts, effectuer un cycle de roulage varié, relire.'}
    ],
    validation:['Code absent après effacement et cycle','Aucun symptôme au volant','Paramètres du calculateur dans les plages'],
    effacement:"Effacer les codes au K7, couper le contact 30 secondes, effectuer un cycle (démarrage à froid, roulage 15 minutes avec arrêts et redémarrages), puis relire.",
    video_query:'réparation '+f.code,
    avertissement:''
  };
}

/* ---------- vues ---------- */
function setCtx(t){$('#ctx').textContent=t||'Diagnostic et réparation';}
function tab(name){document.querySelectorAll('.tabbar a').forEach(a=>a.classList.toggle('active',a.dataset.tab===name));}

function viewGarage(){
  tab('garage');setCtx('Mon garage');
  const vs=state.vehicles;
  if(!vs.length){
    app.innerHTML=`<div class="empty"><span class="big">🚗</span><h2>Votre garage est vide</h2><p>Importez un rapport PDF de la valise K7 : chaque défaut deviendra une fiche de réparation.</p></div>
    <button class="btn" id="btn-add">Importer un rapport K7</button>`;
  }else{
    let h='';
    vs.forEach(v=>{
      const nb=v.reports.reduce((n,r)=>n+r.faults.length,0);
      h+=`<a class="card fault" href="#/vehicule/${v.id}">
        <div class="head"><div><h3>${esc(v.marque)} ${esc(v.modele)}</h3>
        <p>${esc(v.annee||'')} ${v.vin?'· '+esc(v.vin):''}</p></div>
        <span class="chip info">${nb} défaut${nb>1?'s':''}</span></div>
        <p class="small">${v.reports.length} rapport${v.reports.length>1?'s':''} · ${esc(v.odo||'kilométrage inconnu')}</p>
      </a>`;
    });
    app.innerHTML=h+`<button class="btn" id="btn-add" style="margin-top:6px">Importer un rapport K7</button>`;
  }
  $('#btn-add').onclick=openSheet;
}

function viewVehicule(id){
  tab('garage');
  const v=veh(id);if(!v){location.hash='#/garage';return;}
  setCtx(v.marque+' '+v.modele);
  let h=`<div class="card"><h2>${esc(v.marque)} ${esc(v.modele)}</h2>
    <p class="muted">${esc(v.annee||'')} ${v.vin?'· '+esc(v.vin):''} ${v.odo?'· '+esc(v.odo):''}</p></div>`;
  v.reports.slice().reverse().forEach(r=>{
    h+=`<div class="card"><div class="row between"><strong>Rapport du ${esc(r.date||'—')}</strong><span class="chip neutral">${r.faults.length} défaut${r.faults.length>1?'s':''}</span></div>`;
    r.faults.forEach(f=>{
      const b=BASE[norm(f.code)];
      const sev=sevInfo(b?b.gravite:'');
      const p=prog(v.id,r.id,f.code);
      h+=`<a class="card fault sev ${sev.cls}" style="margin:12px 0 0" href="#/defaut/${v.id}/${r.id}/${f.code}">
        <div class="head"><span class="code">${esc(f.code)}</span><span class="chip ${sev.cls}">${esc(sev.lab)}</span></div>
        <p><strong style="color:var(--ink)">${esc(b?b.titre:f.titre)}</strong></p>
        <p class="small">${esc((f.modules||[]).join(' · '))}${p.status?' · '+esc(p.status):''}</p>
      </a>`;
    });
    if(r.ok&&r.ok.length)h+=`<p class="small muted" style="margin-top:12px">Sans défaut : ${esc(r.ok.join(', '))}</p>`;
    h+=`<button class="btn ghost small" data-fx="${v.id}|${r.id}" style="margin-top:12px">Éditer le rapport de réparation</button>`;
    h+=`</div>`;
  });
  h+=`<button class="btn ghost" id="btn-add2">Importer un autre rapport</button>
  <button class="btn ghost" id="btn-del" style="margin-top:10px;color:var(--danger)">Supprimer ce véhicule</button>`;
  app.innerHTML=h;
  app.querySelectorAll('[data-fx]').forEach(function(b){b.onclick=function(){var q=b.getAttribute('data-fx').split('|');location.hash='#/rapport/'+q[0]+'/'+q[1];};});
  $('#btn-add2').onclick=openSheet;
  $('#btn-del').onclick=()=>{if(confirm('Supprimer '+v.marque+' '+v.modele+' et son historique ?')){state.vehicles=state.vehicles.filter(x=>x.id!==v.id);save();location.hash='#/garage';}};
}

function viewDefauts(){
  tab('defauts');setCtx('Tous les défauts');
  const rows=[];
  state.vehicles.forEach(v=>v.reports.forEach(r=>r.faults.forEach(f=>rows.push({v:v,r:r,f:f}))));
  if(!rows.length){
    app.innerHTML=`<div class="empty"><span class="big">🔧</span><h2>Aucun défaut enregistré</h2><p>Importez un rapport pour commencer.</p></div><button class="btn" id="btn-add">Importer un rapport K7</button>`;
    $('#btn-add').onclick=openSheet;return;
  }
  app.innerHTML=`<div class="search"><input id="q" placeholder="Rechercher un code ou un mot"></div><div id="list"></div>`;
  const order={danger:0,warn:1,info:2,ok:3};
  const rank=({f})=>{const b=BASE[norm(f.code)];const s=sevInfo(b?b.gravite:'').cls;return order[s]===undefined?9:order[s];};
  const draw=(q)=>{
    const t=(q||'').toLowerCase();
    let out='';
    rows.filter(o=>{
      const b=BASE[norm(o.f.code)];
      const txt=(o.f.code+' '+(b?b.titre:o.f.titre)+' '+(o.f.detail||'')).toLowerCase();
      return !t||txt.indexOf(t)>=0;
    }).sort((a,b)=>rank(a)-rank(b)).forEach(o=>{
      const b=BASE[norm(o.f.code)];const sev=sevInfo(b?b.gravite:'');
      out+=`<a class="card fault sev ${sev.cls}" href="#/defaut/${o.v.id}/${o.r.id}/${o.f.code}">
        <div class="head"><span class="code">${esc(o.f.code)}</span><span class="chip ${sev.cls}">${esc(sev.lab)}</span></div>
        <p><strong style="color:var(--ink)">${esc(b?b.titre:o.f.titre)}</strong></p>
        <p class="small">${esc(o.v.marque)} ${esc(o.v.modele)} · ${esc(o.r.date||'')}</p></a>`;
    });
    $('#list').innerHTML=out||'<div class="empty">Aucun résultat.</div>';
  };
  $('#q').oninput=e=>draw(e.target.value);
  draw('');
}

function viewDefaut(vid,rid,code){
  tab('defauts');
  const v=veh(vid),r=rep(v,rid);
  if(!v||!r){location.hash='#/garage';return;}
  const f=r.faults.find(x=>norm(x.code)===norm(code));
  if(!f){location.hash='#/vehicule/'+vid;return;}
  const b=fiche(f),sev=sevInfo(b.gravite),p=prog(vid,rid,f.code);
  setCtx(f.code+' · '+v.marque+' '+v.modele);
  const steps=b.etapes||[];const done=steps.filter((s,i)=>p.steps[i]).length;
  const pct=steps.length?Math.round(done*100/steps.length):0;
  const sec=(title,inner,open)=>`<details class="accordion" ${open?'open':''}><summary>${title}</summary><div class="body">${inner}</div></details>`;

  let h=`<div class="card sev ${sev.cls}">
    <div class="row between wrap"><span class="code">${esc(f.code)}</span><span class="chip ${sev.cls}">${esc(sev.lab)}</span></div>
    <h2 style="margin-top:8px">${esc(b.titre)}</h2>
    <p class="muted">${esc(b.systeme||'')} ${f.modules&&f.modules.length?'· '+esc(f.modules.join(' · ')):''}</p>
    <div class="row wrap" style="gap:8px;margin-top:6px">
      <span class="badge">⏱ ${b.temps_min||60} min</span>
      <span class="badge">Difficulté ${b.difficulte||2}/5</span>
      ${b.generique?'<span class="badge">Fiche méthode</span>':'<span class="badge">Fiche vérifiée</span>'}
    </div>
    ${b.avertissement?'<div class="note danger" style="margin-top:12px">⚠️ '+esc(b.avertissement)+'</div>':''}
  </div>

  <div class="card">
    <div class="row between"><strong>Avancement</strong><span class="muted" id="cnt">${done}/${steps.length}</span></div>
    <div class="progress" style="margin-top:8px"><span id="bar" style="width:${pct}%"></span></div>
    <div class="row wrap" style="gap:8px;margin-top:12px">
      <select id="status" class="btn ghost small" style="width:auto">
        ${['À faire','En cours','Réparé','Écarté'].map(s=>`<option ${p.status===s?'selected':''}>${s}</option>`).join('')}
      </select>
      <button class="btn ghost small" id="btn-timer">⏱ Chrono</button>
      <span class="timer" id="timer">00:00</span>
      <button class="btn ghost small" id="btn-print">🖨 Fiche</button>
    </div>
  </div>

  ${sec('1. Comprendre', `<p>${esc(b.signification)}</p>
    ${b.symptomes&&b.symptomes.length?'<h4>Symptômes</h4><ul>'+b.symptomes.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':''}
    ${b.causes&&b.causes.length?'<h4>Causes, de la plus probable à la moins probable</h4><ol>'+b.causes.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>':''}`,true)}

  ${sec('2. Tester avant de remplacer', ((b.tests||[]).map((t,i)=>`<div class="card" style="margin:0 0 10px;box-shadow:none">
      <h4>${i+1}. ${esc(t.nom)}</h4>
      <p class="small muted">Outil : ${esc(t.outil||'—')}</p>
      <p>${esc(t.procedure)}</p>
      <p class="small"><strong>Attendu :</strong> ${esc(t.attendu)}</p></div>`).join(''))||'<p>Aucun test documenté.</p>')}

  ${sec('3. Réparer, pas à pas', `<ol class="steps" id="steps">${steps.map((s,i)=>`<li class="${p.steps[i]?'done':''}" data-i="${i}">
    <span class="t">${esc(s.titre)}</span><span>${esc(s.detail)}</span>
    <label class="checkline"><input type="checkbox" ${p.steps[i]?'checked':''} data-step="${i}"><span class="small">Fait</span></label>
  </li>`).join('')}</ol>
  ${b.pieces&&b.pieces.length?'<h4>Pièces probables</h4><ul>'+b.pieces.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':''}
  ${b.outils&&b.outils.length?'<h4>Outillage</h4><ul>'+b.outils.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':''}`,true)}

  ${sec('4. Valider', '<ul>'+((b.validation||[]).map(x=>'<li>'+esc(x)+'</li>').join(''))+'</ul>')}

  ${sec('5. Effacer et relire', `<p>${esc(b.effacement||'Effacer au K7 puis relire après un cycle de roulage.')}</p>
    <div class="note">Après effacement, un code qui revient immédiatement signale un défaut toujours présent : ne pas se contenter de l'effacer.</div>`)}

  <div class="card no-print">
    <h4>Mes notes d'atelier</h4>
    <textarea id="notes" rows="4" style="width:100%;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);padding:12px;font:inherit">${esc(p.notes||'')}</textarea>
    <div class="row wrap" style="gap:8px;margin-top:10px">
      <a class="btn ghost small" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(b.video_query||f.code)}">▶ Vidéos</a>
      <a class="btn ghost small" target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent((v.marque||'')+' '+(v.modele||'')+' '+f.code+' '+(b.titre||''))}">🔎 Rechercher</a>
    </div>
  </div>`;
  app.innerHTML=h;

  $('#status').onchange=e=>{p.status=e.target.value;save();};
  $('#btn-print').onclick=()=>window.print();
  $('#notes').oninput=e=>{p.notes=e.target.value;save();};
  app.querySelectorAll('input[data-step]').forEach(cb=>{
    cb.onchange=()=>{
      const i=+cb.dataset.step;p.steps[i]=cb.checked;
      cb.closest('li').classList.toggle('done',cb.checked);
      save();
      const d=steps.filter((s,k)=>p.steps[k]).length;
      $('#bar').style.width=Math.round(d*100/steps.length)+'%';
      $('#cnt').textContent=d+'/'+steps.length;
    };
  });
  let t0=null,iv=null,elapsed=(p.timer||0);
  const drawT=()=>{const s=Math.floor(elapsed/1000);$('#timer').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
  drawT();
  $('#btn-timer').onclick=()=>{
    if(iv){clearInterval(iv);iv=null;p.timer=elapsed;save();$('#btn-timer').textContent='⏱ Chrono';return;}
    t0=Date.now()-elapsed;iv=setInterval(()=>{elapsed=Date.now()-t0;drawT();},1000);$('#btn-timer').textContent='⏸ Pause';
  };
}

/* ---------- guide ---------- */
function viewGuide(){
  tab('guide');setCtx('Méthode et sécurité');
  app.innerHTML=`
  <div class="card"><h2>La méthode qui évite les fausses réparations</h2>
  <ol>
    <li><strong>Lire le contexte</strong> : un code ne dit pas si la pièce est morte. Noter le régime, la température, l'état de la batterie.</li>
    <li><strong>Chercher la cause commune</strong> : beaucoup de codes sans lien logique = batterie faible, masse ou connectique, pas dix pannes.</li>
    <li><strong>Mesurer avant de remplacer</strong> : tension, résistance, continuité. Une pièce changée sans mesure est changée au hasard.</li>
    <li><strong>Réparer, puis effacer</strong> : effacer sans réparer ne fait que masquer.</li>
    <li><strong>Valider par un cycle</strong> : démarrage à froid, roulage varié, arrêts, redémarrages, puis relecture.</li>
  </ol></div>

  <div class="card"><h3>Lire un rapport K7</h3>
  <p>Le rapport liste les calculateurs interrogés, le nombre de défauts par calculateur, puis les codes avec leur libellé. Un même code répété dans plusieurs variantes moteur n'est qu'un seul défaut : l'application le dédoublonne à l'import.</p>
  <p class="small muted">Les codes OBD commencent par P, B, C ou U. Les codes constructeur, plus courts, sont propres à la marque.</p></div>

  <div class="card"><h3>Sécurité : les trois règles</h3>
  <div class="note danger">Airbag : batterie débranchée, attendre au moins 10 minutes avant de toucher un connecteur. Ne jamais mesurer une résistance sur un circuit pyrotechnique : un ohmmètre peut déclencher le déploiement.</div>
  <div class="note danger" style="margin-top:10px">Freinage et direction : après toute intervention, essai à faible vitesse avant de reprendre la route.</div>
  <div class="note" style="margin-top:10px">Carburant : ni flamme ni étincelle, travail à l'air libre, extincteur à portée.</div></div>

  <div class="card"><h3>Outillage minimum</h3>
  <ul><li>Valise K7 et son câble</li><li>Multimètre avec pinces crocodiles</li><li>Jeu de douilles et tournevis</li><li>Pinces à dénuder, gaine thermorétractable</li><li>Nettoyant contacts électriques</li><li>Lampe frontale, chiffons</li><li>Gants et lunettes</li></ul></div>

  <div class="card"><h3>Cycle de validation selon le défaut</h3>
  <table><tr><th>Type</th><th>Cycle à effectuer</th></tr>
  <tr><td>Moteur, dépollution</td><td>Démarrage à froid, 15 min de route variée, 2 arrêts moteur</td></tr>
  <tr><td>ABS, capteur de roue</td><td>Roulage à 30 puis 50 km/h en ligne droite, freinage léger</td></tr>
  <tr><td>Frein de parking</td><td>Serrage et desserrage complets, 3 fois, contact coupé entre chaque</td></tr>
  <tr><td>Habitacle, portes</td><td>Verrouillage, déverrouillage, ouverture de chaque porte</td></tr>
  <tr><td>Airbag</td><td>Contact mis, autotest, extinction du voyant</td></tr>
  </table></div>

  <div class="card"><h3>Quand confier la voiture</h3>
  <ul><li>Voyant rouge de pression d'huile ou de température</li><li>Fumée, odeur de brûlé, fuite de carburant</li><li>Pédale de frein molle, direction dure</li><li>Défaut airbag sans certitude sur la procédure</li></ul></div>

  <div class="card"><h3>À propos des vidéos</h3>
  <p>Les boutons « Vidéos » ouvrent une recherche ciblée sur le code et le modèle. Vérifier que la vidéo correspond au moteur et à l'année : une méthode vue sur un autre modèle peut être fausse.</p></div>`;
}

/* ---------- réglages ---------- */
function viewPlus(){
  tab('plus');setCtx('Réglages et partage');
  const nb=state.vehicles.length;
  app.innerHTML=`
  <div class="card"><h3>Installer sur le téléphone</h3>
  <p>Android : menu du navigateur puis « Installer l'application ». iPhone : Partager puis « Sur l'écran d'accueil ». Elle fonctionne ensuite hors connexion.</p>
  <button class="btn ghost small" id="btn-install">Installer maintenant</button></div>

  <div class="card"><h3>Sauvegarde et partage</h3>
  <p class="small muted">Vos rapports et vos notes restent sur ce téléphone. L'export crée un fichier à conserver ou à envoyer à un proche.</p>
  <button class="btn ghost small" id="btn-export">Exporter mes données</button>
  <label class="btn ghost small" style="margin-top:10px;display:inline-flex">Importer un fichier<input type="file" id="import-json" accept="application/json" style="display:none"></label>
  <button class="btn ghost small" id="btn-share" style="margin-top:10px">Partager l'application</button></div>

  <div class="card"><h3>Contenu</h3>
  <p class="small muted">${Object.keys(BASE).length} défauts documentés, dont les codes Renault et Hyundai de vos rapports. Les codes inconnus reçoivent une fiche méthode générique.</p></div>

  <div class="card"><h3>Données</h3>
  <p class="small muted">${nb} véhicule${nb>1?'s':''} · stockage local, aucune donnée envoyée à un serveur.</p>
  <button class="btn ghost small" id="btn-reset" style="color:var(--danger)">Tout effacer</button></div>

  <p class="small muted" style="text-align:center;margin:20px 0">K7 Atelier · version 1 · usage familial</p>`;
  $('#btn-install').onclick=()=>{if(window.deferredPrompt){window.deferredPrompt.prompt();}else{alert("Ouvrez le menu du navigateur puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».");}};
  $('#btn-export').onclick=()=>{
    const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='k7-atelier-'+new Date().toISOString().slice(0,10)+'.json';a.click();
  };
  $('#import-json').onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    try{
      const d=JSON.parse(await f.text());if(!d.vehicles)throw 0;
      const have=new Set(state.vehicles.map(v=>v.id));
      d.vehicles.forEach(v=>{if(!have.has(v.id))state.vehicles.push(v);});
      state.prog=Object.assign({},d.prog,state.prog);save();alert('Données importées.');location.hash='#/garage';
    }catch(err){alert('Fichier non reconnu.');}
  };
  $('#btn-share').onclick=async()=>{
    const url=location.href.split('#')[0];
    if(navigator.share){try{await navigator.share({title:'K7 Atelier',text:'Application de diagnostic et réparation',url:url});}catch(e){}}
    else{alert(url);}
  };
  $('#btn-reset').onclick=()=>{if(confirm('Effacer tous les véhicules et toutes les notes ?')){state={vehicles:[],prog:{},settings:{},fixes:{}};save();location.hash='#/garage';}};
}

/* ---------- import ---------- */
const sheet=$('#sheet');
function openSheet(){sheet.hidden=false;}
$('#btn-close-sheet').onclick=()=>sheet.hidden=true;
sheet.onclick=e=>{if(e.target===sheet)sheet.hidden=true;};
$('#btn-menu').onclick=openSheet;

$('#file-input').onchange=async e=>{
  const files=Array.prototype.slice.call(e.target.files);if(!files.length)return;
  const st=$('#import-status');
  if(!window.pdfjsLib){st.textContent='Bibliothèque PDF absente.';return;}
  for(const file of files){
    st.textContent='Analyse de '+file.name+'…';
    try{
      const txt=await pdfText(file);
      const p=parseReport(txt);
      if(!p.faults.length){st.textContent=file.name+' : aucun défaut reconnu.';continue;}
      const marque=p.head.marque||'Véhicule';
      let v=state.vehicles.find(x=>(p.head.vin&&x.vin===p.head.vin)||(!p.head.vin&&x.marque===marque&&x.modele===p.head.modele&&x.annee===p.head.annee));
      if(!v){v={id:uid(),marque:marque,modele:p.head.modele||'',annee:p.head.annee||'',vin:p.head.vin||'',odo:p.head.odo||'',createdAt:Date.now(),reports:[]};state.vehicles.push(v);}
      v.odo=p.head.odo||v.odo;
      v.reports.push({id:uid(),date:(p.head.when||'').split(' ')[0]||new Date().toLocaleDateString('fr-FR'),when:p.head.when||'',faults:p.faults,modules:p.modules,ok:p.ok});
      save();
      st.textContent='✓ '+file.name+' : '+p.faults.length+' défauts ajoutés.';
    }catch(err){st.textContent='Échec sur '+file.name+' : '+err.message;}
  }
  e.target.value='';
  setTimeout(function(){sheet.hidden=true;location.hash='#/garage';render();},900);
};

/* ---------- rapport de réparation ---------- */
function fxKey(vid,rid){return vid+'|'+rid;}
function getFx(vid,rid){
  state.fixes=state.fixes||{};
  const k=fxKey(vid,rid);
  if(!state.fixes[k]){state.fixes[k]={mode:'moi',client:'',date:new Date().toLocaleDateString('fr-FR'),km:'',items:{},essai:'',codes:'',observations:'',garantie:''};}
  return state.fixes[k];
}
function fxSteps(b){
  if(!b||!b.etapes||!b.etapes.length)return '';
  return b.etapes.map(function(s,i){return (i+1)+'. '+(s&&s.t?s.t:s)+((s&&s.d)?' : '+s.d:'');}).join('\n');
}
function fxRead(v,r,fx){
  const g=function(id){const el=document.getElementById(id);return el?el.value:'';};
  fx.client=g('fx-client');fx.date=g('fx-date');fx.km=g('fx-km');
  fx.essai=g('fx-essai');fx.codes=g('fx-codes');fx.observations=g('fx-obs');
  const gar=document.getElementById('fx-gar');if(gar)fx.garantie=gar.value;
  app.querySelectorAll('.fx-item').forEach(function(el){
    const k=el.dataset.code;const it=fx.items[k]||{};
    it.inc=el.querySelector('.fx-inc').checked;
    it.action=el.querySelector('.fx-action').value;
    it.pieces=el.querySelector('.fx-pieces').value;
    it.temps=el.querySelector('.fx-temps').value;
    it.prix=el.querySelector('.fx-prix').value;
    fx.items[k]=it;
  });
  return fx;
}
function fxProcHtml(b){
  if(!b||!b.etapes||!b.etapes.length)return '<p class="small muted">Fiche méthode : décrire ici les contrôles à effectuer dans l\'ordre.</p>';
  return '<ol class="fx-steps">'+b.etapes.map(function(st){return '<li><strong>'+esc(st&&st.titre?st.titre:st)+'</strong>'+(st&&st.detail?'<span>'+esc(st.detail)+'</span>':'')+'</li>';}).join('')+'</ol>';
}
function fxValidation(b){return b&&b.validation?(''+[].concat(b.validation).join(' ')):'';}
function viewRapport(vid,rid){
  tab('garage');
  const v=veh(vid),r=rep(v,rid);
  if(!v||!r){location.hash='#/garage';return;}
  const fx=getFx(vid,rid);
  r.faults.forEach(function(f){const k=norm(f.code);if(!fx.items[k])fx.items[k]={inc:true,action:'',pieces:'',temps:'',prix:''};});
  const mode=fx.mode;
  setCtx('Rapport · '+v.marque+' '+v.modele);
  let h='';
  h+='<div class="card"><h2>Rapport de réparation</h2>'+
     '<p class="muted">'+esc(v.marque)+' '+esc(v.modele)+(v.annee?' · '+esc(v.annee):'')+(v.vin?' · '+esc(v.vin):'')+'</p>'+
     '<p class="small muted" style="margin-bottom:0">Rapport K7 du '+esc(r.date||'—')+' · '+r.faults.length+' défaut(s)</p></div>';
  h+='<div class="card"><h3 style="margin-top:0">Qui répare ?</h3><div class="row" style="gap:8px;flex-wrap:wrap">'+
     '<button class="btn small '+(mode==='moi'?'':'ghost')+'" data-mode="moi">Fait par moi</button>'+
     '<button class="btn small '+(mode==='tiers'?'':'ghost')+'" data-mode="tiers">Pour un tiers</button></div>'+
     '<p class="small muted" style="margin:8px 0 0">'+(mode==='moi'?'Rapport de ce que vous avez réalisé : action, pièces, temps, coût, essai.':'Marche à suivre pour un autre garage ou le propriétaire : constat, étapes, pièces à prévoir, points de vigilance.')+'</p></div>';
  h+='<div class="card"><h3 style="margin-top:0">En-tête</h3>'+
     '<label class="fx-field">Destinataire<input id="fx-client" value="'+esc(fx.client)+'" placeholder="'+(mode==='moi'?'Client / propriétaire':'Garage ou propriétaire')+'"></label>'+
     '<label class="fx-field">Date<input id="fx-date" value="'+esc(fx.date)+'"></label>'+
     '<label class="fx-field">Kilométrage<input id="fx-km" value="'+esc(fx.km)+'" placeholder="'+esc(v.odo||'')+'"></label></div>';
  h+='<div class="card"><h3 style="margin-top:0">Défauts ('+r.faults.length+')</h3>';
  r.faults.forEach(function(f){
    const k=norm(f.code);const it=fx.items[k];const b=BASE[k]||null;
    const sev=sevInfo(b?b.gravite:'');
    var proc='';
    if(mode==='tiers'){
      proc='<div class="fx-proc"><div class="fx-proc-h">Marche à suivre</div>'+fxProcHtml(b)+
        (b&&b.outils&&b.outils.length?'<p class="small muted"><b>Outillage :</b> '+esc(b.outils.join(' · '))+'</p>':'')+
        (fxValidation(b)?'<p class="small muted"><b>Validation du résultat :</b> '+esc(fxValidation(b))+'</p>':'')+
        (b&&b.effacement?'<p class="small muted"><b>Effacement au K7 :</b> '+esc(b.effacement)+'</p>':'')+
        '</div>';
    }
    h+='<div class="fx-item" data-code="'+esc(k)+'">'+
       '<label class="fx-inc-row"><input type="checkbox" class="fx-inc" '+(it.inc?'checked':'')+'>'+
       '<span><span class="code">'+esc(f.code)+'</span> <span class="chip '+sev.cls+'">'+esc(sev.lab)+'</span><br><strong>'+esc(b?b.titre:f.titre)+'</strong></span></label>'+
       proc+'<label class="fx-field">'+(mode==='moi'?'Action réalisée':'Remarques et adaptations')+'<textarea class="fx-action" rows="3" placeholder="'+(mode==='moi'?'Ex. : capteur remplacé, code effacé, essai 15 km':'Ex. : contrôler le faisceau, remplacer, effacer puis relire après essai')+'">'+esc(it.action)+'</textarea></label>'+
       '<label class="fx-field">'+(mode==='moi'?'Pièces remplacées':'Pièces à prévoir')+'<input class="fx-pieces" value="'+esc(it.pieces)+'"></label>'+
       '<div class="row" style="gap:8px"><label class="fx-field" style="flex:1">'+(mode==='moi'?'Temps passé':'Temps estimé')+'<input class="fx-temps" value="'+esc(it.temps)+'" placeholder="'+((b&&b.temps_min)||60)+' min"></label>'+
       '<label class="fx-field" style="flex:1">'+(mode==='moi'?'Coût':'Coût estimé')+'<input class="fx-prix" value="'+esc(it.prix)+'" placeholder="€"></label></div></div>';
  });
  h+='</div>';
  h+='<div class="card"><h3 style="margin-top:0">'+(mode==='moi'?'Contrôle final':'Consignes')+'</h3>'+
     '<label class="fx-field">'+(mode==='moi'?'Essai routier':'Essai après intervention')+'<input id="fx-essai" value="'+esc(fx.essai)+'" placeholder="'+(mode==='moi'?'15 km, 2 arrêts moteur':'À faire par le garage')+'"></label>'+
     '<label class="fx-field">Codes effacés et relus<input id="fx-codes" value="'+esc(fx.codes)+'" placeholder="Oui / Non"></label>'+
     '<label class="fx-field">Observations<textarea id="fx-obs" rows="3">'+esc(fx.observations)+'</textarea></label>'+
     (mode==='moi'?'<label class="fx-field">Garantie<input id="fx-gar" value="'+esc(fx.garantie)+'" placeholder="Ex. : pièce garantie 12 mois"></label>':'')+
     '</div>';
  h+='<button class="btn" id="fx-save">Enregistrer</button>'+
     '<button class="btn" id="fx-pdf" style="margin-top:10px">Télécharger le PDF</button>'+
     '<button class="btn ghost" id="fx-print" style="margin-top:10px">Imprimer</button>'+
     '<button class="btn ghost" id="fx-back" style="margin-top:10px">Retour au véhicule</button>'+
     '';
  app.innerHTML=h;
  if(!document.getElementById('print-area')){var pa=document.createElement('div');pa.id='print-area';document.body.appendChild(pa);}
  app.querySelectorAll('[data-mode]').forEach(function(btn){
    btn.onclick=function(){
      fxRead(v,r,fx);fx.mode=btn.dataset.mode;
      if(btn.dataset.mode==='tiers'){
        r.faults.forEach(function(f){
          const k=norm(f.code);const it=fx.items[k];const b=BASE[k];
          if(it&&!it.pieces&&b&&b.pieces&&b.pieces.length)it.pieces=b.pieces.join(', ');
          if(it&&!it.temps&&b&&b.temps_min)it.temps=b.temps_min+' min';
        });
      }
      save();viewRapport(vid,rid);
    };
  });
  document.getElementById('fx-save').onclick=function(){fxRead(v,r,fx);save();alert('Rapport enregistré sur ce téléphone.');};
  document.getElementById('fx-pdf').onclick=function(){
    fxRead(v,r,fx);save();
    try{var bytes=window.fxPdfBuild(fxData(v,r,fx));window.fxPdfDownload(fxFileName(v),bytes);}
    catch(e){alert('Création du PDF impossible : '+(e&&e.message?e.message:e));}
  };
  document.getElementById('fx-print').onclick=function(){fxRead(v,r,fx);save();fxPrint(v,r,fx);};
  document.getElementById('fx-back').onclick=function(){location.hash='#/vehicule/'+vid;};
}
function fxFileName(v){
  var s='Rapport-K7-'+String((v.marque||'')+'-'+(v.modele||'')).replace(/[^A-Za-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  return s+'.pdf';
}
function fxData(v,r,fx){
  var mode=fx.mode;
  var meta=[['Véhicule',String((v.marque||'')+' '+(v.modele||'')).trim()],['Année',v.annee||'-'],['VIN',v.vin||'-'],['Kilométrage',String(fx.km||v.odo||'-')],['Date',fx.date||''],['Destinataire',fx.client||'-'],['Rapport K7',String((r.date||'-')+' - '+r.faults.length+' défaut(s)')]];
  var cases=[];
  r.faults.forEach(function(f){
    var k=norm(f.code);var it=fx.items[k]||{};if(!it.inc)return;
    var b=BASE[k]||null;
    var steps=[],tests=[];
    if(mode==='tiers'){
      if(b&&b.etapes){b.etapes.forEach(function(st){steps.push({t:st.titre||'',d:st.detail||'',o:'',a:''});});}
      if(b&&b.tests){b.tests.forEach(function(ts){tests.push({n:ts.nom||'',p:ts.procedure||'',o:ts.outil||'',a:ts.attendu||''});});}
    }
    var rows=[];
    if(mode==='moi'){rows.push(['Action réalisée',it.action||'-']);}
    else if(it.action){rows.push(['Remarques',it.action]);}
    rows.push([mode==='moi'?'Pièces remplacées':'Pièces à prévoir',it.pieces||((b&&b.pieces&&b.pieces.length)?b.pieces.join(', '):'-')]);
    rows.push([mode==='moi'?'Temps passé':'Temps estimé',it.temps||((b&&b.temps_min)?b.temps_min+' min':'-')]);
    if(it.prix)rows.push([mode==='moi'?'Coût':'Coût estimé',it.prix]);
    if(mode==='tiers'&&b&&b.outils&&b.outils.length)rows.push(['Outillage',b.outils.join(' · ')]);
    if(mode==='tiers'&&b&&b.validation)rows.push(['Résultat attendu',[].concat(b.validation).join(' ')]);
    if(mode==='tiers'&&b&&b.effacement)rows.push(['Effacement au K7',b.effacement]);
    cases.push({code:f.code,titre:(b?b.titre:f.titre)||'',module:(f.modules||[]).join(' · '),signif:(b&&b.signification)?b.signification:'',symp:(b&&b.symptomes)?[].concat(b.symptomes).join(' '):'',warn:(mode==='tiers'&&b)?(b.avertissement||''):'',steps:steps,tests:tests,rows:rows});
  });
  var notes=[];
  notes.push([mode==='moi'?'Essai routier':'Essai après intervention',fx.essai||'-']);
  notes.push(['Codes effacés et relus',fx.codes||'-']);
  if(fx.observations)notes.push(['Observations',fx.observations]);
  if(mode==='moi'&&fx.garantie)notes.push(['Garantie',fx.garantie]);
  return {
    title: mode==='moi'?"Rapport d'intervention":'Marche à suivre pour la réparation',
    subtitle: (mode==='moi'?"Intervention réalisée à l'atelier":'Feuille de travail à suivre pas à pas - cocher chaque case')+' - '+String((v.marque||'')+' '+(v.modele||'')+(v.annee?' '+v.annee:'')),
    meta: meta, cases: cases, notes: notes,
    checkFinal: mode==='tiers'?'Défaut effacé au K7 et absent à la relecture après essai.':'',
    lines: mode==='tiers'?4:0,
    by: 'Réalisé par Lesouiri7 - 0745239087',
    sign: 'Fait le '+(fx.date||''),
    foot: 'Établi avec K7 Atelier - '+(mode==='moi'?'document remis au client':'GARAGE : ce document se suit sans l application, cocher les cases au fur et à mesure.')
  };
}
function fxPrint(v,r,fx){
  const mode=fx.mode;
  let rows='';let blocks='';
  r.faults.forEach(function(f){
    const k=norm(f.code);const it=fx.items[k]||{};if(!it.inc)return;
    const b=BASE[k];
    if(mode==='tiers'){
      var steps=(b&&b.etapes&&b.etapes.length)?('<ol class="pr-steps">'+b.etapes.map(function(st){return '<li><b>'+esc((st&&st.titre)||'')+'</b>'+((st&&st.detail)?' '+esc(st.detail):'')+'</li>';}).join('')+'</ol>'):'<p class="pr-line">Fiche methode : controles a definir selon le constructeur.</p>';
      blocks+='<div class="pr-case"><div class="pr-case-h"><span class="pr-code">'+esc(f.code)+'</span> '+esc(b?b.titre:f.titre)+'</div>'+steps+
        (b&&b.outils&&b.outils.length?'<p class="pr-line"><b>Outillage :</b> '+esc(b.outils.join(' · '))+'</p>':'')+
        '<p class="pr-line"><b>Pièces à prévoir :</b> '+esc(it.pieces||(b&&b.pieces&&b.pieces.length?b.pieces.join(', '):'—'))+' · <b>Temps estimé :</b> '+esc(it.temps||((b&&b.temps_min)?b.temps_min+' min':'—'))+(it.prix?' · <b>Coût :</b> '+esc(it.prix):'')+'</p>'+
        (b&&b.avertissement?'<p class="pr-warn"><b>Prudence :</b> '+esc(b.avertissement)+'</p>':'')+
        (fxValidation(b)?'<p class="pr-line"><b>Validation du résultat :</b> '+esc(fxValidation(b))+'</p>':'')+
        (b&&b.effacement?'<p class="pr-line"><b>Effacement au K7 :</b> '+esc(b.effacement)+'</p>':'')+
        (it.action?'<p class="pr-line"><b>Remarques :</b> '+esc(it.action).replace(/\n/g,'<br>')+'</p>':'')+
        '</div>';
      return;
    }
    rows+='<tr><td class="c">'+esc(f.code)+'<div class="t">'+esc(b?b.titre:f.titre)+'</div></td>'+
      '<td>'+esc(it.action||'—').replace(/\n/g,'<br>')+'</td>'+
      '<td>'+esc(it.pieces||'—')+'</td>'+
      '<td class="n">'+esc(it.temps||'')+'</td>'+
      '<td class="n">'+esc(it.prix||'')+'</td></tr>';
  });
  if(!rows)rows='<tr><td colspan="5">Aucun défaut retenu dans ce rapport.</td></tr>';
  const head=mode==='moi'?"Rapport d'intervention":'Procédure de réparation à suivre';
  const sub=mode==='moi'?"Intervention réalisée à l'atelier":'Marche à suivre pour un tiers';
  let h='<div class="pr"><div class="pr-top"><div><div class="pr-title">'+head+'</div><div class="pr-sub">'+sub+'</div></div><div class="pr-k7">K7</div></div>';
  h+='<table class="pr-meta"><tr><td><b>Véhicule</b><br>'+esc(v.marque)+' '+esc(v.modele)+'</td><td><b>Année</b><br>'+esc(v.annee||'—')+'</td><td><b>VIN</b><br>'+esc(v.vin||'—')+'</td></tr>'+
     '<tr><td><b>Kilométrage</b><br>'+esc(fx.km||v.odo||'—')+'</td><td><b>Date</b><br>'+esc(fx.date||'')+'</td><td><b>Destinataire</b><br>'+esc(fx.client||'—')+'</td></tr>'+
     '<tr><td colspan="3"><b>Rapport K7</b><br>'+esc(r.date||'—')+' — '+r.faults.length+' défaut(s) relevé(s)</td></tr></table>';
  if(mode==='moi'){
  h+='<table class="pr-items"><thead><tr><th>Défaut</th><th>'+(mode==='moi'?'Action réalisée':'Procédure à suivre')+'</th><th>'+(mode==='moi'?'Pièces':'Pièces à prévoir')+'</th><th>Temps</th><th>Coût</th></tr></thead><tbody>'+rows+'</tbody></table>';
  } else {
    h+=blocks||'<p>Aucun défaut retenu dans ce rapport.</p>';
  }
  h+='<div class="pr-notes"><div><b>'+(mode==='moi'?'Essai routier':'Essai après intervention')+'</b> '+esc(fx.essai||'—')+'</div>'+
     '<div><b>Codes effacés et relus</b> '+esc(fx.codes||'—')+'</div>'+
     (fx.observations?'<div><b>Observations</b><br>'+esc(fx.observations).replace(/\n/g,'<br>')+'</div>':'')+
     (mode==='moi'&&fx.garantie?'<div><b>Garantie</b> '+esc(fx.garantie)+'</div>':'')+'</div>';
  h+='<div class="pr-sign"><div>Fait à ...................., le '+esc(fx.date||'')+'</div><div>Réalisé par Lesouiri7 · 0745239087</div><div>'+(mode==='moi'?"Cachet de l'atelier":'Pour le garage')+'</div></div>';
  h+='<div class="pr-foot">Établi avec K7 Atelier · '+(mode==='moi'?'Document remis au client':'Document remis au garage ou au propriétaire')+'</div></div>';
  const area=document.getElementById('print-area');
  area.innerHTML=h;
  window.print();
}

/* ---------- routeur ---------- */
function render(){
  const h=location.hash||'#/garage';
  const p=h.replace('#/','').split('/');
  if(p[0]==='vehicule'&&p[1])return viewVehicule(p[1]);
  if(p[0]==='defaut'&&p[1]&&p[2]&&p[3])return viewDefaut(p[1],p[2],decodeURIComponent(p[3]));
  if(p[0]==='rapport'&&p[1]&&p[2])return viewRapport(p[1],p[2]);
  if(p[0]==='defauts')return viewDefauts();
  if(p[0]==='guide')return viewGuide();
  if(p[0]==='plus')return viewPlus();
  return viewGarage();
}
window.addEventListener('hashchange',function(){render();window.scrollTo(0,0);});
render();
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.deferredPrompt=e;});
if('serviceWorker' in navigator){
  window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});
}
})();
