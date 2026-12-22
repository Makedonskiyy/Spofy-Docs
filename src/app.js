import {translator} from './locale.js'
const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const t=translator(document.documentElement.lang)
const root=document.body.dataset.root
const dialog=$('dialog')
const input=$('.find input')
const menu=$('.burger')
function toggle(on){
 menu.setAttribute('aria-expanded',on)
 document.body.classList.toggle('open',on)
}
menu.onclick=()=>toggle(!document.body.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#nav,.burger')) toggle(false)})
const languages=$('#languages')
$('#language').onclick=()=>{
 languages.showModal()
 languages.querySelector('[aria-current]').focus()
}
$('[data-lang-close]').onclick=()=>languages.close()
languages.onclick=e=>{if(e.target===languages)languages.close()}
languages.onclose=()=>$('#language').focus()
let index, timer, submitWhenReady=false
const results=$('.results')
function display(){
 const query=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
 if(!index) return
 const scored=index.map(page=>{
  const heading=page.title.toLowerCase()
  if(!query.every(term=>heading.includes(term)||page.text.includes(term))) return null
  return {page,score:query.filter(term=>heading.includes(term)).length*5+Number(page.lang===document.documentElement.lang)}
 }).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,12)
 results.replaceChildren()
 for(const {page} of scored){
  const link=document.createElement('a')
  link.href=page.url
  link.textContent=page.title
  const label=document.createElement('small')
  label.textContent=page.lang
  link.append(label)
  results.append(link)
 }
 if(!scored.length) results.textContent=t('No matching guides','Ничего не найдено')
}
dialog.onclose=()=>{submitWhenReady=false}
async function search(){
 toggle(false)
 if(!dialog.open) dialog.showModal()
 input.focus()
 input.select()
 if(!index){
  results.textContent=t('Loading…','Загрузка…')
  try{
   const res=await fetch(root+'index.json')
   if(!res.ok) throw Error()
   index=await res.json()
  }catch{results.textContent=t('Search unavailable. Try again.','Поиск недоступен. Повторите попытку.');return}
 }
 display()
 if(submitWhenReady && dialog.open) results.querySelector('a')?.click()
 submitWhenReady=false
}
$('#search').onclick=search
$('[data-close]').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
input.oninput=()=>{submitWhenReady=false;display()}
document.addEventListener('keydown',e=>{
 if(languages.open) return
 if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'){e.preventDefault();search()}
 if(e.key==='Escape')toggle(false)
 if(!dialog.open) return
 const links=all('.results a')
 if(e.key==='Enter'&&e.target===input){e.preventDefault();if(!index)submitWhenReady=true;else links[0]?.click();return}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault()
  const n=links.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)
  ;(links[n]||input).focus()
 }
})
async function copy(text){
 const toast=$('#toast')
 try{await navigator.clipboard.writeText(text);toast.textContent=t('Copied','Скопировано')}
 catch{window.prompt(t('Copy this text','Скопируйте текст'),text);return}
 clearTimeout(timer);toast.hidden=false;timer=setTimeout(()=>toast.hidden=true,1700)
}
$('[data-copy-page]').onclick=()=>copy($('h1').innerText+'\n\n'+$('article').innerText)
for(const pre of all('pre')){
 const button=document.createElement('button')
 button.textContent=t('Copy','Копировать')
 button.onclick=()=>copy(pre.querySelector('code').textContent)
 pre.append(button)
}
for(const option of all('.editions button')){
 option.onclick=()=>{
  for(const item of option.parentNode.children) item.setAttribute('aria-pressed',item===option)
  if(option.dataset.edition){
   $('#edition').textContent=option.dataset.edition==='Both'?t('Trainer + Online','Тренер + Онлайн'):option.dataset.edition
   $('#detail').textContent=option.dataset.detail
  }else{
   $('#screen').alt=option.textContent
   $('#zoom').href=$('#screen').src=option.dataset.screen
  }
 }
}
const promptButton=$('[data-prompt]')
if(promptButton) promptButton.onclick=()=>{
 const edition=$('[data-edition][aria-pressed=true]').dataset.edition
 copy(t('Install Spofy. Preferred edition: ','Установи Spofy. Предпочтительный вариант: ')+edition+'.\n'+t(
 'Offer stable release tags and confirm my edition with buttons or a numbered list. Explain overlay limitations. Ask about my runner and paths, request permission before searching, and preview before installing. Follow this guide:',
 'Предложи стабильные версии и подтверди комплектацию кнопками или по номеру. Объясни ограничения оверлея. Спроси про раннер и пути, запроси разрешение на поиск и покажи план до установки. Следуй инструкции:'
 )+'\nhttps://raw.githubusercontent.com/Makedonskiyy/Spofy/main/skills/install-spofy/SKILL.md')
}
const sections=all('article h2'),toc=all('aside>a')
function highlight(){
 const active=sections.filter(h=>h.getBoundingClientRect().top<=145).length-1
 toc.forEach((a,i)=>a.classList.toggle('active',i===Math.max(0,active)))
}
highlight()
window.addEventListener('scroll',highlight,{passive:true})
