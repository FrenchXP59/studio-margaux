import test from 'node:test'
import assert from 'node:assert/strict'
import {tableRig} from '../src/table.js'
import {isDemo,tableSession,moves,routine,duration} from '../src/engine.js'

test('Deux cycles chat-vache et retour sur les talons en une minute',()=>{
  const steps=routine(tableSession.kind,1)
  assert.equal(duration(steps),60)
  assert.deepEqual(steps.map(([id])=>id),['table','cow','cat','cow','cat','level','fold','child','rise','heels'])
  assert.ok(steps.every(([id])=>moves[id].length===3))
  assert.equal(isDemo(tableSession),false)
})
test('Appuis, longueur des membres et continuité du mouvement à 60 images par seconde',()=>{
  const dist=([x,y],[a,b])=>Math.hypot(x-a,y-b)
  let prev=tableRig(0)
  for(let i=1;i<=3600;i++){
    const t=i/60,p=tableRig(t)
    assert.ok(dist(p.knee,prev.knee)===0)
    assert.ok(Math.abs(dist(p.hip,p.knee)-394)<1e-6)
    assert.ok(Math.abs(dist(p.palm,p.shoulder)-490)<1e-6)
    if(t<=36)assert.ok(dist(p.palm,[1231,831])<1e-6)
    if(t<=48)assert.ok(Math.abs(p.palm[1]-831)<1e-6)
    for (const k of ['shoulder','hip','palm'])assert.ok(dist(p[k],prev[k])<9,k+' à '+t)
    prev=p
  }
})
