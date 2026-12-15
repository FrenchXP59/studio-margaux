import {motion,sideSkeleton} from '../src/pose.js'
import {periods} from '../src/engine.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
const distance=([x,y],[a,b])=>Math.hypot(a-x,b-y)
test('Les séries se terminent en position neutre',()=>{
  for (const id of Object.keys(periods)) for(const length of [10,12,16,30,40]){
    for (const t of [0,length]) assert.equal(motion(id,t,length).amount,0)
  }
})
test('Appui constant, longueurs du tibia et du fémur invariantes',()=>{
  for (const id of ['squat','heel']) for(let frame=0;frame<=1200;frame++){
    const {toe,ankle,knee,hip}=sideSkeleton(id,motion(id,frame/30,40))
    assert.deepEqual(toe,[207,1496])
    if (id==='squat') assert.deepEqual(ankle,[99,1432])
    assert.ok(Math.abs(distance(ankle,knee)-Math.hypot(10,359))<1e-8)
    assert.ok(Math.abs(distance(knee,hip)-Math.hypot(15,346))<1e-8)
  }
})
