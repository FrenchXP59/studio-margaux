import test from 'node:test'
import assert from 'node:assert/strict'
import {readBackup,weekStats} from '../src/backup.js'
import {program} from '../src/engine.js'
const monday=new Date(2026,0,5,14)
const file={format:'solea-journal-1',plan:{items:program(1,8,true),done:1},history:[{date:+monday,actual:480,complete:true,config:{kind:1,minutes:8,gentle:true},feel:2}]}
test('Le parcours garde ses six positions après restauration',()=>assert.deepEqual(readBackup(JSON.stringify(file)),{history:file.history,plan:file.plan}))
test('Un fichier malformé est refusé',()=>{
  for(const raw of ['{}','null',JSON.stringify(file).replace('"minutes":8','"minutes":"<div>"'),JSON.stringify(file).replace('"feel":2','"feel":9')])assert.throws(()=>readBackup(raw))
})
test('Le journal commence le lundi et distingue temps et séances complètes',()=>{
 const rows=weekStats([...file.history,{date:+monday,actual:60,complete:false},{date:+monday-86400000,actual:300,complete:true}],monday)
 assert.deepEqual(rows[0],{count:1,time:540,today:true})
 assert.equal(rows[6].time,0)
})
