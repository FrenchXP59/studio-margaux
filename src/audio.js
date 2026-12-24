import {motion} from './pose.js'
import {localLight} from './light.js'

// Use the same half-cycle as the illustrated standing movement, including
// the adjusted cadence when the block isn't a multiple of eight seconds.
export function instruction(p){
  if(p.id==='reach'){
    const cycle=p.seconds/motion('reach',0,p.seconds).cycles
    const down=cycle*.515
    if(p.time>=down)return {name:'lower',at:down}
  }
  if(['prepare','kneesDown'].includes(p.id)&&p.time>=p.seconds-4)
    return {name:'up',at:p.seconds-4}
  return {name:p.id,at:0}
}

export function seaMix(mode,date){
  const light=localLight(mode,date)
  return {morning:Math.sqrt(light.morning),day:.72*Math.sqrt(light.day),
    gold:.23+.77*Math.sqrt(light.gold),night:.76*Math.sqrt(light.night)}
}

export function studioSound(files,warn){
  let ctx,bus,voice,token=0,last='',second=-1,active=false
  const decoded=new Map(),layers=new Map()
  function unlock(){
    try{
      if(!ctx){
        ctx=new AudioContext()
        bus=ctx.createGain()
        bus.connect(ctx.destination)
      }
      ctx.resume().catch(warn)
      return true
    }catch{warn();return false}
  }
  function buffer(name){
    if(!decoded.has(name)){
      const bytes=Uint8Array.from(atob(files[name]),c=>c.charCodeAt(0))
      decoded.set(name,ctx.decodeAudioData(bytes.buffer).catch(error=>{
        decoded.delete(name)
        throw error
      }))
    }
    return decoded.get(name)
  }
  function volume(){
    if(bus)bus.gain.setTargetAtTime(voice ? .18 : .46,ctx.currentTime,.21)
  }
  function quiet(){
    token++
    if(voice)voice.node.stop()
    voice=null
    volume()
  }
  async function say(name){
    quiet()
    const ticket=token
    try{
      const clip=await buffer(name)
      if(ticket!==token)return
      const node=ctx.createBufferSource()
      node.buffer=clip
      node.connect(ctx.destination)
      voice={node,name}
      node.onended=()=>{if(ticket===token){voice=null;volume()}}
      volume()
      node.start()
    }catch{if(ticket===token)warn()}
  }
  function nature(weights,time){
    for(const [name,weight] of Object.entries(weights)){
      let track=layers.get(name)
      if(!track&&weight>0){
        const gain=ctx.createGain()
        gain.gain.value=0
        gain.connect(bus)
        track={gain}
        layers.set(name,track)
        buffer(name).then(clip=>{
          if(layers.get(name)!==track)return
          const node=ctx.createBufferSource()
          track.node=node
          node.loop=true
          node.buffer=clip
          node.connect(gain)
          node.start(0,time%clip.duration)
        }).catch(()=>{if(layers.get(name)===track)warn()})
      }
      if(track)track.gain.gain.setTargetAtTime(weight,ctx.currentTime,.7)
    }
  }
  function clearBeds(){
    for(const layer of layers.values()){
      layer.node?.stop()
      layer.gain.disconnect()
    }
    layers.clear()
    second=-1
  }
  function stop(){
    active=false
    quiet()
    clearBeds()
    last=''
  }
  function start(settings){
    if(!settings.voice&&!settings.nature){stop();return}
    if(!unlock())return
    active=true
    if(!settings.voice){quiet();last=''}
    if(!settings.nature)clearBeds()
    volume()
  }
  function sync(p,settings){
    if(!active)return
    if(settings.voice){
      const {name,at}=instruction(p)
      const id=p.index+'-'+name
      if(id!==last){
        last=id
        if(p.time-at<.8)say(name)
        else quiet()
      }
    }
    const now=Math.floor(p.start+p.time)
    if(settings.nature&&now!==second){
      second=now
      nature(seaMix(settings.light),now)
    }
  }
  function suspend(){
    active=false
    if(ctx)ctx.suspend().catch(warn)
  }
  function preview(){
    stop()
    if(unlock())say('welcome')
  }
  return {start,sync,suspend,stop,preview}
}
