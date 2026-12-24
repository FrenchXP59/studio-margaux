// Fixed-camera seated flow. All distances use the coordinates of assise.webp.
// One master clock drives both sides, the breath and the spoken cues.
const radians=Math.PI/180
const unit=(a,len)=>[len*Math.cos(a*radians),len*Math.sin(a*radians)]
const add=([x,y],[u,v])=>[x+u,y+v]
const rotate=([x,y],a)=>[x*Math.cos(a*radians)-y*Math.sin(a*radians),x*Math.sin(a*radians)+y*Math.cos(a*radians)]
const sweep=(t,a,b)=>{
  const u=Math.min(1,Math.max(0,(t-a)/(b-a)))
  return u*u*u*(10+u*(6*u-15))
}
const arc=(t,a,b,c,d)=>sweep(t,a,b)-sweep(t,c,d)
export function seatedRig(t){
  const breathe=-Math.cos(t*Math.PI/3)
  const lean=arc(t,23.3,28.9,30,34.4)-arc(t,41.3,46.9,48,52.4)
  const tilt=lean*21
  const root=[766,706]
  const waist=add(root,rotate([0,-136],tilt*.46))
  const spine=tilt*1.1
  const chest=add(waist,rotate([0,-225-3*breathe],spine))
  const neck=add(chest,rotate([0,-92],spine))
  const head=spine*.74+.7*breathe
  const arms=[-1,1].map(s=>{
    const delay=s<0?0:18
    const liftAt=u=>arc(u,6,11.9,12.3,17.9)+arc(u,18+delay,23.9+delay,31.2+delay,36+delay)
    const lift=liftAt(t)
    const speed=(liftAt(t+.08)-liftAt(t-.08))/.056
    const shoulder=add(chest,rotate([s*(164-38*lift),6-27*lift],spine))
    const anchor=[766+s*380,679]
    const dx=s*(anchor[0]-shoulder[0]),dy=anchor[1]-shoulder[1]
    const d=Math.hypot(dx,dy)
    const upper=214,lower=198
    // Solve the elbow from the distance to the planted wrist. As the torso
    // travels towards that wrist the elbow opens away from the ribs.
    const axis=Math.atan2(dy,dx)/radians
    const joint=(a,b)=>Math.acos(Math.min(1,Math.max(-1,(d*d+a*a-b*b)/(2*d*a))))/radians
    const blend=(a,b,f)=>a+(b-a)*f
    const a=blend(axis-joint(upper,lower),-77+s*spine,lift)
    const b=blend(axis+joint(lower,upper),-83+s*spine*1.3,liftAt(t-.14))
    const hand=blend(67,-88+s*spine*1.55,liftAt(t-.26))
    const elbow=add(shoulder,unit(s*a+(s<0?180:0),upper))
    const wrist=add(elbow,unit(s*b+(s<0?180:0),lower))
    return {s,shoulder,elbow,wrist,a:s*a,b:s*b,hand:s*hand,lift,speed,anchor}
  })
  return {arms,head,neck,spine,waist,chest,root,tilt,breathe}
}
const floorPaths=new Map()
function renderSeated(canvas,sheet,t,clockTime=t){
  const g=canvas.getContext('2d')
  const size=canvas.width
  const model=seatedRig(t)
  const {arms,head,neck,spine,waist,chest,root,tilt}=model
  g.setTransform(1,0,0,1,0,0)
  g.clearRect(0,0,size,size)
  if(!sheet.naturalWidth)return
  const z=size*.000596
  g.setTransform(z,0,0,z,size/2,size*.942)
  g.translate(-766,-1005)
  function piece(pivot,target,angle,mask,box){
    if(!floorPaths.has(mask))floorPaths.set(mask,new Path2D(mask))
    g.save()
    g.translate(...target)
    g.rotate(angle*radians)
    g.translate(-pivot[0],-pivot[1])
    g.clip(floorPaths.get(mask))
    g.drawImage(sheet,...box,...box)
    g.restore()
  }
  function shade(x,y,w,h,opacity){
    g.save()
    g.translate(x,y)
    g.scale(w,h)
    const fog=g.createRadialGradient(0,0,0,0,0,1)
    fog.addColorStop(0,'rgba(63,31,14,'+opacity+')')
    fog.addColorStop(1,'rgba(63,31,14,0)')
    g.fillStyle=fog
    g.fillRect(-1,-1,2,2)
    g.restore()
  }
  shade(712,919,647,73,.52)
  shade(761,985,370,42,.61)
  shade(588,949,460,60,.26)
  const trailing=hairSwing(at=>seatedRig(at).head,t)
  const tie=add(neck,rotate([56,-59],head))
  ponytail(g,atlas,tie,-24+trailing-.54*head+1.7*model.breathe,.91)
  for(const arm of arms){
    const {s,shoulder,elbow,a,b,lift,anchor}=arm
    const l=s<0
    shade(anchor[0]+s*69,834,104,19,.49*(1-lift))
    const shoulderLight=g.createRadialGradient(...shoulder,4,...shoulder,58)
    shoulderLight.addColorStop(0,'#e69856')
    shoulderLight.addColorStop(1,'#ae5726')
    g.fillStyle=shoulderLight
    g.beginPath()
    const underarm=add(chest,rotate([s*125,106-24*lift],spine))
    const clavicle=add(chest,rotate([s*94,-48],spine))
    const attach=add(shoulder,rotate([s*18,25],spine))
    const top=add(shoulder,rotate([s*9,-37],spine))
    g.moveTo(...clavicle)
    g.lineTo(...top)
    g.lineTo(...attach)
    g.quadraticCurveTo(underarm[0]+s*16,underarm[1]-38,...underarm)
    g.closePath()
    g.fill()
    // The wrist follows the forearm with a short delay, then unfolds.
    seatedHand(g,sheet,arm)
    piece([l?388:1144,344],elbow,b,l?
      'M181 303L336 287Q390 303 407 319C432 345 405 384 373 379L183 374Q165 336 181 303Z':
      'M1147 313L1327 290Q1344 339 1327 383L1146 382C1102 381 1103 313 1147 313Z',l?[150,273,300,146]:[1083,268,283,150])
    piece([l?602:930,345],shoulder,a,l?
      'M392 313L559 292Q644 278 647 345Q640 384 577 386L390 377C344 377 345 313 392 313Z':
      'M927 297L1141 315C1184 315 1184 378 1141 378L957 391Q873 390 881 345Q884 295 927 297Z',l?[339,274,350,123]:[862,274,344,128])
  }
  // The head, chest, lumbar spine and pelvis pivot independently.
  piece([766,253],neck,head,'M599 0H908V281L851 291L814 265L700 275L599 283Z',[595,0,330,303])
  const track=arms.map(a=>a.lift+.14*a.speed)
  g.save();g.translate(...neck);g.rotate(head*radians);g.translate(-766,-253)
  frontExpression(g,expressionAt(clockTime,Math.max(...track),track[1]-track[0]))
  g.restore()
  piece([766,345],chest,spine,'M638 309L689 281L717 239L821 232L853 283L896 310Q925 361 903 458L916 594Q765 632 616 595L629 453Q611 368 638 309Z',[556,228,417,412])
  piece([766,706],root,tilt*.46,'M618 545Q766 524 910 545L936 749H592Z',[577,520,365,243])
  const gather=add(root,rotate([0,-105],tilt*.46))
  folds(g,...gather,224,tilt*.46*radians,model.breathe,tilt/21)
  piece(root,root,0,'M305 709H600Q770 751 931 709H1214V1024H305Z',[300,700,932,324])
}
