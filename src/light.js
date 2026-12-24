// Local civil hours, independent of exercise timers and location services.
// The flat intervals preserve the original painting throughout midday.
export const lightHours={morning:8,day:13,gold:18.5,night:22}
export const lightNames={auto:'Automatique',morning:'Matin',day:'Journée',gold:'Fin de journée',night:'Soir'}
export function daylight(hour){
  const h=((hour%24)+24)%24
  function ramp(a,b){
    const u=Math.min(1,Math.max(0,(h-a)/(b-a)))
    return u*u*u*(10+u*(6*u-15))
  }
  const sunrise=ramp(5,7.5),noon=ramp(8,11),sunset=ramp(15.5,18.5),dusk=ramp(18.5,21)
  return {morning:sunrise-noon,day:noon-sunset,gold:sunset-dusk,night:1-sunrise+dusk}
}
export function localLight(mode,date=new Date()){
  return daylight(Object.hasOwn(lightHours,mode)?lightHours[mode]:
    date.getHours()+date.getMinutes()/60+date.getSeconds()/3600)
}
export function figureLight({morning,gold,night}){
  return 'brightness('+(1-.05*morning-.085*gold-.25*night)+') sepia('+(.09*morning+.23*gold+.08*night)+') saturate('+(1+.12*gold-.14*night)+')'
}
function lightBloom(g,x,y,w,h,color,amount){
  if(amount<=0)return
  g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha*=amount
  const glow=g.createRadialGradient(0,0,0,0,0,1)
  glow.addColorStop(0,color);glow.addColorStop(.46,color+'74');glow.addColorStop(1,color+'00')
  g.fillStyle=glow;g.fillRect(-1,-1,2,2);g.restore()
}
function solLantern(g,x,y,k){
  g.save();g.translate(x,y);g.scale(k,k)
  g.fillStyle='#281e21aa';g.beginPath();g.ellipse(3,1,29,4,0,0,2*Math.PI);g.fill()
  const bronze=g.createLinearGradient(-18,0,18,0)
  ;['#352531','#b38651','#5c3324','#d29a4c','#221c27'].forEach((color,i)=>bronze.addColorStop(i/4,color))
  g.lineWidth=2;g.strokeStyle=bronze;g.fillStyle=bronze
  g.beginPath();g.arc(0,-65,7,0,Math.PI*2);g.stroke()
  g.fill(new Path2D('M-20 0L-18 -6L-19 -47L-23 -50L-9 -60L-6 -66H6L10 -60L23 -50L19 -47L18 -6L20 0Z'))
  const glass=g.createLinearGradient(0,-49,0,-6)
  glass.addColorStop(0,'#833c18');glass.addColorStop(.56,'#ffa53c');glass.addColorStop(1,'#d06b22')
  g.fillStyle=glass;g.fillRect(-16,-47,32,40)
  g.fillStyle='#fff2ae';g.fillRect(-6,-24,12,16)
  g.fill(new Path2D('M0 -37Q7 -23 0 -25Q-5 -26 0 -37'))
  g.fillStyle=bronze
  for(const p of [-11,9])g.fillRect(p,-48,2,42)
  g.fillRect(-17,-44,34,2)
  g.globalCompositeOperation='screen'
  lightBloom(g,0,-25,54,51,'#ffb438',.63)
  lightBloom(g,0,-26,13,16,'#fff6b0',.85)
  g.restore()
}
// Paint into a reusable background plate, before the branches and fabric
// move. All light sources therefore follow the original pigment and texture.
function lightTerrace(g,source,home,light){
  const {morning:m,gold:a,night:n}=light
  const h=home?1350:1080
  g.save();g.drawImage(source,0,0,1080,h)
  if(m+a+n<.00001){g.restore();return}
  g.scale(1,h/1080)
  const tint=(color,opacity,mode)=>{
    if(opacity<=0)return
    g.globalCompositeOperation=mode;g.globalAlpha=opacity;g.fillStyle=color;g.fillRect(0,0,1080,1080)
  }
  tint('#dfb5c5',m*.47,'multiply')
  tint('#fb8d41',a*.59,'multiply')
  const blue=g.createLinearGradient(0,0,0,1080)
  blue.addColorStop(0,'#1a2a59');blue.addColorStop(.35,'#385589')
  blue.addColorStop(.56,'#22416a');blue.addColorStop(1,'#283254')
  tint(blue,n,'multiply')
  tint('#142242',n*.29,'source-over')
  tint('#ffeecc',m*.045,'screen')
  g.globalAlpha=1;g.globalCompositeOperation='screen'
  // Light through the pergola and the bands of haze above the coastline.
  lightBloom(g,397,350,480,328,'#ffd9b2',.46*m)
  lightBloom(g,561,386,450,103,'#ffada0',.42*m)
  lightBloom(g,708,374,383,159,'#ff8752',a*.88)
  lightBloom(g,680,385,190,88,'#ffcb71',a*.65)
  lightBloom(g,555,409,420,100,'#d781a5',n*.21)
  lightBloom(g,437,522,141,94,'#ffbc85',m*.33)
  lightBloom(g,582,501,82,86,'#ffbc5f',a*.48)
  lightBloom(g,186,509,292,586,'#ffb252',a*.34)
  lightBloom(g,875,779,440,341,'#ff9741',a*.25)
  lightBloom(g,350,935,533,201,'#ffd799',m*.22)
  if(n>0){
    // Leave room for Margaux at the centre, with pools of reflected light on stone.
    for(const [x,y] of [[325,686],[878,683]]){
      lightBloom(g,x,y,168,174,'#ff892c',.66*n)
      lightBloom(g,x,y+55,94,105,'#ffb349',.35*n)
      lightBloom(g,x,y+184,222,72,'#e38938',.23*n)
    }
    lightBloom(g,531,home?665:796,367,349,'#ffac67',n*.24)
    lightBloom(g,124,403,182,397,'#ff9b4b',n*.39)
    lightBloom(g,404,272,168,262,'#acbeff',n*.21)
    for(const [x,y] of [[583,453],[603,462],[620,443],[658,438],[687,455],[722,437],[745,430],[770,440],[794,414],[839,421],[868,395],[887,405]]){
      lightBloom(g,x,y,6,5,'#ffb141',.48*n)
      g.globalAlpha=n*.88;g.fillStyle='#ffda88';g.fillRect(x-1,y-1,2.4,1.8)
    }
    g.globalCompositeOperation='source-over';g.globalAlpha=n
    solLantern(g,home?332:323,686,.87)
    solLantern(g,878,683,1.04)
  }
  if(home)reflectedLight(g,source,.49*n+.29*a+.32*m)
  g.restore()
}

