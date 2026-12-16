import fs from 'node:fs'
import {build} from 'esbuild'
import {gzipSync} from 'node:zlib'
const code=(await build({entryPoints:['viewer.js'],bundle:true,minify:true,write:false,define:{DATA:JSON.stringify(gzipSync(fs.readFileSync('mesh.bin')).toString('base64'))}})).outputFiles[0].text
fs.writeFileSync('../Anatomy Atlas.html',fs.readFileSync('template.html','utf8').replace('/*bundle*/',()=>code.replace(/[ \t]+$/gm,'').replaceAll('</script','<\\/script'))+'<!--'+fs.readFileSync('../LICENSE','utf8')+fs.readFileSync('../THIRD_PARTY_NOTICES.txt','utf8')+'-->')
