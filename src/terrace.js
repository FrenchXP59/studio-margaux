// Both compositions use 1080 design units across. Only the player is square.
const breezeAt=t=>.57*Math.sin(.93*t)+.26*Math.sin(1.67*t+.8)+.17*Math.sin(.42*t-1)
const puff=(time,start,length)=>{
  const phase=(time-start)/length
  return phase>0&&phase<1?Math.sin(phase*Math.PI)**2:0
}
export function courtyardAt(t){
  const cycle=t%37
  return {
    wind:breezeAt(t),
    shade:breezeAt(t-.35),
    nod:.076*puff(cycle,5,4.6)+.047*puff(cycle,23.4,6.1)+.007*Math.sin(t*1.52),
    earL:-.43*puff(cycle,2.1,1.08)-.26*puff(cycle,19.5,1.46)-.32*puff(cycle,31,.94),
    earR:.29*puff(cycle,3.04,.93)+.45*puff(cycle,13.7,1.3)+.26*puff(cycle,28,1.4)
  }
}
export function linenAt(t,u){
  // The hem is caught by the post. A delayed second wave travels down the fold.
  const freedom=Math.sin(Math.PI*u)**2
  return freedom*(6.5*breezeAt(t-u*1.9)+1.4*Math.sin(t*1.46-u*10))
}
const terraceLayouts=[
  {
    height:1080,
    cloth:[[174,446,560],[228,436,528],[270,361,505],[300,318,482],[335,307,431],[378,288,390],[430,265,334],[478,222,307],[515,220,274],[552,220,222]],
    water:[[343,469,482,493],[465,488,580,569],[583,486,663,506],[585,536,671,555]],
    leaves:[[831,263,634,242,837,335],[709,216,592,204,710,250],[808,190,576,165,819,205],[989,331,834,288,991,355]],
    horse:[955,463,1],floor:799
  },{
    height:1350,
    cloth:[[218,499,622],[274,489,601],[335,431,573],[383,407,550],[420,354,493],[468,323,454],[517,276,406],[565,264,362],[611,251,340],[655,250,302],[695,250,251]],
    water:[[390,573,581,608],[581,585,674,614],[612,653,674,670]],
    leaves:[[823,329,622,316,827,422],[711,267,585,250,713,319],[788,233,619,215,789,255],[987,413,837,362,992,446]],
    horse:[946,573,1.12],floor:996
  }
]
function terraceMask(g,path){
  g.beginPath()
  for(let i=0;i<path.length;i+=2)g.lineTo(path[i],path[i+1])
  g.closePath();g.clip()
}
function fabricStrips(profile){
  const strips=[]
  const top=profile[0][0],bottom=profile.at(-1)[0]
  for(let y=top;y<bottom;y++){
    const i=profile.findIndex(p=>p[0]>y)
    const [a,l,r]=profile[i-1],[b,x,z]=profile[i],u=(y-a)/(b-a)
    const left=Math.round(l+(x-l)*u)
    strips.push([left,y,Math.round(r+(z-r)*u)+(y>265&&y<450?32:14)-left,(y-top)/(bottom-top)])
  }
  return strips
}
function drawLinen(g,plate,rows,t){
  for(const [x,y,w,u] of rows){
    const shift=linenAt(t,u)
    g.drawImage(plate,x,y,w,1,x,y,w+shift,1)
  }
  // Diffuse, warm transmitted sunlight along the central translucent fold.
  const pos=rows[Math.floor(rows.length*.46)]
  g.save();g.translate(pos[0]+(pos[2]-14)*.6+linenAt(t,.46),pos[1])
  g.rotate(.63);g.scale(24,87)
  const glow=g.createRadialGradient(0,0,0,0,0,1)
  glow.addColorStop(0,'rgba(255,244,207,'+(.085+.064*breezeAt(t-1))+')')
  glow.addColorStop(1,'rgba(255,244,207,0)')
  g.fillStyle=glow;g.fillRect(-1,-1,2,2);g.restore()
}
function oliveBoughs(g,plate,layout,t){
  layout.leaves.forEach(([px,py,l,top,r,b],i)=>{
    const sway=.024*breezeAt(t-.22*i)+.005*Math.sin(t*2.7+i)
    g.save();g.translate(px,py);g.rotate(sway);g.translate(-px,-py)
    const h=b-top,w=r-l
    // Keep the thick branch fixed, flex only the hanging sprays.
    if(i===0)terraceMask(g,[l,top+6,px-68,top+1,px-21,py-5,px,py,px-3,b,l,b])
    else if(i===3)terraceMask(g,[l,top+13,r-42,top,r,py,r,b,l,b])
    else terraceMask(g,[l,top+3,r-28,top,px,py,r-8,b,l,b])
    g.drawImage(plate,l,top,w,h,l,top,w,h)
    g.restore()
  })
}
function seaLight(g,layout,t,light){
  g.save();g.fillStyle='rgb('+Math.round(255-59*light.night)+','+Math.round(254-33*light.night)+','+Math.round(227+28*light.night)+')'
  for(const [l,y,r,b] of layout.water){
    const count=Math.ceil((r-l)*(b-y)/155)
    for(let i=0;i<count;i++){
      const n=i*23.731+l
      const x=l+7+((i*.618034+.22)%1)*(r-l-14)
      const depth=((i*.414214+.21)%1)
      const phase=t*(1.12+.55*depth)+n
      const glint=Math.max(0,Math.sin(phase))**5
      if(glint<.01)continue
      const a=x+Math.sin(phase*.51)*3, v=y+depth*(b-y)+Math.cos(phase)*.7
      g.globalAlpha=glint*(.27+.25*depth)*(1-.57*light.night)
      g.beginPath();g.ellipse(a,v,(2+5*glint)*(.5+depth*.55),.55+glint*.56,0,0,Math.PI*2);g.fill()
      if(glint>.65){g.globalAlpha*=.57;g.fillRect(a-5,v+2,4,1)}
    }
  }
  g.restore()
}
function horseMotion(g,plate,layout,m){
  const [x,y,k]=layout.horse
  g.save();g.translate(x,y);g.scale(k,k)
  function sample(l,top,w,h){
    g.drawImage(plate,x+l*k,y+top*k,w*k,h*k,l,top,w,h)
  }
  // Nod about the poll. Padded contours include the background immediately
  // behind the muzzle, keeping the fence and the stationary neck untouched.
  g.rotate(m.nod)
  g.save()
  terraceMask(g,[-14,0,-13,-35,31,-35,34,-8,44,12,43,70,2,70,-1,47,-9,30])
  sample(-16,-36,62,108)
  g.restore()
  for(const [cx,cy,a] of [[-2,-12,m.earL],[19,-11,m.earR]]){
    g.save();g.translate(cx,cy);g.rotate(a);g.translate(-cx,-cy)
    terraceMask(g,[cx-8,cy-4,cx-16,cy-24,cx+17,cy-24,cx+9,cy-4,cx+3,cy+2,cx-4,cy+2])
    sample(cx-17,cy-25,36,29)
    g.restore()
  }
  g.restore()
}
function makeShade(){
  const stamp=document.createElement('canvas')
  stamp.width=540;stamp.height=180
  const g=stamp.getContext('2d')
  for(let i=0;i<35;i++){
    const x=(i*173)%540,y=(i*47)%180
    for(let j=0;j<9;j++){
      const a=i*3.5+j*2.4
      g.fillStyle='rgba(50,39,67,'+(.19+.08*Math.sin(a))+')'
      g.beginPath();g.ellipse(x+Math.cos(a)*j*4,y+Math.sin(a)*j*1.9,10+j*.55,2.2,a*.23,0,Math.PI*2);g.fill()
    }
  }
  const blurred=document.createElement('canvas')
  blurred.width=540;blurred.height=180
  const c=blurred.getContext('2d')
  c.filter='blur(2.6px)';c.drawImage(stamp,0,0)
  return blurred
}
function stoneShadows(g,layout,shade,m,light){
  const y=layout.floor
  g.save()
  g.beginPath()
  if(y===996){
    g.moveTo(0,1040);g.lineTo(232,1010);g.lineTo(278,1157);g.lineTo(730,1176)
    g.lineTo(825,1032);g.lineTo(1080,1100);g.lineTo(1080,1350);g.lineTo(0,1350)
  }else{
    g.moveTo(76,810);g.lineTo(390,800);g.lineTo(962,837);g.lineTo(1024,944);g.lineTo(1080,956);g.lineTo(1080,1080);g.lineTo(0,1080);g.lineTo(0,918)
  }
  g.closePath();g.clip()
  g.globalAlpha=(.38+.07*m.wind)*(1-.75*light.night)
  g.drawImage(shade,-36+12*m.shade,y-22+5*m.wind,1150,390)
  g.restore()
}
function createTerrace(image,home=false){
  const layout=terraceLayouts[home?1:0],rows=fabricStrips(layout.cloth)
  const plate=document.createElement('canvas')
  plate.width=1080;plate.height=layout.height
  let previous
  const shade=makeShade()
  return (canvas,t,light=daylight(13),still=false)=>{
    if(!previous||['morning','gold','night'].some(k=>light[k]!==previous[k])){
      lightTerrace(plate.getContext('2d'),image,home,light)
      previous=light
    }
    const g=canvas.getContext('2d')
    const m=courtyardAt(t)
    g.drawImage(plate,0,0)
    if(still)return
    drawLinen(g,plate,rows,t)
    oliveBoughs(g,plate,layout,t)
    seaLight(g,layout,t,light)
    horseMotion(g,plate,layout,m)
    stoneShadows(g,layout,shade,m,light)
  }
}

