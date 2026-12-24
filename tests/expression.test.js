import {test} from 'node:test'
import assert from 'node:assert/strict'
import {blinkAt,expressionAt,handPose} from '../src/expression.js'
import {seatedRig} from '../src/floor.js'
import {shotAt} from '../src/choreography.js'
import {routine,position} from '../src/engine.js'

test('Clignements irréguliers, fermeture brève et réouverture plus lente',()=>{
  let start,closed,prev=0
  const events=[]
  for(let i=0;i<61000;i++){
    const t=i/1000,b=blinkAt(t)
    assert.ok(b>=0&&b<=1)
    if(!prev&&b>0){start=t;events.push(t);closed=undefined}
    if(b===1&&closed===undefined)closed=t
    if(!b&&prev){
      assert.ok(t-start>.24&&t-start<.4)
      assert.ok(t-closed>closed-start)
    }
    prev=b
  }
  assert.equal(events.length,13)
  assert.ok(new Set(events.slice(1).map((t,i)=>Math.round(t-events[i]))).size>2)
})

test('Un seul instant de clignement pour les deux dessins de chaque fondu',()=>{
  const steps=routine(6,10)
  let count=0
  for(let i=0;i<600*60;i++){
    const time=i/60,shot=shotAt(steps,position(steps,time))
    if(shot.next){
      count++
      assert.equal(blinkAt(shot.clockTime),blinkAt(shot.next.clockTime))
    }
    if(i%60===0)assert.deepEqual(expressionAt(time),expressionAt(shot.clockTime))
  }
  assert.ok(count>100)
})

test('Doigts et poignets au repos sur le tapis, amplitude continue pendant les levées',()=>{
  const prev=[null,null]
  for(let i=0;i<=3600;i++){
    for(const [j,{s,lift,speed}] of seatedRig(i/60).arms.entries()){
      const hand=handPose(lift,speed,s)
      for(const [key,a] of Object.entries(hand)){
        assert.ok(Math.abs(a)<.21)
        if(!lift)assert.ok(a===0)
        if(prev[j])assert.ok(Math.abs(prev[j][key]-a)<.01)
      }
      prev[j]=hand
    }
  }
})

test('Regard latéral vers le bras levé et retour au centre',()=>{
  for(const [t,side] of [[0,0],[11,0],[24,-1],[42,1],[59,0]]){
    const [left,right]=seatedRig(t).arms.map(a=>a.lift+.14*a.speed)
    const {x,y}=expressionAt(t,Math.max(left,right),right-left)
    if(side)assert.ok(x*side>2&&y< -1.5)
    else assert.ok(Math.abs(x)<.5)
  }
})
