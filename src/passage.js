// Atlas coordinates, floor contact, horizontal registration and pixels per
// source pixel in the 1080-unit stage. A shared baseline keeps the mat fixed.
const passageCells=[
  [0,0,510,396,371,190,1.53],
  [514,0,510,396,375,765,1.48],
  [0,402,510,408,775,245,1.48],
  [514,402,510,408,775,772,1.48],
  [0,811,510,353,1080,253,1.83],
  [514,811,510,353,1096,762,1.84],
  [0,1180,510,356,1435,254,1.87],
  [514,1180,510,356,1441,765,1.91]
]
const passagePaths=new Map()
function renderPassage(canvas,atlas,index,u){
  const g=canvas.getContext('2d'),size=canvas.width
  g.resetTransform();g.clearRect(0,0,size,size)
  if(!atlas.naturalWidth)return
  const [x,y,w,h,base,center,scale]=passageCells[index]
  const z=scale*size/1080
  g.setTransform(z,0,0,z,size*.5,size*.905)
  g.translate(-center,-base)
  const shadowWidth=[85,102,187,172,226,228,237,226][index]
  g.save();g.translate(center,base-1);g.scale(shadowWidth,12)
  const shade=g.createRadialGradient(0,0,0,0,0,1)
  shade.addColorStop(0,'#371d1080');shade.addColorStop(1,'#371d1000')
  g.fillStyle=shade;g.fillRect(-1,-1,2,2);g.restore()
  function part(path,px,py,a,invert=false){
    if(!passagePaths.has(path))passagePaths.set(path,new Path2D(path))
    g.save()
    g.translate(px,py);g.rotate(a);g.translate(-px,-py)
    const shape=passagePaths.get(path)
    if(invert){
      const region=new Path2D();region.rect(x,y,w,h);region.addPath(shape,new DOMMatrix().translate(0,index===0?0:-6));g.clip(region,'evenodd')
    }else g.clip(shape)
    g.drawImage(atlas,x,y,w,h,x,y,w,h)
    g.restore()
  }
  function joint(path,px,py,a,fill){
    part(path,px,py,0,true)
    if(fill){
      g.fillStyle=fill[2];g.beginPath();g.ellipse(px,py,fill[0],fill[1],0,0,Math.PI*2);g.fill()
    }
    part(path,px,py,a)
  }
  switch(index){
    case 0:
      // The arms sweep towards the knees around the shoulder socket.
      joint('M177 184Q192 156 229 174L260 167H506V256L269 218L228 215Q169 233 177 184Z',201,193,-.045+.58*u,[25,24,'#b86a38'])
      break
    case 1:
      // Keep the hand bearing weight in contact with the ground.
      joint('M680 12H873V118L775 122L742 126L723 170H680Z',761,118,.19*u,[17,14,'#b16d43'])
      break
    case 2:
      joint('M135 405H270V504L239 525L221 548L180 513L139 512Z',205,512,.088*(1-u),[21,18,'#bd7349'])
      break
    case 3:
      joint('M696 408H827V511L782 530L736 516H695Z',759,504,-.069*(1-u),[22,20,'#bf7949'])
      break
    case 4:
      joint('M8 830H169L149 926L147 957L115 1004H8Z',134,941,.13-.21*u,[17,18,'#b66a40'])
      break
    case 5:
      // Follow the turn with the head while the lower forearm supports the body.
      joint('M522 817H654V909L634 915L611 934L571 949H522Z',624,918,-.025-.16*u,[17,17,'#b26c3f'])
      break
    case 6:
      joint('M4 1237H139L126 1344L96 1381L55 1370L3 1380Z',105,1358,-.076*(1-u),[15,16,'#ba7442'])
      break
    case 7:
      joint('M514 1266H660L631 1377L627 1423L563 1440H515Z',624,1383,.09*(u-1),[11,14,'#b36a42'])
      break
  }
}