// On the home painting Margaux is part of the background. Isolate the
// original brushwork once so the reflected light can reach her separately.
let heroSilhouette
function reflectedLight(g,source,opacity){
  if(opacity<.001)return
  if(!heroSilhouette){
    const c=document.createElement('canvas')
    c.width=c.height=680
    const ctx=c.getContext('2d')
    const edge=new Path2D(`M330 207L330 180Q297 155 284 106Q270 62 318 48
      Q385 35 400 109L386 148L417 204L474 232Q495 246 485 322L497 396
      L544 454L607 464L616 498L595 511Q616 563 550 599L499 626
      L497 653L381 650L300 635L190 648L194 622Q68 582 90 504L93 495
      L70 490L77 456L136 454L210 398L236 320Q229 238 257 234Z
      M277 343L249 426Q215 461 149 480L252 496L285 431Z
      M438 345L454 425Q490 465 543 490L465 499L430 426Z`)
    ctx.shadowBlur=14;ctx.shadowColor='#000';ctx.fill(edge,'evenodd');ctx.shadowBlur=0
    ctx.lineJoin='round'
    ctx.globalAlpha=.055
    for(let i=2;i<=10;i+=2){ctx.lineWidth=i;ctx.stroke(edge)}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-in'
    ctx.drawImage(source,-200,-570,1080,1350)
    heroSilhouette=c
  }
  g.save();g.resetTransform();g.globalCompositeOperation='source-over'
  g.globalAlpha=opacity;g.drawImage(heroSilhouette,200,570);g.restore()
}
