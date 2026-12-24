import test from 'node:test'
import assert from 'node:assert/strict'
import {shotAt} from '../src/choreography.js'
import {routine,position,duration} from '../src/engine.js'
import {plankRig} from '../src/strength.js'
import {tableRig} from '../src/table.js'

const distance=([x,y],[a,b])=>Math.hypot(x-a,y-b)
const flow=routine(6,10)
const at=t=>shotAt(flow,position(flow,t))

test('Les changements de vue se font à opacité nulle, sans scène de transition vide',()=>{
  for(const steps of [flow,routine(5,3),routine(2,5),routine(1,1)]){
    let prev,hidden=0
    for(let i=0;i<60*duration(steps);i++){
      const s=shotAt(steps,position(steps,i/60))
      assert.ok(['passage','seated','table','standing','strength'].includes(s.view))
      assert.ok(s.opacity>=0&&s.opacity<=1&&Number.isFinite(s.at))
      hidden=s.opacity<.05?hidden+1:0
      assert.ok(hidden<28)
      if(prev&&prev.view!==s.view&&prev.next?.view!==s.view)assert.ok(Math.max(prev.opacity,s.opacity)<.001)
      prev=s
    }
  }
})

test('Aux deux passages sur les genoux, coude et cheville fixes, longueurs conservées',()=>{
  const base=plankRig(0,0)
  for(const [a,b] of [[323,399]]){
    let prev
    for(let i=a*60;i<b*60;i++){
      const s=at(i/60)
      assert.equal(s.move,'plank')
      const r=plankRig(s.depth,s.at)
      assert.deepEqual(r.elbow,base.elbow)
      assert.deepEqual(r.ankle,base.ankle)
      for(const [x,y] of [['elbow','shoulder'],['shoulder','hip'],['hip','knee'],['knee','ankle']]){
        assert.ok(Math.abs(distance(r[x],r[y])-distance(base[x],base[y]))<1e-6)
        if(prev)assert.ok(distance(r[y],prev[y])<1.3)
      }
      prev=r
    }
  }
  for(const [t,d] of [[330,1],[345,0],[360,0],[365,1],[380,0],[395,0],[399,1]])assert.equal(at(t).depth,d)
})

test('Les genoux restent posés de l’assise sur les talons à quatre pattes',()=>{
  for(const [start,end] of [[214,241],[299,322]]){
    let prev
    for(let i=start*60;i<end*60;i++){
      const s=at(i/60)
      assert.equal(s.view,'table')
      const r=tableRig(s.at,s.breath)
      assert.deepEqual(r.knee,[652,792])
      if(prev)for(const k of ['shoulder','hip','palm'])assert.ok(distance(r[k],prev[k])<10)
      prev=r
    }
  }
})

test('Les huit poses peintes se succèdent dans le même ordre après une reprise',()=>{
  for(const [start,count,first,end] of [[120,30,0,'seated'],[395,20,4,'strength']]){
    const cells=new Set()
    let prev
    for(let i=0;i<count*60;i++){
      const time=start+i/60
      const shot=at(time)
      if(shot.next){
        assert.ok(shot.mix>=0&&shot.mix<=1)
        if(prev?.next)assert.ok(shot.mix>=prev.mix&&shot.mix-prev.mix<.06)
      }
      if(shot.view==='passage'){
        cells.add(shot.move)
        assert.ok(shot.at>=0&&shot.at<=1)
        if(prev?.move===shot.move)assert.ok(shot.at>=prev.at)
      }
      if(start===395||time>122.2)assert.equal(shot.opacity,1)
      if(start===395){
        const short=routine(5,3)
        const other=shotAt(short,position(short,time-330))
        assert.equal(other.move,shot.move)
      }
      prev=shot
    }
    assert.deepEqual([...cells],[first,first+1,first+2,first+3])
    assert.equal(prev.view,end)
  }
})
