import {periods} from './engine.js'
// Orthographic articulated character. Coordinates in the painted atlas are pixels.
// Each bone has a rigid local coordinate system; child transforms share a joint.
const deg=Math.PI/180
const turn=([x,y],angle,[dx,dy])=>[
  x+dx*Math.cos(angle*deg)-dy*Math.sin(angle*deg),
  y+dy*Math.cos(angle*deg)+dx*Math.sin(angle*deg)
]
export function motion(id,time,length){
  const period=periods[id]||6
  const cycles=Math.max(1,Math.round(length/period))
  const phase=time*cycles/length
  const t=phase-Math.floor(phase)
  const soft=x=>0.5-0.5*Math.cos(Math.PI*Math.min(1,Math.max(0,x)))
  // Allow the heels to settle and a short hold at full extension.
  const up=id==='heel'?.39:id==='squat'?.5:.48
  const down=id==='heel'?.49:up+.035
  const amount=t<down?soft(t/up):1-soft((t-down)/(1-down))
  return {amount,phase,cycles,t,breath:Math.sin(time*Math.PI/3)}
}
export function sideSkeleton(id,m){
  const squat=id==='squat'||id==='lower'?m.amount:0
  const heel=id==='heel'?m.amount:0
  const low=id==='lower'
  const shin=squat*(low?33:18), thigh=-squat*(low?103:38), trunk=squat*(low?34:28)
  const toe=[207,1496],foot=heel*29
  const ankle=turn(toe,foot,[-108,-64])
  const knee=turn(ankle,shin,[10,-359])
  const hip=turn(knee,thigh,[15,-346])
  const shoulder=turn(hip,trunk,[-18,-390-m.breath*5])
  return {ankle,knee,hip,shoulder,shin,thigh,trunk,foot,toe,squat,heel}
}

