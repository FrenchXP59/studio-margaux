const root=document.querySelector('#root')
const $=s=>document.querySelector(s)
const icons={
  wave:'M2 7Q5 4 9 7T16 7T22 7 M2 12Q5 9 9 12T16 12T22 12 M2 17Q5 14 9 17T16 17T22 17',
  home:'M3 11 12 3 21 11V21H15V14H9V21H3Z',
  plan:'M3 5H21V21H3Z M7 3V7 M17 3V7 M3 10H21 M8 15L11 18 16 13',
  studio:'M9 7 17 12 9 17Z M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12',
  log:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
  me:'M2 21C2 12 22 12 22 21 M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7',
  play:'M6 4 20 12 6 20Z',pause:'M7 5H9V19H7Z M15 5H17V19H15Z',
  next:'M5 5 16 12 5 19Z M19 5V19',prev:'M19 5 8 12 19 19Z M5 5V19',
  back:'M20 12H4 M11 5 4 12 11 19',close:'M5 5 19 19 M19 5 5 19',
  sun:'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12 M12 1V4M12 20V23M1 12H4 M20 12H23 M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4',
  right:'M9 5 16 12 9 19',check:'M4 12 10 18 20 6',
  sound:'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16 M19 5Q25 12 19 19',
  mute:'M3 9H7L12 5V19L7 15H3Z M16 9 22 15M16 15 22 9'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="${['play','pause','next','prev'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`
const button=(action,label,cls='primary',alt='')=>`<button data-a="${action}" class="${cls}" ${alt?'aria-label="'+alt+'"':''}>${label}</button>`
const ib=(a,k,alt,cls='round')=>button(a,icon(k),cls,alt)
const tabs=['home','plan','studio','log','me']
const labels=['Accueil','Parcours','Studio','Journal','Profil']
const key='solea.v1'
let data={history:[],plan:null,voice:false,nature:false,session:null},volatile=false
try {Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{volatile=true}
function save(){
  try{localStorage.setItem(key,JSON.stringify(data))}catch{volatile=true}
}
const title=c=>c.kind===6?'Force et douceur':c.kind===5?'Renfo au tapis':isTable(c)?'Du chat à l’enfant':isFloor(c)?'Au rythme du souffle':isDemo(c)?'Un premier aperçu':names[c.kind]
const info=c=>c.kind===6?'Séance complète · 10 min':c.kind===5?'Renforcement au sol · 3 min':isTable(c)?'Yoga au sol · 1 min · Profil':isFloor(c)?'Yoga au sol · 1 min · En miroir':`${c.minutes===1?'Essai guidé':kinds[c.kind]} · ${c.minutes} min${c.minutes===1?'':c.gentle?' · Pauses longues':' · Pauses courtes'}`
const featured=()=>'<div class="yoga">'+button('complete',icon('play')+'Séance · 10 min','secondary floor-link')+button('power',icon('play')+'Renfo · 3 min','secondary floor-link')+'</div>'
const floorLink=()=>'<div class="yoga">'+button('table',icon('play')+'Chat-vache · 1 min','secondary floor-link')+button('floor',icon('play')+'Tailleur · 1 min','secondary floor-link')+'</div>'
const planNext=()=>data.plan?.items[data.plan.done]
let page='home',origin='home',config={kind:0,minutes:5,gentle:false},draft={},review={}
let current,started=0,running=false,raf,previousIndex=-1,lock,tip=false
const nav=tab=>'<nav>'+tabs.map((t,i)=>button(t,icon(t)+labels[i],tab===t?'active':'')).join('')+'</nav>'
const head=(title,back)=>`<header>${back?ib(back,'back','Retour','plain'):''}<h1>${title}</h1></header>`
const brand='<div class="brand">SOLÉA<small>Le studio de Margaux</small></div>'
const meta=s=>'<div class="meta">'+s+'</div>'
function draw(html,tab,stay=false){
  root.className=tab?'withtabs':''
  root.innerHTML=(volatile?'<div class="notice">Stockage indisponible. Garde cette page ouverte.</div>':'')+html+(tab?nav(tab):'')
  mountTerrace()
  if(!stay) window.scrollTo(0,0)
}
const row=(text,description,action,symbol='right')=>button(action,`<span>${text}<small>${description}</small></span>${icon(symbol)}`,'row')
const choice=(heading,field,options,value)=>`<fieldset><legend>${heading}</legend><div class="choices">${options.map(([k,label])=>`<button data-a="set:${field}:${k}" aria-pressed="${value===k}">${label}</button>`).join('')}</div></fieldset>`
function home(){
  const c=data.session?.config||planNext()||completeSession
  const which=data.session?'Reprendre':planNext()?'Séance '+(data.plan.done+1)+' sur 6':'Bonjour Margaux'
  draw(brand+'<div class="hero"></div><section>'+meta(icon('sun')+which)+
    '<h1>'+title(c)+'</h1><p>'+info(c)+'</p>'+
    (data.session?button('resume',icon('play')+'Reprendre la séance'):button('today',icon('play')+'Découvrir la séance'))+
    '<div class="quick">'+button('plan',icon('plan')+'Mon parcours','secondary')+button('studio',icon('studio')+'Séance libre','secondary')+'</div>'+
    button('power','Renforcement au sol · 3 min','secondary floor-link')+floorLink()+button('demo','Essayer les mouvements debout · 1 min','link')+'</section>','home')
}
function plan(){
  const p=data.plan
  let body=p?`<h2>Matins en mouvement</h2><p>${p.done} sur 6 séances terminées</p>
  <progress max="6" value="${p.done}"></progress>
  ${p.done===6?'<h3>Parcours terminé</h3>'+button('newplan','Recommencer un parcours'):button('today','Voir la prochaine séance')}
  ${p.items.map((c,i)=>row((i+1)+' · '+title(c),info(c)+(i<p.done?' · Terminée':i===p.done?' · À suivre':''),'slot:'+i,i<p.done?'check':'right')).join('')}
  ${p.done<6?button('newplan','Redéfinir mon parcours','link'):''}`:
  '<h2>Matins en mouvement</h2><p>Six rendez-vous à ton rythme, entre yoga debout et renforcement. Choisis par quoi commencer et la durée qui te convient.</p>'+button('newplan','Définir mon parcours')
  draw(head('Mon parcours')+'<div class="strip"></div><section>'+body+'</section>','plan')
}
function settings(isPlan,stay=false){
  const c=draft
  draw(head(isPlan?'Mon point de départ':'Séance libre',isPlan?'plan':null)+'<section>'+
    (!isPlan?featured()+floorLink():'')+
    choice(isPlan?'Par quoi veux-tu commencer ?':'Quelle pratique ?', 'kind',kinds.map((k,i)=>[i,k]),c.kind)+
    choice('Temps disponible','minutes',[5,8,10].map(n=>[n,n+' min']),c.minutes)+
    choice('Pauses entre les efforts','gentle',[[0,'20 secondes'],[1,'30 secondes']],+c.gentle)+
    '<div class="sheet">'+meta(isPlan?'Parcours · 6 séances':'Aujourd’hui')+'<h2>'+title(c)+'</h2><p>'+ (c.gentle?'30 s de mouvement, 30 s de pause.':'40 s de mouvement, 20 s de pause.')+' Échauffement et retour au calme inclus.</p></div>'+
    button(isPlan?'create':'preview',isPlan?'Créer mon parcours':'Voir ma séance')+
    (isPlan&&data.plan?'<p class="fine">Le nouveau parcours remplacera le précédent. Ton journal restera intact.</p>':'')+
    (!isPlan?button('demo','Essayer les mouvements debout · 1 min','link'):'')+'</section>',isPlan?'plan':'studio',stay)
}
function agenda(steps){
  const entry=([id,n])=>`<details><summary>${moves[id][0]}<b>${clock(n)}</b></summary><p>${moves[id][2]}</p></details>`
  if(config.kind!==6)return steps.map(entry).join('')
  let start=0
  const blocks=chapters.map(()=>[])
  for(const step of steps){
    blocks[chapters.findIndex(([,name])=>name===chapterAt(start))].push(step)
    start+=step[1]
  }
  return blocks.map((block,i)=>`<details class="block"><summary>${chapters[i][1]}<b>${clock(duration(block))}</b></summary>${block.map(entry).join('')}</details>`).join('')
}
function preview(){
  const steps=routine(config.kind,config.minutes,config.gentle)
  const blocked=data.session
  draw(head('Ta séance',origin)+'<section>'+meta(config.slot!=null?'Parcours · '+(config.slot+1)+' / 6':'Séance libre')+
    '<h2>'+title(config)+'</h2><p>'+info(config)+'</p>'+
    (config.kind===6?'<p>Échauffement debout, yoga en tailleur, chat-vache, renforcement et retour au calme. Prévois un tapis et de la place pour t’allonger.</p>':config.kind===5?'<p>Après ton échauffement, prépare un tapis pour deux planches, le pont fessier et la marche allongée.</p>':isTable(config)?'<p>Prépare ton tapis. Deux cycles de chat-vache précèdent la posture de l’enfant et le retour sur les talons.</p>':isFloor(config)?'<p>Installe-toi en tailleur sur ton tapis. Suis Margaux comme dans un miroir, en respirant à ton rythme.</p>':'')+'<p class="fine">Prototype à tester à l’écran.'+(config.kind===1?' Prévois une chaise stable pour les montées sur pointes.':'')+' Les mouvements et le programme restent à valider par un professionnel. Arrête en cas de douleur.</p>'+
    (blocked?'<p>Une séance est déjà en pause.</p>'+button('resume','Reprendre la séance en cours'):button('start',icon('play')+'Commencer ma séance'))+
    '<h3>Déroulé · '+clock(duration(steps))+'</h3>'+
    agenda(steps)+'</section>')
}
const feelings=['Fatiguée','Bien','Énergique'],efforts=['Facile','Juste bien','Difficile']
function journal(){
  let h=data.history
  const logged=h.filter(x=>!isDemo(x.config))
  const finished=logged.filter(x=>x.complete).length
  draw(head('Mon journal')+'<section><div class="sheet">'+meta('Temps de pratique')+'<h2>'+clock(logged.reduce((a,x)=>a+x.actual,0))+' <small>min : s</small></h2><p>'+finished+(finished>1?' séances terminées':' séance terminée')+' · hors essais</p></div>'+
    weekPanel(logged)+'<h3>Historique</h3>'+(h.length?h.map(x=>`<details><summary><span>${title(x.config)}<small>${new Date(x.date).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})} · ${x.complete?'Terminée':'Partielle'}</small></span><b>${clock(x.actual)}</b></summary><p>${info(x.config)}<br>${feelings[x.feel]||'Ressenti non renseigné'} · ${efforts[x.effort]||'Effort non renseigné'}${x.pain===1?'<br>Gêne signalée':''}</p></details>`).join(''):
    '<p>Ton premier bilan apparaîtra ici après la séance.</p>'+button('studio','Choisir une séance'))+'</section>','log')
}
function voiceButton(){
  return button('voice',icon(data.voice?'sound':'mute')+'Voix française · '+(data.voice?'activée':'désactivée'),'secondary')
}
function profile(){
  draw(head('Mon profil')+'<div class="portrait"></div><section><h2>Margaux</h2><p>Yoga et renforcement · SOLÉA</p>'+
    voiceButton()+button('nature',icon('wave')+'Sons de la terrasse · '+(data.nature?'activés':'désactivés'),'secondary')+
    '<p class="fine">La voix de SOLÉA accompagne tes mouvements. Oiseaux, cigales, vagues et grillons suivent la lumière pendant la séance.</p>'+
    '<h3 id="light-title">Lumière de la terrasse</h3><div class="light-preview"></div>'+
    '<div class="choices light-options" role="group" aria-labelledby="light-title">'+
    Object.entries(lightNames).map(([id,name])=>'<button data-a="light:'+id+'" aria-pressed="'+(id===(data.light||'auto'))+'">'+name+'</button>').join('')+
    '</div><p class="fine">En mode automatique, la lumière suit l’heure de ton téléphone.</p>'+
    (reducedTerrace.matches?'<p class="fine">Terrasse fixe · La réduction des animations est activée sur cet appareil.</p>':
      row('Terrasse '+(terraceEnabled()?'animée':'fixe'),data.stillTerrace?'Activer la brise et les reflets':'Immobiliser le décor sans changer la séance','terrace'))+
    row('Mon parcours','Changer de durée ou de pratique','plan')+
    '<h3>Sur cet appareil</h3><p class="fine" id="offline">'+offlineState()+'</p><p class="fine">Le journal et le parcours sont enregistrés dans ce navigateur uniquement. Un nettoyage du navigateur peut les supprimer.</p>'+
    row('Exporter ma sauvegarde','Journal et parcours · fichier JSON','backup')+
    row('Restaurer une sauvegarde','Remplacer le journal et le parcours','restore')+
    '<input hidden id="backupFile" type="file" accept=".json,application/json"><p class="fine">La sauvegarde contient tes ressentis en clair. Garde-la dans un emplacement privé. La séance en cours reste sur cet appareil.</p>'+
    button('erase','Effacer mes données','link')+'</section>','me')
}
const soundscape=studioSound(soundFiles,()=>{
  if(!$('#sound-error')){
    const note=document.createElement('small')
    note.id='sound-error'
    note.role='status'
    note.textContent='Son indisponible. Le guidage visuel reste actif.'
    ;($('.panel')||$('section')||root).prepend(note)
  }
})
async function awake(){
  try{
    if(!navigator.wakeLock)return
    const handle=await navigator.wakeLock.request('screen')
    if(!running)handle.release()
    else lock=handle
  }catch{}
}
function begin(resume){
  soundscape.stop()
  if(!resume){
    const steps=routine(config.kind,config.minutes,config.gentle)
    data.session={config,steps,total:duration(steps),elapsed:0,actual:0,skipped:false}
  }
  current=data.session
  config=current.config
  if(current.elapsed>=current.total||current.reviewing){finish();return}
  tip=false
  page='player'
  save()
  draw(`<div class="player"><div class="bar">${ib('exit','close','Fermer','plain')}<strong>${title(config)}</strong><span id="audio"></span></div>
  <progress id="progress" max="${current.total}" value="0"></progress>
  <div class="stage"><canvas id="figure" width="1080" height="1080" role="img"></canvas><div id="phase" hidden></div></div>
  <div class="panel"><div class="meta" id="step"></div><h2 id="movement"></h2>
  <div id="time"></div><div id="cue"></div>
  <div class="controls">${ib('prev','prev','Étape précédente','plain')}<span id="toggle"></span>${ib('next','next','Passer cette étape','plain')}</div>
  <div id="later"></div>
  <div class="foot">${button('tips','Conseils','link')}${button('finish','Terminer','link')}</div>
  <div id="tips"></div></div></div>`)
  updateVoice()
  if(resume) {previousIndex=-1;paint()}
  else play()
}
function updateVoice(){
  $('#audio').innerHTML=ib('voice',data.voice?'sound':'mute',data.voice?'Couper la voix':'Activer la voix','plain')+
    ib('nature','wave',data.nature?'Couper les sons de la terrasse':'Activer les sons de la terrasse','plain')
  for(const item of $('#audio').children)item.setAttribute('aria-pressed',String(!!data[item.dataset.a]))
}
function play(){
  tip=false
  soundscape.start(data)
  running=true
  previousIndex=-1
  started=performance.now()
  awake()
  tick()
}
function advance(){
  const now=performance.now()
  const delta=Math.min((now-started)/1000,current.total-current.elapsed)
  started=now
  current.elapsed+=delta
  current.actual+=delta
}
function pause(){
  cancelAnimationFrame(raf)
  if(running)advance()
  running=false
  soundscape.suspend()
  lock?.release().catch(()=>{})
  lock=null
  save()
  if(page==='player'&&current.elapsed<current.total)paint()
}
function tick(){
  if(!running)return
  advance()
  if(current.elapsed>=current.total){finish();return}
  paint()
  raf=requestAnimationFrame(tick)
}
let lastFrame=-1
function paint(){
  const {steps,elapsed,total}=current
  const p=position(steps,elapsed)
  if(!p)return
  if(running)soundscape.sync(p,data)
  const changed=previousIndex!==p.index
  const m=moves[p.id]
  if(changed){
    previousIndex=p.index
    save()
  }
  const frame=Math.floor(elapsed*60)
  if(changed||!running||frame!==lastFrame){
    lastFrame=frame
    const countdown=transitions.includes(p.id)||p.id==='prepare'
    const canvas=$('#figure')
    if(changed){
      const label=$('#phase')
      label.hidden=!countdown
      label.classList.toggle('change',countdown)
    }
    const shot=shotAt(steps,p)
    // Pausing in a camera cut must still show a readable pose.
    if(!running){
      shot.opacity=1
      if(shot.next)shot.mix=shot.mix<.5?0:1
    }
    const terrace=$('.stage .landscape')
    if(terrace)drawTerrace(terrace,elapsed)
    paintShot(canvas,shot)
    if(changed)canvas.setAttribute('aria-label',m[0])
  }
  if(!running||changed||$('#time').textContent!==clock(Math.ceil(p.seconds-p.time))){
    $('#step').textContent=config.kind===6?(running?chapterAt(elapsed):'Pause')+' · '+clock(Math.ceil(total-elapsed))+' restantes':(running?(transitions.includes(p.id)?'Transition · ':'Étape '):'Pause · ')+(p.index+1)+' / '+steps.length+' · '+clock(Math.ceil(total-elapsed))+' restantes'
    $('#movement').textContent=m[0]
    $('#cue').textContent=m[1]
    $('#progress').value=elapsed
    $('#time').textContent=clock(Math.ceil(p.seconds-p.time))
    if(!$('#phase').hidden)$('#phase').textContent=Math.ceil(p.seconds-p.time)+' s'
    $('#later').textContent=steps[p.index+1]?'Ensuite · '+moves[steps[p.index+1][0]][0]:'Ensuite · Ton bilan'
    $('#toggle').innerHTML=ib('toggle',running?'pause':'play',running?'Pause':'Reprendre')
    $('#tips').innerHTML=tip?'<div class="sheet">'+m[2]+'</div>':''
  }
}
function jump(dir){
  const was=running
  soundscape.stop()
  pause()
  const p=position(current.steps,current.elapsed)
  if(!p){finish();return}
  if(dir>0) current.skipped=true
  current.elapsed=dir>0?p.start+p.seconds:Math.max(0,p.start-(current.steps[p.index-1]?.[1]||0))
  tip=false
  save()
  if(current.elapsed>=current.total)finish()
  else if(was)play()
  else paint()
}
function finish(){
  soundscape.stop()
  pause()
  current.reviewing=true
  page='review'
  review={}
  save()
  bilan()
}
function bilan(stay=false){
  const complete=!current.skipped&&current.elapsed>=current.total
  draw(head('Mon bilan')+'<section><div class="sheet">'+meta(complete?'Séance terminée':'Séance partielle')+
    '<h2>'+title(config)+'</h2><p>'+clock(Math.floor(current.actual))+' de pratique'+(isDemo(config)?' · Essai':'')+'</p></div>'+
    choice('Comment te sens-tu ?','feel',feelings.map((v,i)=>[i,v]),review.feel)+
    choice('Et l’effort ?','effort',efforts.map((v,i)=>[i,v]),review.effort)+
    choice('Une gêne ou une douleur ?','pain',[[0,'Non'],[1,'Oui']],review.pain)+
    (review.pain?'<p>Arrête le mouvement concerné. En cas de douleur persistante, demande un avis médical.</p>':'')+
    (review.effort===2&&!review.pain&&config.kind<3?'<p>Pour ta prochaine séance libre, tu peux choisir des pauses de 30 secondes.</p>':'')+
    button('record','Enregistrer mon bilan')+
    (current.elapsed<current.total?button('continue','Retour à la séance','link'):'')+button('discard','Quitter sans enregistrer','link')+'</section>',null,stay)
}
function navigate(a){
  soundscape.stop()
  if(a==='studio'&&page!=='preview')draft={kind:2,minutes:5,gentle:false}
  page=a
  ;({home,plan,studio:()=>settings(false),log:journal,me:profile})[a]()
}
root.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  const [a,k,v]=btn.dataset.a.split(':')
  if(tabs.includes(a)){navigate(a);return}
  switch(a){
    case 'newplan':
      page='setup'; draft={kind:0,minutes:5,gentle:true};settings(true);break
    case 'set':
      if(page==='review'){review[k]=+v;bilan(true)}
      else{draft[k]=k==='gentle'?!!+v:+v;settings(page==='setup',true)}
      break
    case 'create':
      if(data.session?.config.slot!=null){alert('Termine d’abord la séance du parcours en pause.');return}
      if(data.plan&&!confirm('Remplacer ton parcours ? Le journal sera conservé.'))return
      data.plan={items:program(draft.kind,draft.minutes,draft.gentle),done:0}
      save();navigate('plan');break
    case 'complete':case 'power':case 'table':case 'floor':case 'today':case 'preview':case 'demo':case 'slot':
      origin=page
      if(a==='complete')config={...completeSession}
      else if(a==='power')config={...strengthSession}
      else if(a==='table')config={...tableSession}
      else if(a==='floor')config={...floorSession}
      else if(a==='slot'){
        config={...data.plan.items[+k]}
        if(+k!==data.plan.done)delete config.slot
      }else if(a==='demo')config={kind:2,minutes:1}
      else if(a==='preview')config={...draft}
      else config=planNext()||completeSession
      page='preview';preview();break
    case 'start': case 'resume': begin(a==='resume');break
    case 'toggle': if(running)pause();else {window.scrollTo(0,0);play();}break
    case 'tips':tip=!tip;pause();if(tip)$('#tips').scrollIntoView({block:'nearest'});break
    case 'exit':pause();navigate('home');break
    case 'finish':finish();break
    case 'next':case 'prev':jump(a==='next'?1:-1);break
    case 'continue':current.reviewing=false;begin(true);break
    case 'discard':
      if(confirm('Supprimer cette séance sans conserver le bilan ?')){data.session=null;save();navigate('home')}break
    case 'record':{
      const complete=!current.skipped&&current.elapsed>=current.total
      if(complete&&data.plan&&config.slot===data.plan.done)data.plan.done++
      data.history.unshift({config,date:Date.now(),actual:Math.floor(current.actual),complete,...review})
      data.session=null;save();navigate('log');break
    }
    case 'light':
      if(Object.hasOwn(lightNames,k)){
        data.light=k;save()
        for(const item of root.querySelectorAll('.light-options button'))item.setAttribute('aria-pressed',String(item===btn))
        const canvas=$('.light-preview canvas')
        if(terraceEnabled()&&canvas.light){
          canvas.previousLight=document.createElement('canvas')
          canvas.previousLight.width=canvas.previousLight.height=1080
          canvas.previousLight.getContext('2d').drawImage(canvas,0,0)
          canvas.switchTime=performance.now()
        }
        canvas.terraceMinute=null
        drawTerrace(canvas,canvas.terraceTick/24||0)
      }
      break
    case 'terrace':
      if(!reducedTerrace.matches){
        data.stillTerrace=!data.stillTerrace;save();profile()
      }
      break
    case 'voice':
    case 'nature':
      data[a]=!data[a]
      save()
      if(page==='player'){
        updateVoice()
        if(running){soundscape.start(data);paint()}
        else soundscape.stop()
      }else{
        profile()
        if(a==='voice'&&data.voice)soundscape.preview()
        else soundscape.stop()
      }
      break
    case 'backup':downloadBackup();break
    case 'restore':$('#backupFile').click();break
    case 'erase':
      if(confirm('Supprimer ton journal, tes réglages et ton parcours sur cet appareil ?')){
        data={history:[],plan:null,voice:false,nature:false,session:null};save();navigate('home')
      }break
  }
})
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(running)pause();else if(page!=='player')soundscape.stop()}})
window.addEventListener('pagehide',()=>{if(running)pause();else soundscape.stop()})
root.style.setProperty('--hero','url('+photos[1]+')')
root.style.setProperty('--portrait','url('+photos[0]+')')
root.style.setProperty('--scene','url('+photos[2]+')')
home()

