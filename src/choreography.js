import {sceneAt} from './engine.js'

// A shot is sampled from elapsed time, never from the previous frame.
// Seeking, skipping and restoring a session therefore give the same pose.
const ease=u=>{
  const x=Math.min(1,Math.max(0,u))
  return x*x*x*(10+x*(6*x-15))
}
export function shotAt(steps,p){
  const [scene,time]=sceneAt(steps,p)
  const {id,time:t,seconds:n,index}=p
  const shot=(view,move,at,depth=0,seconds=n)=>({view,move,at,depth,seconds,opacity:1})
  const plank=d=>shot('strength','plank',p.start+t,d)
  const seated=at=>shot('seated','seat',at)
  const table=at=>shot('table','table',at)
  // Change camera only between stationary poses. Avoid a double silhouette.
  function cut(from,to,mid,span=1.1){
    const x=t-mid
    return {...(x<0?from:to),opacity:ease(Math.abs(x)/span)}
  }
  if(id==='sitDown'){
    const stand=shot('standing','ground',t)
    const lower=shot('standing','squat',Math.min(4,Math.max(0,t-3)),0,8)
    return t<6.9?cut(stand,lower,1.5,.65):cut(lower,seated(t-n),8)
  }
  if(id==='kneel'||id==='forearms'){
    // Reuse the painted child's pose in reverse, easing into the planted
    // hands at neutral. Breath continues across the next chapter boundary.
    const rate=id==='kneel'?.8:1.12
    const entry=table(Math.max(36,60-t*rate))
    entry.breath=t
    if(id==='kneel')return cut(seated(60+t),entry,3)
    return cut(entry,plank(1),23)
  }
  if(id==='prepare')return plank(1-ease((t-11)/4))
  if(id==='plank')return plank(0)
  if(id==='kneesDown')return plank(ease(t/3.5)-ease((t-n+4)/4))
  if(id==='turnBack')return cut(plank(ease(t/3.5)),shot('strength','backRest',t),6)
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

function paintShot(canvas,shot){
  const {view,move,at,seconds,depth}=shot
  if(view==='table')renderTable(canvas,tableArt,atlas,at,shot.breath)
  else if(view==='seated')renderSeated(canvas,seatedArt,at)
  else if(view==='strength')renderStrength(canvas,strengthArt,move,at,depth)
  else renderFigure(canvas,atlas,move,at,seconds)
  canvas.style.opacity=String(shot.opacity)
}
