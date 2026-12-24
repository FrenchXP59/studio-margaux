// Durations are in seconds. All steps, including transitions, share a single timeline.
export const moves = {
  sitDown:['Vers le tapis','Installe-toi en tailleur à ton rythme.','Prends le temps de changer de position. Utilise la pause si nécessaire.'],
  kneel:['À genoux','Passe doucement à quatre pattes.','Prépare les mains et les genoux sur le tapis.'],
  forearms:['Préparation','Passe sur les avant-bras, genoux au sol.','Prends le temps de trouver tes appuis avant la planche.'],
  prepare:['Avant la planche','Pose les avant-bras puis suis la montée.','Le décompte te laisse installer tes appuis. Margaux se soulève sur les quatre dernières secondes.'],
  plank:['Gainage','Garde le corps aligné, respire librement.','Pose les genoux ou termine la série dès que tu en ressens le besoin.'],
  kneesDown:['Pause au sol','Pose les genoux et relâche les épaules.','Profite de la pause avant de reprendre la planche.'],
  turnBack:['Sur le dos','Relâche la planche puis allonge-toi sur le dos.','Plie les genoux et pose les pieds à plat, bras le long du corps.'],
  bridge:['Pont fessier','Soulève le bassin puis redescends doucement.','Garde la tête posée et les pieds au sol. Choisis une amplitude confortable.'],
  backRest:['Repos sur le dos','Repose le bassin, pieds à plat.','Détends les épaules et respire librement.'],
  march:['Marche allongée','Soulève un pied puis l’autre, bassin stable.','Ramène le pied au sol avant de changer de côté. Réduis la hauteur si nécessaire.'],
  backSit:['Retour en assise','Passe par le côté pour revenir en tailleur.','Prends ton temps. Tu peux mettre la séance en pause.'],
  table:['À quatre pattes','Place les mains sous les épaules.','Pose les genoux sous les hanches, sur un tapis confortable.'],
  cow:['La vache','Inspire et ouvre doucement la poitrine.','Garde les bras stables et le regard légèrement vers l’avant.'],
  cat:['Le chat','Expire et arrondis le dos sans forcer.','Laisse la tête suivre le mouvement du dos.'],
  level:['Dos neutre','Reviens doucement au centre.','Respire librement et répartis les appuis.'],
  fold:['Vers les talons','Recule le bassin et allonge les bras.','Arrête la descente à une hauteur confortable.'],
  child:['L’enfant','Relâche la nuque et respire librement.','Ne force pas le contact du front avec le tapis.'],
  rise:['Redressement','Ramène les mains et redresse le buste.','Aide-toi des mains et remonte lentement.'],
  heels:['Assise sur les talons','Relâche les épaules et retrouve ton souffle.','Choisis une autre assise si tes genoux sont inconfortables.'],
  seat:['Assise en tailleur','Installe-toi en tailleur, les épaules souples.','Tu peux t’asseoir sur une couverture pliée. Laisse les genoux descendre sans appuyer.'],
  openSky:['Ouverture des bras','Inspire et ouvre les deux bras vers le ciel.','Monte les bras à une hauteur confortable. Respire à ton rythme, sans retenir le souffle.'],
  floatDown:['Descente des bras','Expire et laisse les bras redescendre.','Garde le dos long. Pose le bout des doigts de chaque côté, sans chercher à toucher le sol.'],
  liftLeft:['Bras gauche','Lève ton bras gauche, la main droite en appui.','Suis Margaux en miroir. La main droite reste légère et le coude souple.'],
  bendRight:['Vers la droite','Incline-toi doucement à droite.','Reste en appui sur les deux côtés du bassin. Évite de tirer sur la nuque.'],
  settleRight:['Retour au centre','Redresse-toi puis repose le bras gauche.','Reviens progressivement à la verticale. Relâche ton épaule gauche.'],
  liftRight:['Bras droit','Lève ton bras droit, la main gauche en appui.','Suis Margaux en miroir. La main gauche reste légère et le coude souple.'],
  bendLeft:['Vers la gauche','Incline-toi doucement à gauche.','Garde le bassin posé. Réduis le mouvement si la posture devient inconfortable.'],
  settleLeft:['Retour au centre','Redresse-toi puis repose le bras droit.','Reviens progressivement à la verticale. Laisse les épaules redescendre.'],
  still:['Instant de calme','Relâche les épaules et respire librement.','Prends le temps de déplier les jambes avant de te relever.'],
  ground:['La montagne','Sens tes pieds sur le sol, relâche les épaules.','Debout, pieds confortablement écartés. Garde les genoux souples et respire sans forcer.'],
  reach:['Bras vers le ciel','Inspire en levant les bras, expire en les abaissant.','Lève les bras sur les côtés, jusqu’à une hauteur confortable. Garde le dos long, sans creuser les reins.'],
  squat:['Demi-squat','Recule les hanches puis pousse dans tes pieds.','Pieds à largeur de bassin, talons au sol. Plie légèrement les genoux dans l’axe des pieds. Réduis la flexion si besoin.'],
  heel:['Montées sur pointes','Monte doucement sur les pointes, puis repose les talons.','Garde une chaise stable à portée de main pour l’équilibre. Regarde droit devant toi. Redescends lentement.'],
  rest:['Récupération','Relâche les bras et retrouve ton souffle.','Reste debout ou assieds-toi confortablement. Profite de cette pause avant la suite.'],
  calm:['Retour au calme','Respire à ton rythme, les épaules détendues.','Sens tes appuis et relâche les mains. Laisse ta respiration revenir naturellement.']
}
export const seatedSteps=['seat','openSky','floatDown','liftLeft','bendRight','settleRight','liftRight','bendLeft','settleLeft','still']
export const floorSession={kind:3,minutes:1}
export const tableSteps=['table','cow','cat','cow','cat','level','fold','child','rise','heels']
export const tableSession={kind:4,minutes:1}
export const isTable=c=>c.kind===tableSession.kind
export const isFloor=c=>c.kind===floorSession.kind||isTable(c)
export const strengthSession={kind:5,minutes:3}
export const completeSession={kind:6,minutes:10}
export const strengthSteps=[['prepare',15],['plank',15],['kneesDown',20],['plank',15],['turnBack',20],['bridge',30],['backRest',15],['march',30],['backRest',20]]
export const transitions=['sitDown','kneel','forearms','kneesDown','backSit']
export const isDemo=c=>c.minutes===1&&!isFloor(c)
export const kinds = ['Yoga debout','Force & équilibre','Yoga et renfo']
export const names = ['Réveil sous les oliviers','Des appuis solides','Entre terre et mer']
export const periods = {reach:8,squat:6,heel:5}
export function routine(kind, minutes, gentle=false){
  if(kind===strengthSession.kind)return strengthSteps
  if(kind===completeSession.kind)return [
    ['ground',20],['reach',40],['squat',24],['rest',16],['reach',20],
    ['sitDown',30], ...routine(3,1), ['kneel',30], ...routine(4,1),
    ['forearms',30], ...strengthSteps, ['backSit',30], ...routine(3,1)]
  if(kind===tableSession.kind)return tableSteps.map(id=>[id,6])
  if(kind===floorSession.kind) return seatedSteps.map(id=>[id,6])
  const pair=[['reach','ground'],['squat','heel'],['reach','squat']][kind]
  if(minutes===1) return [['ground',6],['reach',16],['rest',4],['squat',12],['rest',4],['heel',10],['calm',8]]
  const steps=[['ground',30],['reach',30]]
  for(let n=0;n<minutes-2;n++)
    steps.push([pair[n%2],gentle?30:40],['rest',gentle?30:20])
  return [...steps,['ground',30],['calm',30]]
}
export const duration = steps => steps.reduce((sum,[,n])=>sum+n,0)
export function position(steps,elapsed){
  let start=0
  for(const [index,[id,seconds]] of steps.entries()){
    if(elapsed<start+seconds) return {index,id,seconds,start,time:elapsed-start}
    start+=seconds
  }
  return null
}
export const clock = seconds => [Math.floor(seconds/60),Math.floor(seconds%60)].map(n=>String(n).padStart(2,'0')).join(':')
export function program(kind, length, gentle){
  return [0,1,2,3,4,5].map(i=>({kind:[0,1,2,0,1,2][(kind+i)%3],minutes:length,gentle,slot:i}))
}

// A movement's clock is relative to its own block even when a session resumes.
export function sceneAt(steps,p){
  for(const [key,ids] of [['table',tableSteps],['seated',seatedSteps]]){
    if(ids.includes(p.id)){
      let i=p.index
      while(i>0&&steps[i][0]!==ids[0])i--
      return [key,p.time+duration(steps.slice(i,p.index))]
    }
  }
  if(transitions.includes(p.id))return ['transition',p.time]
  if(strengthSteps.some(([id])=>id===p.id))return ['strength',p.time]
  return ['standing',p.time]
}
export const chapters=[
  [0,'Échauffement'],[120,'Yoga assis'],[210,'Chat-vache'],[300,'Renforcement'],[510,'Retour au calme']
]
export const chapterAt=t=>chapters.filter(([start])=>start<=t).at(-1)[1]
