import test from 'node:test'
import assert from 'node:assert/strict'
import {duration,program,position,routine,clock,moves} from '../src/engine.js'
test('Les temps de repos et les transitions sont compris dans la durée',()=>{
 for (const kind of [0,1,2]) for (const min of [1,5,8,10]) for (const light of [true,false]){
   const steps=routine(kind,min,light)
   assert.equal(duration(steps),min*60)
   let t=0
   steps.forEach(([id,n],i)=>{
     assert.ok(moves[id] && n>0)
     assert.equal(position(steps,t).index,i)
     t+=n
     assert.equal(position(steps,t-0.01).index,i)
   })
   assert.equal(position(steps,t),null)
 }
})
test('Le parcours commence par la discipline choisie',()=>{
  for (const k of [0,1,2]){
    const p=program(k,5,true)
    assert.equal(p[0].kind,k)
    assert.equal(p.length,6)
    assert.deepEqual(p.map(x=>x.slot),[0,1,2,3,4,5])
  }
})
test('Temps affiché',()=>assert.equal(clock(603),'10:03'))
