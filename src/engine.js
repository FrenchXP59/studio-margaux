// Durations are in seconds. All steps, including transitions, share a single timeline.
export const moves = {
  ground:['La montagne','Sens tes pieds sur le sol, relâche les épaules.','Debout, pieds confortablement écartés. Garde les genoux souples et respire sans forcer.'],
  reach:['Bras vers le ciel','Inspire en levant les bras, expire en les abaissant.','Lève les bras sur les côtés, jusqu’à une hauteur confortable. Garde le dos long, sans creuser les reins.'],
  squat:['Demi-squat','Recule les hanches puis pousse dans tes pieds.','Pieds à largeur de bassin, talons au sol. Plie légèrement les genoux dans l’axe des pieds. Réduis la flexion si besoin.'],
  heel:['Montées sur pointes','Monte doucement sur les pointes, puis repose les talons.','Garde une chaise stable à portée de main pour l’équilibre. Regarde droit devant toi. Redescends lentement.'],
  rest:['Récupération','Relâche les bras et retrouve ton souffle.','Reste debout ou assieds-toi confortablement. Profite de cette pause avant la suite.'],
  calm:['Retour au calme','Respire à ton rythme, les épaules détendues.','Sens tes appuis et relâche les mains. Laisse ta respiration revenir naturellement.']
}
export const kinds = ['Yoga debout','Force & équilibre','Yoga et renfo']
export const names = ['Réveil sous les oliviers','Des appuis solides','Entre terre et mer']
export const periods = {reach:8,squat:6,heel:5}
export function routine(kind, minutes, gentle=false){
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
