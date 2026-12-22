import {build} from 'esbuild'
import {mkdirSync,cpSync,rmSync,readFileSync,writeFileSync} from 'node:fs'
import {renderToStaticMarkup} from 'react-dom/server'
import {createElement} from 'react'
import {marked} from 'marked'

const root = '/Spofy-Docs/'
const site = 'https://makedonskiyy.github.io' + root
const project = 'https://github.com/Makedonskiyy/Spofy'
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
cpSync('public','dist',{recursive:true})
for (const part of ['latin','latin-ext','cyrillic','cyrillic-ext']) cpSync('node_modules/@fontsource-variable/inter/files/inter-'+part+'-wght-normal.woff2','dist/'+part+'.woff2')
cpSync('node_modules/@fontsource-variable/inter/LICENSE','dist/inter-license.txt')
await build({entryPoints:['src/layout.jsx'],bundle:true,jsx:'automatic',platform:'node',format:'esm',packages:'external',outfile:'.cache/layout.mjs'})
await build({entryPoints:['src/style.css','src/app.js'],bundle:true,external:['*.woff2'],outdir:'dist',minify:true})
const {Layout,Picker,Gallery,pages} = await import('./.cache/layout.mjs')
const plain = html => html.replace(/<[^>]*>/g,' ').replace(/&[a-z0-9#]+;/gi,' ').replace(/\s+/g,' ').trim()
const slug = t => t.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/\s/g,'-')
const index = []
const htmlByPath = new Map()
const url = p => root + (p.id ? p.id+'/' : '')
for (const p of pages) {
  const raw = readFileSync('content/'+p.file+'.md','utf8').replace(/\r/g,'')
  const h = raw.match(/^# (.+)$/m)
  if (!h) throw Error(p.file)
  const title = h[1].replaceAll('`','')
  const toc = [], ids = new Set()
  const md = raw.slice(h.index+h[0].length).trim().replace(/\[!WARNING\]\n>/g,'')
  let body = marked.parse(md).replace(/<h([23])>(.*?)<\/h\1>/g,(_,n,text)=>{
    const label=plain(text)
    let id=slug(label)
    while(ids.has(id)) id+='-1'
    ids.add(id)
    if(n==='2') toc.push({label,id})
    return '<h'+n+' id="'+id+'">'+text+'</h'+n+'>'
  }).replace(/(href|src)="([^"]+)"/g,(_,attr,target)=>{
    if (/^(https?:|#|mailto:)/.test(target)) return _
    const [path,hash] = target.split('#')
    const local=pages.find(page=>page.file+'.md'===path)
    let dest=local?url(local):path.startsWith('screenshots/spofy-')?root+path.split('/').at(-1):new URL(target,project+'/blob/main/docs/').href
    if(dest.endsWith('/examples/server-resources/')) dest=dest.replace('/blob/','/tree/')
    if(local && hash) dest+='#'+hash
    return attr+'="'+dest+'"'
  }).replaceAll('<table>','<div class="table"><table>').replaceAll('</table>','</table></div>')
  const ru=p.lang==='ru'
  if(body.includes('<!-- picker -->')) body=body.replace('<!-- picker -->',()=>renderToStaticMarkup(createElement(Picker,{ru})))
  if(body.includes('<!-- gallery -->')) body=body.replace('<!-- gallery -->',()=>renderToStaticMarkup(createElement(Gallery,{ru,root})))
  if (/<(script|iframe|object|embed)\b|\son\w+=|(?:href|src)=\"javascript:/i.test(body)) throw Error('Unsafe HTML in '+p.file)
  const description=plain(body).slice(0,158)
  const html='<!doctype html>'+renderToStaticMarkup(createElement(Layout,{p,title,body,toc,root,url,site,project,description}))
  const folder='dist/'+p.id
  mkdirSync(folder,{recursive:true})
  writeFileSync(folder+'/index.html',html)
  htmlByPath.set(url(p),{html,ids:new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]))})
  index.push({url:url(p),title,lang:p.lang,text:plain(body).toLowerCase()})
}
for(const [path,{html}] of htmlByPath) {
  for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if(!link.startsWith(root) && !link.startsWith('#')) continue
    const [target,anchor]=link.split('#')
    if(target && !target.endsWith('/')){
      readFileSync('dist/'+target.slice(root.length))
      continue
    }
    const page=htmlByPath.get(target||path)
    if(!page || (anchor && !page.ids.has(decodeURIComponent(anchor)))) throw Error(path+' links to '+link)
  }
}
writeFileSync('dist/llms.txt', [
  '# Spofy Trainer + Online',
  '> Spofy v4.6.1 includes game data for GTA VI 1.0.2.1. Verify integration in the main menu before playing.',
  '',
  '- [Install with an agent](https://raw.githubusercontent.com/Makedonskiyy/Spofy/main/skills/install-spofy/SKILL.md)',
  ...index.map(p=>'- ['+p.title+'](https://makedonskiyy.github.io'+p.url+')')
].join('\n'))
writeFileSync('dist/index.json',JSON.stringify(index))
writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+site+(p.id?p.id+'/':'')+'</loc></url>').join('')+'</urlset>')
console.log('Rendered '+index.length+' pages')
