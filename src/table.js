// Sagittal chain in source pixels. The planted wrist and knee constrain
// the two ends of the spine until the transition onto the heels.
export function tableRig(t,breath=t){
  const rad=Math.PI/180
  const soft=(a,b)=>{
    const x=Math.max(0,Math.min(1,(t-a)/(b-a)))
    return x*x*x*(10+x*(6*x-15))
  }
  const along=([x,y],a,l)=>[x+l*Math.cos(a*rad),y+l*Math.sin(a*rad)]
  const cow=soft(6,11)-soft(11,17)+soft(17,23)-soft(23,29)
  const cat=soft(11,17)-soft(17,23)+soft(23,29)-soft(29,35)
  const fold=soft(36,43),rise=soft(48,55)
  const knee=[652,792]
  const thigh=-2-3*cat-61*fold-6*rise
  const hip=along(knee,thigh-90,394)
  const bend=.024*Math.sin(breath*Math.PI/3)+cat*1.52-cow*.49+.2+.38*fold-.56*rise
  const chord=583*sinc(bend/2)
  const wrist=[1231+98*fold,831]
  const dx=wrist[0]-hip[0],dy=wrist[1]-hip[1]
  const d=Math.hypot(dx,dy)
  const pitch=(Math.atan2(dy,dx)-Math.acos(Math.min(1,(d*d+chord*chord-490*490)/(2*d*chord))))/rad
  const angle=pitch*(1-rise)-83*rise
  const spine=u=>along(hip,angle+(u-1)*bend/2/rad,583*u*sinc(u*bend/2))
  function sinc(x){return x?Math.sin(x)/x:1}
  const shoulder=spine(1)
  const reach=Math.atan2(wrist[1]-shoulder[1],wrist[0]-shoulder[0])/rad
  const arm=reach*(1-rise)+68*rise-36*rise*(1-rise)
  const palm=along(shoulder,arm,490)
  const head=54+59*cat-36*cow+48*fold-97*rise
  return {knee,hip,thigh,spine,angle,bend,shoulder,palm,arm,head,rise,fold,cow,cat}
}
const tableCuts=new Map()
function renderTable(canvas,img,face,t,breath=t,rate=1,clockTime=t){
  const g=canvas.getContext('2d'),n=canvas.width
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,n,n)
  if(!img.naturalWidth||!face.naturalWidth)return
  const {hip,knee,thigh,spine,angle,bend,shoulder,palm,arm,head,rise,fold}=tableRig(t,breath)
  const z=n*.00058
  g.setTransform(z,0,0,z,n*.5,n*.91)
  g.translate(-807,-861)
  const r=Math.PI/180
  function bone(pos,pivot,a,mask,box,source=img,scale=1){
    if(!tableCuts.has(mask))tableCuts.set(mask,new Path2D(mask))
    g.save();g.translate(...pos);g.rotate(a*r);g.scale(scale,scale);g.translate(-pivot[0],-pivot[1])
    g.clip(tableCuts.get(mask))
    g.drawImage(source,...box,...box)
    g.restore()
  }
  function shadow(x,y,w,h,opacity){
    g.save();g.translate(x,y);g.scale(w,h)
    const grad=g.createRadialGradient(0,0,0,0,0,1)
    grad.addColorStop(0,'rgba(61,32,12,'+opacity+')');grad.addColorStop(1,'rgba(61,32,12,0)')
    g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()
  }
  shadow(680,844,780,60,.26)
  shadow(445,855,410,19,.67)
  shadow(palm[0]+82,858,158,17,.67*(1-rise))
  bone(knee,knee,0,'M80 706L575 737Q752 722 721 820L710 884H82Z',[60,700,700,187])
  bone(knee,[652,792],thigh+1,'M530 426Q543 286 657 295Q742 306 740 452L742 526L725 789Q709 861 643 856Q578 853 578 777L542 630Z',[520,286,235,590])
  // Each thoracic and lumbar segment follows the tangent to the circular arc.
  const count=16
  for(let i=0;i<count;i++){
    const u=(i+.5)/count,x=645+585*u,y=398-54*u
    const l=i?x-26:621,h=i===count-1?1239:x+26
    const top=x>1050?253:260
    if(x>1100){
      g.save()
      g.translate(...spine(u));g.rotate((angle+5.27+(u-.5)*bend/r)*r);g.translate(-x,-y)
      g.beginPath();g.moveTo(1000,220);g.lineTo(1250,220);g.lineTo(1250,351);g.quadraticCurveTo(1178,442,1100,496);g.lineTo(1000,510);g.closePath();g.clip()
      g.translate(x,y);g.rotate(-(angle+5.27+(u-.5)*bend/r)*r);g.translate(...spine(u).map(v=>-v))
    }
    bone(spine(u),[x,y],angle+5.27+(u-.5)*bend/r,
      `M${l} ${top}H${h}V${x<712?456:494}H${l}Z`,[l,top,h-l,245])
    if(x>1100)g.restore()
  }
  const vec=(p,a,l)=>[p[0]+Math.cos(a*r)*l,p[1]+Math.sin(a*r)*l]
  const neck=vec(shoulder,head-90,75)
  const tie=vec(neck,head-129,86)
  const lag=hairSwing(at=>tableRig(t+(at-t)*rate).head,t)
  ponytail(g,face,tie,head*.18+lag+2*Math.sin(breath*Math.PI/3),1.18)
  bone(neck,[112,270],head,'M0 0H271V220L159 250L149 310L84 299L87 209L55 198L0 140Z',[0,0,275,408],face,1.28)
  g.save();g.translate(...neck);g.rotate(head*r);g.scale(1.28,1.28);g.translate(-112,-270)
  eye(g,face,expressionAt(clockTime,0,0,Math.min(1,head/80)),198,125,-.33,20,true)
  g.restore()
  bone(palm,[1231,831],49*rise,'M1209 823L1259 823L1300 813L1453 813V886H1192Z',[1180,780,290,107])
  bone(shoulder,[1231,341],arm-90,'M1168 339Q1169 258 1233 269Q1309 277 1298 363L1290 767L1271 818Q1245 863 1207 831L1175 742L1176 389Z',[1162,250,156,591])
}
