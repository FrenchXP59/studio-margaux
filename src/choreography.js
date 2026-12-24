import {sceneAt} from './engine.js'

// A shot is sampled from elapsed time, never from the previous frame.
// Seeking, skipping and restoring a session therefore give the same pose.
const ease=u=>{
  const x=Math.min(1,Math.max(0,u))
  return Math.min(1,x*x*x*(10+x*(6*x-15)))
}
export function shotAt(steps,p){
  const [scene,time]=sceneAt(steps,p)
  const {id,time:t,seconds:n,index}=p
  const shot=(view,move,at,depth=0,seconds=n)=>({view,move,at,depth,seconds,clockTime:p.start+t,opacity:1})
  const plank=d=>shot('strength','plank',p.start+t,d)
  const seated=at=>shot('seated','seat',at)
  const table=at=>shot('table','table',at)
  // Change camera only between stationary poses. Avoid a double silhouette.
  function cut(from,to,mid,span=1.1){
    const x=t-mid
    return {...(x<0?from:to),opacity:ease(Math.abs(x)/span)}
  }
  // Match painted changes of perspective with brief, symmetric dissolves.
  function sequence(first,keys,end,last){
    let active=first
    for(let i=0;i<=keys.length;i++){
      const [mid,cell]=keys[i]||[end]
      const half=i===keys.length?.39:.27
      if(t<mid-half)return active
      const next=cell===undefined?last:shot('passage',cell,ease((t-mid)/((keys[i+1]?.[0]??end)-mid)))
      if(t<mid+half)return {...active,next,mix:ease((t-mid+half)/(2*half))}
      active=next
    }
    return active
  }
  if(id==='sitDown'){
    const stand=shot('standing','ground',t)
    const lower=shot('standing','lower',Math.min(4,Math.max(0,t-2.2)),0,8)
    if(t<2.2)return cut(stand,lower,1.5,.65)
    return sequence(lower,[[6,0],[8.6,1],[11,2],[13.2,3]],15.5,seated(t-n))
  }
  if(id==='kneel'||id==='forearms'){
    // Reuse the painted child's pose in reverse, easing into the planted
    // hands at neutral. Breath continues across the next chapter boundary.
    const rate=id==='kneel'?.8:1.12
    const entry=table(Math.max(36,60-t*rate))
    entry.breath=t
    entry.rate=-rate
    if(id==='kneel')return cut(seated(60+t),entry,3)
    return cut(entry,plank(1),23)
  }
  if(id==='prepare')return plank(1-ease((t-11)/4))
  if(id==='plank')return plank(0)
  if(id==='kneesDown')return plank(ease(t/3.5)-ease((t-n+4)/4))
  if(id==='turnBack')return sequence(plank(ease(t/3.5)),[[4,4],[6.5,5],[9.2,6],[12,7]],14.4,shot('strength','backRest',t))
  if(id==='backSit')return cut(shot('strength','backRest',t),seated(t-n),6)
  const result=shot(scene,id,time)
  if(scene==='standing'){
    const side=move=>move==='squat'||move==='heel'
    const prev=steps[index-1]?.[0],next=steps[index+1]?.[0]
    if(prev&&side(prev)!==side(id))result.opacity=ease(t/.48)
    if(next&&side(next)!==side(id))result.opacity*=ease((n-t)/.48)
  }
  return result
}

function drawPose(canvas,shot){
  const {view,move,at,seconds,depth,clockTime}=shot
  if(view==='passage')renderPassage(canvas,passageArt,move,at,clockTime)
  else if(view==='table')renderTable(canvas,tableArt,atlas,at,shot.breath,shot.rate,clockTime)
  else if(view==='seated')renderSeated(canvas,seatedArt,at,clockTime)
  else if(view==='strength')renderStrength(canvas,strengthArt,move,at,depth,shot.clockTime)
  else renderFigure(canvas,atlas,move,at,seconds,clockTime)
}

let passageLayer
function paintShot(canvas,shot){
  drawPose(canvas,shot)
  if(shot.next){
    if(!passageLayer||passageLayer.width!==canvas.width){
      passageLayer=document.createElement('canvas')
      passageLayer.width=passageLayer.height=canvas.width
    }
    drawPose(passageLayer,shot.next)
    const g=canvas.getContext('2d')
    g.save();g.resetTransform()
    g.globalCompositeOperation='destination-out'
    g.globalAlpha=shot.mix;g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height)
    g.globalCompositeOperation='lighter'
    g.drawImage(passageLayer,0,0);g.restore()
  }
  canvas.style.opacity=String(shot.opacity)
}