function offlineState(){
  if(location.protocol==='file:')return 'Copie autonome ouverte depuis un fichier.'
  if(!('serviceWorker' in navigator))return 'Stockage hors connexion indisponible.'
  return offlineText
}
let offlineText='Préparation du mode hors connexion…'
function showOffline(text){
  offlineText=text
  if($('#offline'))$('#offline').textContent=text
}
if(location.protocol!=='file:'&&'serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready)
    .then(()=>showOffline('Séances disponibles hors connexion sur cet appareil.'))
    .catch(()=>showOffline('Mode hors connexion indisponible.'))
}

function weekPanel(logged){
  const days=weekStats(logged)
  const top=Math.max(1,...days.map(d=>d.time))
  const count=days.reduce((a,x)=>a+x.count,0)
  const total=days.reduce((a,x)=>a+x.time,0)
  return '<h3>Cette semaine</h3><div class="week">'+days.map((d,i)=>
    '<div class="'+(d.today?'today':'')+'"><small>'+ (d.time?clock(d.time):'–')+'</small><i style="height:'+Math.max(3,d.time/top*66)+'px"></i>'+['Lu','Ma','Me','Je','Ve','Sa','Di'][i]+'</div>').join('')+
    '</div><p class="fine">'+count+' séance'+(count===1?' terminée':'s terminées')+' · '+clock(total)+' de pratique</p>'
}
function downloadBackup(){
  const raw=JSON.stringify({format:'solea-journal-1',history:data.history,plan:data.plan})
  const url=URL.createObjectURL(new Blob([raw],{type:'application/json'}))
  const link=document.createElement('a')
  link.download='Solea-'+new Date().toISOString().slice(0,10)+'.json'
  link.href=url
  document.body.append(link);link.click();link.remove()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
}
root.addEventListener('change',async event=>{
  if(event.target.id!=='backupFile')return
  const file=event.target.files[0]
  event.target.value=''
  if(!file)return
  try{
    if(file.size>5*1024*1024)throw Error()
    const restored=readBackup(await file.text())
    if(data.session){alert('Termine la séance en pause avant de restaurer ton journal.');return}
    if(!confirm('Remplacer le journal et le parcours actuels par cette sauvegarde de '+restored.history.length+' bilan(s) ?'))return
    const next={...data,...restored}
    try{localStorage.setItem(key,JSON.stringify(next))}
    catch{alert('Stockage indisponible. Tes données actuelles restent inchangées.');return}
    data=next
    navigate('log')
  }catch{alert('Fichier SOLÉA non reconnu. Tes données restent inchangées.')}
})
