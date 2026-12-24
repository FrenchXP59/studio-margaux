// Absolute time keeps both drawings in a dissolve on the same blink.
// Unequal intervals and a faster closing stroke avoid a metronomic blink.
const blinks=[1.93,6.12,10.76,13.61,19.08,23.3,29.52,32.95,38.71,42.22,47.18,53.35,57.02]
function smoothUnit(t){
  const x=Math.min(1,Math.max(0,t))
  return x*x*(3-2*x)
}
export function blinkAt(time){
  const t=(time%61+61)%61
  const i=blinks.findIndex(at=>t>=at&&t<at+.4)
  if(i<0)return 0
  const dt=t-blinks[i],shut=.078+.009*(i%4)
  return smoothUnit(dt/shut)*(1-smoothUnit((dt-shut-.032)/(.137+.015*(i%5))))
}
export function expressionAt(time,up=0,side=0,down=0){
  const wave=Math.sin(time*1.14)+.46*Math.sin(time*2.35)
  return {
    blink:blinkAt(time),
    x:2.55*side+.28*wave,
    y:-1.85*up+1.6*down+.18*Math.cos(time*1.53),
    brow:1.75*up-.9*down+.33*wave,
    smile:.55+.36*Math.sin(time*.94)+.16*up
  }
}

// Work in the painted eye's own tangent frame. The catchlight moves with the
// iris, while the lash line pivots between fixed inner and outer corners.
function eye(g,img,model,x,y,angle,width,profile=false){
  const {blink,x:dx,y:dy}=model
  const scale=width/32
  g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale)
  g.save()
  g.beginPath();g.moveTo(-15,1);g.quadraticCurveTo(-1,-9,15,.6)
  g.quadraticCurveTo(-1,7,-15,1);g.clip()
  g.translate(profile?dx*.28:dx,dy)
  g.scale(1/scale,1/scale);g.rotate(-angle);g.translate(-x,-y)
  const r=Math.ceil(width*.76)
  g.drawImage(img,x-r,y-r,2*r,2*r,x-r,y-r,2*r,2*r)
  g.restore()
  if(blink>.001){
    const edge=-11+20*blink
    const skin=g.createLinearGradient(0,-8,0,6)
    skin.addColorStop(0,'#803d1e');skin.addColorStop(.48,'#c67340');skin.addColorStop(.77,'#df9050');skin.addColorStop(1,'#a74e26')
    g.globalAlpha=smoothUnit(blink*5)
    g.fillStyle=skin;g.beginPath();g.moveTo(-18,1)
    g.bezierCurveTo(-10,-9,9,-11,18,0);g.quadraticCurveTo(0,edge,-18,1);g.fill()
    g.save();g.clip();g.globalAlpha*=.29
    g.drawImage(seatedArt,713,148,30,17,-18,-9,36,16)
    g.restore()
    g.fillStyle='#522814';g.beginPath();g.moveTo(-18,.4)
    g.quadraticCurveTo(0,edge-2.1,17,0);g.quadraticCurveTo(-1,edge+1.7,-18,.4);g.fill()
    g.strokeStyle='#813e1c4d';g.lineWidth=.8;g.beginPath()
    g.moveTo(-13,-2);g.quadraticCurveTo(0,edge*.72-6,13,-3);g.stroke()
  }
  g.restore()
}

function frontExpression(g,model){
  // Use only the corresponding painted eyebrow and cheek in each local patch.
  for(const [x,y,a,w] of [[716,126,-.09,33],[779,115,-.16,34]]){
    const left=x<750
    g.save()
    g.beginPath();g.ellipse(x-2,y-15,23,9,a,0,Math.PI*2);g.clip()
    g.drawImage(seatedArt,x-28,y-29,52,29,x-28,y-29-model.brow,52,29)
    g.restore()
    eye(g,seatedArt,model,x,y,a,w)
    const cx=left?726:789,cy=left?182:170
    g.save();g.beginPath();g.ellipse(cx,cy,12,10,-.2,0,Math.PI*2);g.clip()
    g.drawImage(seatedArt,cx-15,cy-13,30,26,cx-15+(left?-.65:.65)*model.smile,cy-13-model.smile,30,26)
    g.restore()
  }
}

// Finger relaxation follows the palm, with a second, smaller joint at the tips.
export function handPose(lift,speed,side){
  const free=smoothUnit(lift*6)
  const curl=free*(.035+.073*Math.sin(Math.PI*lift)+.04*speed)
  return {wrist:side*free*(.048-.122*speed),base:side*curl,tip:side*(curl*.57+.025*free),thumb:-side*free*(.04+.035*lift)}
}
const gestureMasks=new Map()
function handPiece(g,img,mask,box){
  if(!gestureMasks.has(mask))gestureMasks.set(mask,new Path2D(mask))
  g.save();g.clip(gestureMasks.get(mask));g.drawImage(img,...box,...box);g.restore()
}
function pivotHand(g,x,y,angle){
  g.translate(x,y);g.rotate(angle);g.translate(-x,-y)
}
function seatedHand(g,img,arm){
  const {s,wrist,hand,lift,speed}=arm
  const left=s<0,m=handPose(lift,speed,s)
  const box=left?[0,286,226,113]:[1299,284,237,117]
  const draw=(l,r)=>handPiece(g,img,left?l:r,box)
  g.save();g.translate(...wrist);g.rotate(hand*Math.PI/180+m.wrist)
  g.translate(left?-188:-1342,-342)
  g.save()
  pivotHand(g,left?99:1434,337,m.base)
  g.save()
  pivotHand(g,left?51:1480,340,m.tip)
  draw('M0 300H62V361H0Z','M1470 301H1536V366H1470Z')
  g.restore()
  draw('M45 300H114V359H45Z','M1424 306H1486V362H1424Z')
  g.restore()
  draw('M93 300H184Q210 342 182 369H99Z','M1327 287H1442L1434 385H1327Q1316 338 1327 287Z')
  g.save();pivotHand(g,left?116:1417,350,m.thumb)
  draw('M62 348Q66 338 117 337L134 369Q61 368 62 348Z','M1403 339L1464 345Q1490 358 1454 364L1403 370Z')
  g.restore();g.restore()
}