// Share the player's clock. Only the home screen and programme banner need
// their own frame callback. The static CSS image remains until decoding ends.
const reducedTerrace=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
const landscapes=[]
let terraceFrame=0,lightTimer=0
function terraceEnabled(){return !data.stillTerrace&&!reducedTerrace.matches}
function drawTerrace(canvas,seconds){
  const still=!terraceEnabled()
  const key=canvas.height===1350?1:0
  if(!landscapes[key]){
    const img=new Image()
    img.src=photos[key?1:2]
    landscapes[key]={img}
  }
  const layer=landscapes[key]
  if(!layer.img.naturalWidth){
    layer.img.onload=()=>{if(canvas.isConnected)drawTerrace(canvas,seconds)}
    return
  }
  const frame=still?0:Math.floor(seconds*24)
  const minute=Math.floor(Date.now()/15000)
  if(canvas.terraceMinute!==minute){
    canvas.terraceMinute=minute
    canvas.light=localLight(data.light)
    const player=canvas.parentElement?.querySelector('#figure')
    if(player)player.style.setProperty('--tone',figureLight(canvas.light))
  }else if(canvas.terraceTick===frame)return
  canvas.terraceTick=frame
  layer.render??=createTerrace(layer.img,!!key)
  layer.render(canvas,frame/24,canvas.light,still)
  if(canvas.previousLight){
    const u=Math.min(1,(performance.now()-canvas.switchTime)/1350)
    const g=canvas.getContext('2d')
    g.save();g.globalAlpha=1-u*u*(3-2*u);g.drawImage(canvas.previousLight,0,0);g.restore()
    if(u===1)canvas.previousLight=null
  }
}
function mountTerrace(){
  cancelAnimationFrame(terraceFrame)
  clearInterval(lightTimer)
  root.querySelector('canvas.landscape')?.remove()
  const host=root.querySelector('.hero,.strip,.stage,.light-preview')
  if(!host)return
  const canvas=document.createElement('canvas')
  canvas.className=terraceEnabled()?'landscape terrace':'landscape';canvas.setAttribute('aria-hidden','true')
  canvas.width=1080;canvas.height=host.matches('.hero')?1350:1080
  host.prepend(canvas)
  if(host.matches('.stage')){
    drawTerrace(canvas,current.elapsed)
    return
  }
  if(!terraceEnabled()){
    drawTerrace(canvas,0)
    lightTimer=setInterval(()=>drawTerrace(canvas,0),15000)
    return
  }
  const start=performance.now()
  function update(now){
    if(!canvas.isConnected)return
    drawTerrace(canvas,(now-start)/1000)
    terraceFrame=requestAnimationFrame(update)
  }
  update(start)
}
reducedTerrace?.addEventListener('change',()=>{
  if(page==='me')profile()
  else mountTerrace()
})
