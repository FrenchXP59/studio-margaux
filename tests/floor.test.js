import test from 'node:test'
import assert from 'node:assert/strict'
import {seatedRig} from '../src/floor.js'
import {floorSession,isDemo,duration,routine,moves} from '../src/engine.js'

test('Une minute complète, avec une consigne par posture',()=>{
  const steps=routine(floorSession.kind,floorSession.minutes)
  assert.equal(duration(steps),60)
  assert.equal(isDemo(floorSession),false)
  for(const [id] of steps)assert.ok(moves[id].length===3)
})
const delta=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
test('Appuis, longueur des bras et continuité sur les 3600 images',()=>{
  let prev=seatedRig(0)
  for(let f=1;f<=3600;f++){
    const t=f/60
    const pose=seatedRig(t)
    assert.equal(delta(pose.root,prev.root),0)
    for(const [i,arm] of pose.arms.entries()){
      assert.ok(Math.abs(delta(arm.shoulder,arm.elbow)-214)<1e-8)
      assert.ok(Math.abs(delta(arm.elbow,arm.wrist)-198)<1e-8)
      if((i===1&&t>=18.3&&t<=36)||(i===0&&t>=36.3&&t<=54))
        assert.ok(delta(arm.anchor,arm.wrist)<1e-7)
      assert.ok(delta(prev.arms[i].wrist,arm.wrist)<11)
    }
    prev=pose
  }
  assert.ok(delta(seatedRig(0).arms[0].wrist,prev.arms[0].wrist)<1e-8)
})
