import {readFileSync as read, writeFileSync, mkdirSync,readdirSync} from 'node:fs'
const source = name => read('src/'+name,'utf8')
const script = ['engine','expression','detail','pose','floor','table','strength','passage','choreography','backup','light','terrace','audio','app'].map(n=>source(n+'.js').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n')
const sounds=Object.fromEntries(readdirSync('assets/audio').sort().filter(f=>f.endsWith('.mp3')).map(f=>[f.slice(0,-4),read('assets/audio/'+f).toString('base64')]))
const photos = ['01','02','patio'].map(n=>'data:image/jpeg;base64,'+read('assets/'+n+'.jpg').toString('base64'))
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html',`<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#fcf8f0"><meta name="robots" content="noindex">
<link rel="apple-touch-icon" href="icon-180.png"><link rel="manifest" href="manifest.webmanifest">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>SOLÉA · Le studio de Margaux</title><style>${source('style.css')}</style></head>
<body><main id="root"></main><script>'use strict'
const soundFiles = ${JSON.stringify(sounds)}
const photos = ${JSON.stringify(photos)}
const passageArt=new Image()
passageArt.src="data:image/webp;base64,${read('assets/passage.webp').toString('base64')}"
const strengthArt=new Image()
strengthArt.src="data:image/webp;base64,${read('assets/strength.webp').toString('base64')}"
const tableArt=new Image()
tableArt.src="data:image/webp;base64,${read('assets/table.webp').toString('base64')}"
const seatedArt=new Image()
seatedArt.src="data:image/webp;base64,${read('assets/assise.webp').toString('base64')}"
const atlas=new Image()
atlas.src="data:image/webp;base64,${read('assets/margaux.webp').toString('base64')}"
${script}
</script></body></html>`)

const webFiles=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']
for(const file of webFiles.slice(1)){
  writeFileSync('dist/'+file,read((file.endsWith('png')?'assets/':'src/')+file))
}
const {createHash}=await import('node:crypto')
const revision=createHash('sha256')
for(const file of webFiles)revision.update(read('dist/'+file))
writeFileSync('dist/sw.js',source('sw.js').replace('BUILD_ID',revision.digest('hex').slice(0,16)))
