// Fixed eye landmarks on the original seated portrait. Only a similarity
// transform is allowed: the eyes, mouth and nose cannot drift independently.
export function faceFrame([x,y],[rightX,rightY]){
  const dx=rightX-x,dy=rightY-y
  return {x,y,angle:Math.atan2(dy,dx)-Math.atan2(-11,64),scale:Math.hypot(dx,dy)/Math.hypot(64,11)}
}
let portrait
function paintFeatures(g,eyes,model){
  if(!seatedArt.naturalWidth)return
  if(!portrait){
    portrait=document.createElement('canvas')
    portrait.width=180;portrait.height=208
    const c=portrait.getContext('2d')
    c.drawImage(seatedArt,660,37,180,208,0,0,180,208)
    c.translate(91,106);c.scale(76,88)
    const feather=c.createRadialGradient(0,0,0,0,0,1)
    feather.addColorStop(0,'black');feather.addColorStop(.71,'black');feather.addColorStop(1,'transparent')
    c.globalCompositeOperation='destination-in';c.fillStyle=feather;c.fillRect(-2,-2,4,4)
  }
  const {x,y,angle,scale}=faceFrame(...eyes)
  g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale)
  g.drawImage(portrait,-56,-89)
  g.translate(-716,-126)
  frontExpression(g,model);g.restore()
}

// Evaluate a damped follower directly from a short history of head angles.
// No mutable simulation state, even when resuming or seeking backwards.
export function hairSwing(angleAt,t){
  const now=angleAt(t)
  const lag=.57*(angleAt(t-.14)-now)+.31*(angleAt(t-.29)-now)+.12*(angleAt(t-.46)-now)
  return Math.max(-18,Math.min(18,lag*1.25))
}
function ponytail(g,source,root,angle,scale){
  g.save();g.translate(...root);g.rotate(angle*Math.PI/180);g.scale(scale,scale);g.translate(-59,-198)
  g.clip(tailMask??=new Path2D('M4 197Q43 187 74 195L88 242L52 293L35 395H0Z'))
  g.drawImage(source,0,180,92,221,0,180,92,221)
  g.restore()
}
let tailMask

// Paired light and shadow along the painted folds. Never transform the face,
// arms or silhouette when the fabric gathers above the waistband.
function folds(g,x,y,width,angle,inhale,tension){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(width/200,width/200)
  for(let i=0;i<3;i++){
    const half=76+i*6,dy=i*22+inhale*(5-i)
    const slope=tension*(9-i*2)
    for(const light of [false,true]){
      const offset=dy+(light?-3:1)
      const ink=g.createLinearGradient(-half,0,half,0)
      ink.addColorStop(0,'transparent');ink.addColorStop(.55,light?'#ffe9a442':'#24170655');ink.addColorStop(1,'transparent')
      g.fillStyle=ink;g.beginPath();g.moveTo(-half,offset+slope)
      g.quadraticCurveTo(-14,offset+19+6*inhale,half,offset-slope)
      g.quadraticCurveTo(-14,offset+9+4*inhale,-half,offset+slope);g.fill()
    }
  }
  g.restore()
}

// The pelvis and both hands stay put. The near elbow closes as the shoulder
// lowers. The far upper arm turns into depth above its planted forearm.
export function sideRoll(u){
  const hip=[761,1018],wrist=[716,1070],support=[597,1065]
  const angle=-.32*u
  const rotateAtHip=(x,y)=>[hip[0]+(x-hip[0])*Math.cos(angle)-(y-hip[1])*Math.sin(angle),
    hip[1]+(x-hip[0])*Math.sin(angle)+(y-hip[1])*Math.cos(angle)]
  const shoulder=rotateAtHip(698,927),far=rotateAtHip(610,982)
  const dx=wrist[0]-shoulder[0],dy=wrist[1]-shoulder[1]
  const a=Math.hypot(55,64),b=Math.hypot(37,79),d=Math.hypot(dx,dy)
  const alpha=Math.atan2(dy,dx)-Math.acos((a*a+d*d-b*b)/(2*a*d))
  const elbow=[shoulder[0]+a*Math.cos(alpha),shoulder[1]+a*Math.sin(alpha)]
  const beta=Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0])
  return {hip,angle,shoulder,far,support,wrist,elbow,upper:alpha-Math.atan2(64,55),lower:beta-Math.atan2(79,-37)}
}
