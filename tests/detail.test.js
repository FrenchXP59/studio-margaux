import test from 'node:test'
import assert from 'node:assert/strict'
import {faceFrame,hairSwing,sideRoll} from '../src/detail.js'
import {routine,position} from '../src/engine.js'
import {shotAt} from '../src/choreography.js'
import {tableRig} from '../src/table.js'

const distance=([x,y],[a,b])=>Math.hypot(x-a,y-b)
test('Rotation latérale, appuis et longueurs des segments du bras au premier plan',()=>{
  const steps=routine(6,10),initial=sideRoll(0)
  let prev=initial
  for(let i=0;i<=162;i++){
    const t=401.5+i/60
    const shot=shotAt(steps,position(steps,t))
    const pose=shot.move===5?shot:shot.next
    const r=sideRoll(pose.at)
    for(const k of ['hip','support','wrist'])assert.deepEqual(r[k],initial[k])
    for(const [a,b] of [['hip','shoulder'],['shoulder','elbow'],['elbow','wrist']])
      assert.ok(Math.abs(distance(r[a],r[b])-distance(initial[a],initial[b]))<1e-8)
    assert.ok(r.shoulder[1]>=prev.shoulder[1]-1e-8)
    assert.ok(distance(prev.elbow,r.elbow)<.55)
    prev=r
  }
  assert.ok(prev.shoulder[1]-initial.shoulder[1]>20)
})
test('Les deux yeux du portrait rejoignent les repères sans étirement',()=>{
  for(const [a,b] of [[[733,133],[782,115]],[[588,899],[609,884]],[[67,1361],[76,1339]],[[749,470],[774,466]],[[197,474],[222,465]]]){
    const {x,y,angle,scale}=faceFrame(a,b)
    const c=Math.cos(angle)*scale,s=Math.sin(angle)*scale
    assert.deepEqual([x,y],a)
    assert.ok(distance([x+64*c+11*s,y+64*s-11*c],b)<1e-8)
    assert.ok(Math.abs(Math.hypot(c,s)-scale)<1e-8)
  }
})
test('Cheveux, retard amorti, repos et reprise à une date arbitraire',()=>{
  const sample=t=>hairSwing(u=>tableRig(u).head,t)
  const sequence=Array.from({length:3600},(_,i)=>sample(i/60))
  assert.equal(sequence[0],0)
  assert.ok(sequence.some(x=>x>4)&&sequence.some(x=>x< -4))
  for(let i=3599;i>0;i--){
    assert.equal(sample(i/60),sequence[i])
    assert.ok(Math.abs(sequence[i]-sequence[i-1])<.25)
  }
})
test('Le souffle reste sur la même horloge dans les phases allongées',()=>{
  const steps=routine(6,10)
  for(let i=410*60;i<515*60;i++){
    const t=i/60
    const shot=shotAt(steps,position(steps,t))
    assert.equal(shot.clockTime,t)
    if(shot.next)assert.equal(shot.next.clockTime,t)
  }
})
