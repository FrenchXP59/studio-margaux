import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {instruction,seaMix} from '../src/audio.js'
import {moves} from '../src/engine.js'
import {motion} from '../src/pose.js'

test('Une piste locale pour chaque geste, les relances et les quatre lumières',()=>{
  for(const name of [...Object.keys(moves),'up','lower','welcome',...Object.keys(seaMix('auto'))])
    assert.ok(existsSync('assets/audio/'+name+'.mp3'),name)
})
test('La descente suit le premier sommet des bras et la préparation de la planche',()=>{
  for(const seconds of [16,20,30,40]){
    const p={id:'reach',seconds,time:0}
    assert.equal(instruction(p).name,'reach')
    const cue=instruction({...p,time:seconds/2})
    assert.equal(cue.name,'lower')
    assert.equal(motion('reach',cue.at,seconds).amount,1)
  }
  for(const id of ['kneesDown','prepare']){
    assert.equal(instruction({id,seconds:20,time:15.9}).name,id)
    assert.equal(instruction({id,seconds:20,time:16}).name,'up')
  }
})
test('La lumière manuelle et les heures locales commandent les mêmes sons',()=>{
  for(const [hour,mode] of [[8,'morning'],[13,'day'],[22,'night']])
    assert.deepEqual(seaMix('auto',new Date(2026,1,1,hour)),seaMix(mode))
  const mix=seaMix('auto',new Date(2026,1,1,9,30))
  assert.ok(mix.morning>0&&mix.day>0&&mix.gold>0&&!mix.night)
})