const masks=new Map()
function renderFigure(canvas,atlas,id,time,length,clockTime=time){
  const ctx=canvas.getContext('2d')
  const m=motion(id,time,length)
  const side=id==='squat'||id==='heel'||id==='lower'
  ctx.setTransform(1,0,0,1,0,0)
  ctx.clearRect(0,0,canvas.width,canvas.height)
  if(!atlas.naturalWidth)return
  const size=canvas.width
  const scale=size*(side?.00054:.000488)
  ctx.setTransform(scale,0,0,scale,size*.5,size*.905)
  ctx.translate(side?-134:-798,-1500)
  function local(target,rotation,pivot,fn){
    ctx.save()
    ctx.translate(...target)
    ctx.rotate(rotation*deg)
    ctx.translate(-pivot[0],-pivot[1])
    fn()
    ctx.restore()
  }
  function cut(path,x,y,w,h){
    if(!masks.has(path))masks.set(path,new Path2D(path))
    ctx.save()
    ctx.clip(masks.get(path))
    ctx.drawImage(atlas,x,y,w,h,x,y,w,h)
    ctx.restore()
  }
  function shadow(x,y,w,h,opacity){
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(w,h)
    const grad=ctx.createRadialGradient(0,0,0,0,0,1)
    grad.addColorStop(0,'rgba(63,35,16,'+opacity+')')
    grad.addColorStop(1,'rgba(63,35,16,0)')
    ctx.fillStyle=grad
    ctx.fillRect(-1,-1,2,2)
    ctx.restore()
  }
  if(!side){
    const lift=id==='reach'?m.amount:0
    const breath=id==='reach'?lift*1.6:Math.sin(2*Math.PI*m.phase)
    const rise=breath*5
    shadow(784,1499,358,37,.37)
    shadow(559,1484,420,52,.16)
    // Legs rotate out from the hips to keep a stable base, with feet grounded.
    for(const sign of [-1,1]){
      const x=sign<0?735:865
      const angle=-sign*5.2
      const pivot=[x,783]
      const foot=turn(pivot,angle,[sign<0?33:-39,717])
      shadow(foot[0],foot[1],95,18,.66)
      local(pivot,angle,pivot,()=>cut(sign<0?
        'M630 695L796 697L796 1030L794 1220L796 1350L795 1529H620Z':
        'M798 697H950V1529H796L794 1220L796 1030Z',615,680,360,850))
    }
    cut('M654 658L936 658L951 769Q893 791 800 792Q726 792 649 768Z',635,655,340,145)
    // Clavicles travel upward as the arms open. Elbows soften near shoulder height.
    function arm(sign){
      const left=sign<0
      const root=left?[669,341]:[933,337]
      const delta=-sign*(155*lift)
      const shoulder=[root[0]-sign*24*lift,root[1]-rise-34*lift*lift]
      local(shoulder,delta,root,()=>{
        cut(left?'M617 307Q660 282 691 292Q713 300 711 332L691 459L676 548Q635 582 587 548Z':
          'M891 325Q896 278 944 292L998 310L1001 546Q971 580 921 549L913 459Z',left?590:867,271,140,313)
        const elbow=left?[646,534]:[949,532]
        local(elbow,sign*8*Math.sin(lift*Math.PI),elbow,()=>{
          cut(left?'M597 532Q642 491 679 528L670 635L623 747L558 747L555 675Z':
            'M916 527Q958 493 1003 523L1024 736H958L920 591Z',left?532:910,500,left?160:114,250)
          const speed=Math.sin(2*Math.PI*m.t)
          const wrist=left?[585,734]:[994,728]
          local(wrist,sign*(6*speed+1.5*breath),wrist,()=>{
            cut(left?'M554 723H624L624 856L593 840H540Z':'M966 716H1024V827H974L953 854L950 797Z',left?540:944,716,left?84:80,140)
            const knuckles=left?[577,813]:[994,814]
            local(knuckles,sign*(12*lift+4*speed+1.25*breath),knuckles,()=>{
              cut(left?'M538 802H586L590 850L625 858V910H538Z':'M983 804H1020V906H949V858L977 842Z',left?538:940,795,90,120)
            })
          })
        })
      })
    }
    for(const sign of [-1,1]){
      const x=sign<0?691:910
      const light=ctx.createRadialGradient(x,310,4,x,360,69)
      light.addColorStop(0,'#f8b66f')
      light.addColorStop(1,'#a45224')
      ctx.fillStyle=light
      ctx.beginPath()
      ctx.ellipse(x,344-rise-28*lift,41,45,0,0,Math.PI*2)
      ctx.fill()
    }
    arm(-1);arm(1)
    local([798,668-rise*.3],0,[798,668],()=>{
      cut('M642 676L681 590L691 458Q709 352 711 285L753 230L855 230L898 288Q896 357 913 458L914 535L938 654L940 686H645Z',645,233,300,478)
    })
    folds(ctx,799,533-rise,180,0,breath,lift*.4)
    local([794,238-rise],.85*breath,[794,238],()=>{
      cut('M644 0H934V255L867 273L848 245L756 251L723 264L652 244Z',645,0,290,285)
      paintFeatures(ctx,[[733,133],[782,115]],expressionAt(clockTime,lift))
    })
    return
  }
  const {ankle,knee,hip,shoulder,shin,thigh,trunk,foot,toe,squat,heel}=sideSkeleton(id,m)
  shadow(18,1487,475,42,.22)
  shadow(149+heel*48,1494,165-heel*89,20,.75)
  shadow(211,1470,161,19,.49)
  function leg(){
    local(toe,foot,toe,()=>cut('M42 1438Q97 1389 151 1426L268 1463V1535H28Z',20,1360,260,176))
    local(ankle,shin,[99,1432],()=>cut('M65 1070C67 1007 152 1016 154 1074Q156 1154 180 1190L130 1429Q95 1470 60 1427L10 1188Z',5,1012,175,465))
    local(hip,thigh,[124,727],()=>cut('M26 716C36 652 85 640 154 660Q209 677 216 758L238 910L154 1063C154 1125 69 1133 67 1060L6 812Z',0,620,245,526))
  }
  function arm(far){
    const swing=88-88*squat-4*heel+1.25*m.breath*(1-squat)
    const root=far?[shoulder[0]+25,shoulder[1]+4]:shoulder
    local(root,swing,[106,337],()=>{
      cut('M62 336Q66 286 140 288Q226 313 273 301L305 283Q337 332 299 368L153 374Q65 393 62 336Z',40,270,300,126)
      const pivot=[282,334]
      local(pivot,-9*(1-squat),pivot,()=>{
        if(far){
          ctx.beginPath()
          ctx.rect(235,306,380,38)
          ctx.rect(236,279,179,27)
          ctx.rect(236,344,179,27)
          ctx.clip()
        }
        cut('M267 304Q244 337 268 359L606 377L609 278L315 278Z',232,270,384,115)
        if(far){
          ctx.drawImage(atlas,409,306,25,39,432,306,37,39)
        }
      })
    })
  }
  ctx.save()
  ctx.translate(42,-15)
  ctx.filter='brightness(0.79)'
  leg()
  ctx.restore()
  arm(true)
  leg()
  local(hip,trunk,[124,727],()=>{
    const fabric=ctx.createLinearGradient(149,369,207,405)
    fabric.addColorStop(0,'#534726')
    fabric.addColorStop(1,'#aa8d4a')
    ctx.fillStyle=fabric
    ctx.beginPath()
    ctx.moveTo(119,283)
    ctx.bezierCurveTo(150,284,163,315,181,345)
    ctx.bezierCurveTo(195,366,215,377,220,402)
    ctx.lineTo(120,414)
    ctx.fill()
    ctx.save()
    ctx.beginPath()
    ctx.moveTo(143,322)
    ctx.bezierCurveTo(182,350,195,367,211,383)
    ctx.lineTo(146,396)
    ctx.clip()
    ctx.drawImage(atlas,135,423,80,74,134,321,80,76)
    ctx.restore()
    cut('M48 270Q101 244 140 265L163 320L150 375L204 383L245 420L255 529L214 704Q116 675 47 671L42 397Z',0,230,260,475)
  })
  const neck=turn(shoulder,trunk,[6,-73])
  // A small pendulum follows the head rather than rotating the ponytail with the back.
  const hairRoot=turn(neck,trunk*.44,[-53,-66])
  const lag=hairSwing(t=>sideSkeleton(id,motion(id,Math.max(0,t),length)).trunk,time)
  ponytail(ctx,atlas,hairRoot,lag-8*squat+1.6*m.breath,1)
  local(neck,trunk*.44,[112,264],()=>{
    cut('M0 0H271V254L157 291L85 266L49 287L15 236H0Z',0,0,276,425)
    eye(ctx,atlas,expressionAt(clockTime,0,0,squat),198,125,-.33,20,true)
  })
  arm(false)
}
