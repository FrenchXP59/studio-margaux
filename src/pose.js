// Sagittal model. Reconstruct the knee, hip and shoulder from the fixed toes.
// The two legs have the same lengths throughout each cycle.
function pose(id,time) {
  const rad=Math.PI/180
  const wave = periods[id] ? (1-Math.cos(2*Math.PI*time/periods[id]))/2 : 0
  const squat=id==='squat'?wave:0
  const lift=id==='heel'?wave:0
  const raise=id==='reach'?wave:0
  const shin=2+squat*19, thigh=-3-squat*42, trunk=2+squat*29
  const arm=-5-76*squat-164*raise
  const breath=Math.sin(time*Math.PI/3)*1.25
  const point=([x,y],a,l)=>[x+l*Math.sin(a*rad),y-l*Math.cos(a*rad)]
  const ankle=point([225,365],-65+lift*31,32)
  const knee=point(ankle,shin,69), hip=point(knee,thigh,71)
  const shoulder=point(hip,trunk,83+breath)
  const elbow=point(shoulder,arm,-49)
  const at=(p,a,shape)=>`<g transform="translate(${p.join(' ')}) rotate(${a})">${shape}</g>`
  function leg(back){
    const dark=back?'#28372f':'#34493e'
    return `<g transform="translate(${back?'11 -4':'0 0'})">
    ${at([225,365],lift*31,`<path fill="${back?'#ac623e':'#df9663'}" d="M-34 -24 L-24 -23 Q-21 -10 -4 -7 Q6 -6 6 -2 Q6 1 -2 1 L-32 1 Q-43 1 -38 -9Z"/>`)}
    ${at(ankle,shin,`<path fill="${dark}" d="M-6 -1 Q-7 -16 -12 -36 Q-15 -49 -10 -71 Q-4 -80 9 -72 Q12 -58 5 -1Z"/>`)}
    ${at(knee,thigh,`<path fill="${dark}" d="M-10 2 Q-13 -21 -20 -53 Q-26 -80 -7 -87 Q14 -92 17 -69 Q21 -38 11 -10 Q13 9 2 10 Q-7 11 -10 2Z"/><path fill="#fff" opacity=".08" d="M10 -67 Q18 -39 7 -15 Q9 -49 1 -73Z"/>`)}
    </g>`
  }
  function arms(back){
    const skin=back?'#b66f4c':'#eda370'
    return `<g transform="translate(${back?'7 -2':'0 0'})">
    ${at(shoulder,arm,`<path fill="${skin}" d="M-10 1 A10 10 0 0 1 10 0 Q11 17 6 50 A6 6 0 0 1 -6 50 Q-11 20 -10 1"/>`)}
    ${at(elbow,arm-6,`<path fill="${skin}" d="M-6 0 Q0 -11 6 -2 Q9 12 4 41 L5 55 Q3 68 -1 61 L-5 50 L-7 54 Q-10 50 -4 41 Q-8 9 -6 0"/>${back?'':'<path stroke="#fff0cf" stroke-width="5" d="M-5 37H5"/><circle cx="-1" cy="37" r="4" fill="#37352b" stroke="#f1c783" stroke-width="1.5"/>'}`)}
    </g>`
  }
  const head=point(shoulder,trunk,26)
  return `<ellipse cx="198" cy="362" rx="74" ry="6" fill="#492714" opacity=".24"/>
  <g stroke-linejoin="round" stroke-width=".6" stroke="#48261944">
  ${leg(true)}${arms(true)}
  ${at(hip,trunk,`<path fill="#c58051" d="M-14 -64 L-7 -104 L5 -108 L13 -71 L15 -5 L-19 -1Z"/>
  <path fill="#829269" d="M-19 -14 C-8 -43 -21 -59 -11 -88 L2 -93 Q7 -74 17 -67 Q26 -55 15 -50 Q12 -26 18 -13Z"/>
  <path fill="#506346" d="M-18 -14 Q-10 -38 -15 -63 L-6 -83 Q-10 -41 11 -18Z"/>
  <path fill="#34493e" d="M-20 -17 Q-4 -13 18 -16 L15 7 L-19 7Z"/>`)}
  ${leg(false)}
  ${at(head,trunk*.42,`<path fill="#45281e" d="M-12 -8 Q-31 -14 -28 6 Q-25 24 -34 30 Q-14 27 -17 5 L-10 2Z"/>
    <path fill="#eda370" d="M-12 -7 Q-4 -27 13 -10 L14 0 L18 6 L14 7 Q13 18 5 16 L-7 10Z"/>
    <path fill="#40261f" d="M-10 14 Q-23 4 -16 -11 Q-6 -26 11 -17 Q18 -14 15 -7 L9 -11 Q6 -4 -3 1 L-5 12Z"/>
    <path d="M-15 -5 Q-12 -17 4 -17 M-24 0Q-25 16 -26 19" fill="none" stroke="#865137" stroke-width="2"/>
    <ellipse cx="-4" cy="4" rx="3" ry="4" fill="#dc9160"/><circle cx="-4" cy="8" r="1.6" fill="#f3d37e"/>
    <path fill="none" stroke="#44241c" stroke-width="1.25" d="M7 1l5 1 M7 -2l5 -1 M9 10q2 2 5 0"/>
    <circle cx="11" cy="2" r="1" fill="#342019"/>`)}
  ${arms(false)}</g>`
}
