import {test} from 'node:test'
import assert from 'node:assert/strict'
import {daylight,localLight,lightHours,figureLight} from '../src/light.js'

test('Les quatre ambiances restent disponibles à toute heure',()=>{
  for(const [mode,hour] of Object.entries(lightHours)){
    const fixed=localLight(mode,new Date(2026,0,1,1,45))
    assert.equal(fixed[mode],1)
    assert.deepEqual(fixed,daylight(hour))
  }
  assert.equal(figureLight(daylight(13)),'brightness(1) sepia(0) saturate(1)')
})
test('Les fondus sont continus sur 24 heures et traversent minuit sans saut',()=>{
  let last=daylight(0)
  for(let second=15;second<=86400;second+=15){
    const state=daylight(second/3600)
    assert.ok(Math.abs(Object.values(state).reduce((a,b)=>a+b)-1)<1e-10)
    for(const [k,value] of Object.entries(state)){
      assert.ok(value>=0&&value<=1)
      assert.ok(Math.abs(value-last[k])<.0032)
    }
    last=state
  }
  assert.deepEqual(daylight(0),last)
  assert.deepEqual(daylight(23.999),daylight(.001))
})
test('Le mode automatique lit l’heure locale, y compris les minutes et secondes',()=>{
  for(const hour of [0,5,7,9,13,16,19,20,23]){
    const now=new Date(2026,4,2,hour,27,45)
    const expected=daylight(hour+27/60+45/3600)
    for(const mode of ['auto',undefined,'unknown'])assert.deepEqual(localLight(mode,now),expected)
  }
})
