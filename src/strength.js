// Sagittal linkage. The toes and elbow stay on the terrace. The knee travels
// around the ankle, then two intersecting circles close the chain at the shoulder.
export function plankRig(depth,seconds){
  const elbow=[386,944],ankle=[1425,847]
  const rotatePoint=([x,y],a,dx,dy)=>[x+dx*Math.cos(a)-dy*Math.sin(a),y+dx*Math.sin(a)+dy*Math.cos(a)]
  const shin=-.346*depth
  const knee=rotatePoint(ankle,shin,-360,-42)
  const breath=Math.sin(seconds*2*Math.PI/5)
  const bend=.024*breath+.23*depth
  const [vx,vy]=rotatePoint([348,39],bend,312,46)
  const dx=knee[0]-elbow[0],dy=knee[1]-elbow[1]
  const d=Math.hypot(dx,dy),arm=Math.hypot(19,224)
  const upper=Math.atan2(dy,dx)-Math.acos((d*d+arm*arm-vx*vx-vy*vy)/(2*d*arm))
  const shoulder=rotatePoint(elbow,upper,arm,0)
  const trunk=Math.atan2(knee[1]-shoulder[1],knee[0]-shoulder[0])-Math.atan2(vy,vx)
  const hip=rotatePoint(shoulder,trunk,348,39)
  return {elbow,ankle,knee,shoulder,hip,shin,trunk,thigh:trunk+bend,humerus:upper-Math.atan2(-224,19)}
}
// Fixed shoulder and ankle. Intersect the two limb circles to find the knee.
export function strengthRig(id,t){
  const cycle=(period)=>.5-.5*Math.cos(2*Math.PI*t/period)
  const lift=id==='bridge'?cycle(6):0
  const shoulder=[449,436], angle=-.49*lift
  const hip=[449+460*Math.cos(angle)+21*Math.sin(angle),436+460*Math.sin(angle)-21*Math.cos(angle)]
  return {shoulder,hip,angle,lift,legs:[0,1].map(side=>{
    const foot=id==='march'&&Math.floor(t/5)%2===side?cycle(5):0
    const ankle=[1169-100*foot,448-132*foot]
    const dx=ankle[0]-hip[0],dy=ankle[1]-hip[1]
    const d=Math.hypot(dx,dy),a=Math.atan2(dy,dx)-Math.acos((d*d+347*347-355*355)/(694*d))
    const knee=[hip[0]+347*Math.cos(a),hip[1]+347*Math.sin(a)]
    return {ankle,knee,a,b:Math.atan2(ankle[1]-knee[1],ankle[0]-knee[0]),foot}
  })}
}
const strengthMasks=new Map()
function renderStrength(canvas,img,id,time,depth=0,clockTime=time){
  const g=canvas.getContext('2d'),n=canvas.width
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,n,n)
  if(!img.naturalWidth)return
  const inhale=.5-.5*Math.cos(clockTime*2*Math.PI/5)
  const plank=id==='plank'||id==='prepare'
  const scale=n*(plank?.00060:.00066)
  g.setTransform(scale,0,0,scale,n/2,n*.905)
  g.translate(plank?-767:-752,plank?-980:-520)
  function shadow(x,y,w,h,opacity){
    g.save();g.translate(x,y);g.scale(w,h)
    const grad=g.createRadialGradient(0,0,0,0,0,1)
    grad.addColorStop(0,'rgba(55,30,10,'+opacity+')');grad.addColorStop(1,'rgba(55,30,10,0)')
    g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()
  }
  function draw(point,pivot,angle,path,box){
    if(!strengthMasks.has(path))strengthMasks.set(path,new Path2D(path))
    g.save();g.translate(...point);g.rotate(angle);g.translate(-pivot[0],-pivot[1])
    g.clip(strengthMasks.get(path))
    g.drawImage(img,...box,...box);g.restore()
  }
  if(plank){
    const {elbow,ankle,knee,shoulder,hip,shin,trunk,thigh,humerus}=plankRig(depth,time)
    shadow(735,967,770,49,.32);shadow(257,978,270,18,.61);shadow(1418,973,105,14,.62)
    shadow(knee[0],978,125,18,.47*depth)
    // Paint from distal supports towards the near shoulder. Rounded overlapping
    // cuts keep the texture of the original brush strokes through flexion.
    draw(ankle,ankle,0,'M1430 800H1510V1004H1348L1350 882L1351 841Q1406 833 1430 815Z',[1325,780,192,230])
    draw(ankle,ankle,shin,'M1010 732H1370L1449 829Q1462 895 1384 878L1280 920L1073 856Q990 848 1010 732Z',[1000,725,467,202])
    draw(hip,[753,759],thigh,'M694 643L1045 728Q1170 813 1085 849Q1056 862 1014 866L685 902Z',[680,634,465,280])
    draw(shoulder,[405,720],trunk,'M46 557H793Q912 742 792 866H442L426 810L356 778L304 785L297 826H40Z',[32,552,860,320])
    g.save();g.translate(...shoulder);g.rotate(trunk)
    folds(g,186,48,120,-Math.PI/2,2*inhale-1,depth)
    g.restore()
    draw(elbow,elbow,humerus,'M314 739L314 683Q405 600 482 700L424 938Q403 990 329 952L321 796Z',[302,630,190,355])
    draw(elbow,elbow,0,'M40 895L279 898L353 905Q409 916 409 985H42Z',[34,887,395,110])
    return
  }
  const {hip,angle,shoulder,legs,lift}=strengthRig(id,time)
  shadow(510,512,579,36,.52);shadow(1206,511,180,17,.5)
  function leg({ankle,knee,a,b,foot}){
    draw(ankle,[1169,448],foot*.2,'M1134 430Q1154 405 1189 430L1380 487V530H1090Z',[1090,330,300,206])
    draw(knee,[1070,112],b-1.285,'M1060 100Q1100 36 1148 95L1194 372L1200 451Q1162 496 1131 449L1036 202Z',[1025,35,206,480])
    draw(hip,[909,415],a+1.085,'M844 388Q853 340 877 318L979 34H1108Q1140 90 1065 158L1020 358Q1004 440 949 458Q846 455 844 388Z',[814,24,345,444])
  }
  g.save();g.translate(30,-11);g.filter='brightness(.79)';leg(legs[1]);g.restore()

  draw([0,0],[0,0],0,'M47 196H398L479 430L409 519H50Z',[41,180,450,359])
  eye(g,img,expressionAt(clockTime),266,299,-1.07,19,true)
  g.save();g.translate(...shoulder);g.rotate(angle);g.translate(-449,-436)
  const cloth=g.createLinearGradient(0,394,0,511)
  cloth.addColorStop(0,'#645a37');cloth.addColorStop(1,'#362f20')
  g.fillStyle=cloth;g.beginPath();g.moveTo(420,420);g.lineTo(834,365);g.lineTo(855,488);g.quadraticCurveTo(604,478,460,506);g.fill()
  g.save();g.clip();g.globalAlpha=.64
  g.drawImage(img,543,349,240,64,419,392,450,119)
  g.restore()
  g.fillStyle='#393321';g.beginPath();g.ellipse(895,414,102,81,0,0,Math.PI*2);g.fill()
  g.restore()
  // Rib cage expands about the shoulder. The pelvis, hands and head stay anchored.
  g.save();g.translate(...shoulder);g.rotate(angle);g.scale(1,1+.055*inhale);g.rotate(-angle);g.translate(-449,-436)
  draw(shoulder,shoulder,angle,'M372 437L474 299L831 293L882 360Q930 401 895 459L663 452L540 413L461 395L424 475Z',[362,248,610,235])
  g.restore()
  g.save();g.translate(...shoulder);g.rotate(angle)
  folds(g,235,-56,107,-Math.PI/2,2*inhale-1,lift)
  g.restore()
  leg(legs[0])
  draw([0,0],[0,0],0,'M384 441Q450 322 541 418L667 454L743 445L871 469L1003 486L1071 505V532H377Z',[370,341,720,196])
}
