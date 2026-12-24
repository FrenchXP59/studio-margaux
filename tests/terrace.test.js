import {test} from 'node:test'
import assert from 'node:assert/strict'
import {linenAt,courtyardAt} from '../src/terrace.js'

test('Voilage fixé en haut et en bas, mouvement inférieur à huit pixels sur 1080',()=>{
  let max=0
  for(let i=0;i<60*24;i++){
    const t=i/24
    for(const u of [0,1])assert.ok(Math.abs(linenAt(t,u))<1e-8)
    for(let n=1;n<20;n++){
      const d=linenAt(t,n/20)
      assert.ok(Math.abs(d)<8)
      assert.ok(Math.abs(d-linenAt(t-1/24,n/20))<.55)
      max=Math.max(max,Math.abs(d))
    }
  }
  assert.ok(max>4)
})
test('Les ombres suivent la brise avec un léger retard, sans dépendre de la lecture précédente',()=>{
  const poses=Array.from({length:2400},(_,i)=>courtyardAt(i/24))
  for(let i=poses.length-1;i>=0;i--){
    const t=i/24
    assert.deepEqual(poses[i],courtyardAt(t))
    assert.equal(poses[i].shade,courtyardAt(t-.35).wind)
    assert.ok(Math.abs(poses[i].wind)<=1)
  }
})
test('Cheval, gestes intermittents, sans saut à la fin du cycle',()=>{
  let still=0
  for(let i=1;i<=74*24;i++){
    const now=courtyardAt(i/24),prev=courtyardAt((i-1)/24)
    assert.ok(Math.abs(now.nod)<.085)
    assert.ok(Math.abs(now.nod-prev.nod)<.004)
    for(const ear of ['earL','earR'])assert.ok(Math.abs(now[ear]-prev[ear])<.06)
    if(!now.earL&&!now.earR)still++
  }
  assert.ok(still>74*24*.75&&still<74*24*.9)
})
