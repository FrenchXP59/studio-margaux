// Atlas coordinates, floor contact, horizontal registration and pixels per
// source pixel in the 1080-unit stage. A shared baseline keeps the mat fixed.
const passageCells=[
  [0,0,510,396,371,190,1.53],
  [514,0,510,396,375,765,1.48],
  [0,402,510,408,775,245,1.48],
  [514,402,510,408,775,772,1.68],
  [0,811,510,353,1080,253,1.83],
  [514,811,510,353,1096,762,1.84],
  [0,1180,510,356,1435,254,1.87],
  [514,1180,510,356,1441,765,1.91]
]
const passagePaths=new Map()
function renderPassage(canvas,atlas,index,u,clockTime=0){
  const look=expressionAt(clockTime,0,0,index===2?1-u:0)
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
    if(fill&&index===0){
      g.fillStyle=fill[2];g.beginPath();g.ellipse(px,py,fill[0],fill[1],0,0,Math.PI*2);g.fill()
    }
    part(path,px,py,a)
    const eyes=index===2?[[197,474],[222,465]]:index===3?[[749,470],[774,466]]:index===6?[[67,1361],[76,1339]]:null
    const profile={0:[273,115,-.24,10],1:[811,76,-.22,10],7:[580,1352,-1.16,12]}[index]
    if(profile){
      g.save();g.translate(px,py);g.rotate(a);g.translate(-px,-py)
      eye(g,atlas,look,...profile,true);g.restore()
    }
    if(eyes){
      g.save();g.translate(px,py);g.rotate(a);g.translate(-px,-py)
      paintFeatures(g,eyes,look);g.restore()
    }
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
    case 5:{
      const r=sideRoll(u)
      // Legs, lower forearm and palm are stationary.
      part('M515 1051L596 1041L622 1057L612 1110H515Z M727 1068L770 978Q782 943 850 938L1018 924V1118H727Z M644 1110V1074L707 1053L726 1071L717 1111Z',0,0,0)
      // Continue the painted legging beneath the moving elbow.
      g.save();g.beginPath();g.ellipse(760,1023,23,39,.32,0,Math.PI*2);g.clip()
      g.drawImage(atlas,800,1048,50,31,721,977,84,94);g.restore()
      function segment(point,pivot,angle,mask){
        g.save();g.translate(point[0]-pivot[0],point[1]-pivot[1])
        part(mask,...pivot,angle);g.restore()
      }
      g.save();g.translate(...r.support)
      g.scale(1,(r.support[1]-r.far[1])/83);g.translate(-597,-1065)
      part('M560 962L606 934L632 970L609 1076H564Z',0,0,0)
      g.restore()
      g.save();g.translate(...r.hip);g.rotate(r.angle);g.translate(-761,-1018)
      g.save()
      g.beginPath();g.moveTo(689,1001);g.lineTo(710,943)
      g.quadraticCurveTo(747,983,772,976);g.lineTo(767,1010)
      g.lineTo(737,1060);g.lineTo(690,1040);g.closePath();g.clip()
      g.drawImage(atlas,668,982,46,40,684,941,98,122);g.restore()
      part('M518 820H678L706 941L727 980L719 1049L689 1049L624 1020Q588 1002 579 980L561 973Z',0,0,0)
      paintFeatures(g,[[588,899],[609,884]],look)
      folds(g,693,995,91,-.69,Math.sin(Math.PI*u),u)
      g.restore()
      segment(r.shoulder,[698,927],r.upper,'M660 918Q688 877 724 907L771 978Q777 1001 745 1010L691 957Z')
      segment(r.elbow,[753,991],r.lower,'M731 984Q748 962 770 986L725 1077L698 1062Z')
      break
    }
    case 6:
      joint('M4 1237H139L126 1344L96 1381L55 1370L3 1380Z',105,1358,-.076*(1-u),[15,16,'#ba7442'])
      break
    case 7:
      joint('M514 1266H660L631 1377L627 1423L563 1440H515Z',624,1383,.09*(u-1),[11,14,'#b36a42'])
      break
  }
}
