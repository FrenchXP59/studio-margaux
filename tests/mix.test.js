import {test} from 'node:test'
import assert from 'node:assert/strict'
import {routine,position,duration,moves,sceneAt,chapterAt} from '../src/engine.js'
import {strengthRig} from '../src/strength.js'
test('Trois et dix minutes, consignes et transitions comprises',()=>{
 for (const [k,min] of [[5,3],[6,10]]){
   const steps=routine(k,min)
   assert.equal(duration(steps),min*60)
   assert.ok(steps.every(([id])=>moves[id]?.length===3))
   for(let i=0;i<min*600;i++){
     const [type,t]=sceneAt(steps,position(steps,i/10))
     assert.ok(t>=0 && t<60,type+' '+t)
   }
 }
})
test('Les animations reprennent au début de chaque séquence',()=>{
 const steps=routine(6,10)
 for(const [t,scene] of [[150,'seated'],[240,'table'],[330,'strength'],[540,'seated']]){
   assert.deepEqual(sceneAt(steps,position(steps,t)),[scene,0])
 }
 assert.equal(chapterAt(599),'Retour au calme')
})
test('Pont et marche, contrôle des appuis et des longueurs',()=>{
 for(let i=0;i<=1800;i++)for(const id of ['bridge','march']){
   const {hip,legs}=strengthRig(id,i/60)
   const d=([x,y],[a,b])=>Math.hypot(x-a,y-b)
   assert.ok(legs.filter(l=>!l.foot).length>=(id==='bridge'?2:1))
   for(const l of legs){
     assert.ok(Math.abs(d(l.knee,l.ankle)-355)<1e-6)
     assert.ok(Math.abs(d(l.knee,hip)-347)<1e-6)
   }
 }
})
