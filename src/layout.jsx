import {translator} from './locale.js'
import {BookOpen,MonitorDown,Bot,Keyboard,Gamepad2,Cable,Server,Globe,SquareTerminal,Blocks,Activity,Car,Menu,Search,Download,ArrowUpRight,Copy,AlignLeft,Globe2,ChevronDown,ChevronRight,Settings2,X,FileText,ArrowRight} from 'lucide-react'

const languages={en:'English',ru:'Русский',de:'Deutsch',es:'Español',fr:'Français',it:'Italiano','pt-BR':'Português',tr:'Türkçe','zh-CN':'简体中文','zh-TW':'繁體中文'}
const chooser={
 en:['Choose language','Windows setup','Close'],ru:['Выберите язык','Установка на Windows','Закрыть'],
 de:['Sprache wählen','Windows-Installation','Schließen'],es:['Elegir idioma','Instalación en Windows','Cerrar'],
 fr:['Choisir la langue','Installation sous Windows','Fermer'],it:['Scegli la lingua','Installazione su Windows','Chiudi'],
 'pt-BR':['Escolha o idioma','Instalação no Windows','Fechar'],tr:['Dil seçin','Windows kurulumu','Kapat'],
 'zh-CN':['选择语言','Windows 安装指南','关闭'],'zh-TW':['選擇語言','Windows 安裝指南','關閉']
}
const guides=[
 ['','start','Quick start',BookOpen,0,'ru','start-ru','Быстрый старт'],
 ['windows','INSTALL','Windows setup',MonitorDown,0,'ru/windows','INSTALL.ru','Установка на Windows'],
 ['agent','agent','Install with an agent',Bot,0,'ru/agent','agent-ru','Установка через ИИ'],
 ['controls','status','Controls & diagnostics',Keyboard,0,'ru/controls','status-ru','Клавиши и диагностика'],
 ['co-op','play','Play with friends',Gamepad2,1,'ru/co-op','play-ru','Игра с друзьями'],
 ['hosting','HOSTING','Linux hosting',Server,2],
 ['dedicated','DEDICATED_SERVERS','Dedicated server',SquareTerminal,2],
 ['relay','RELAY_HOSTING','Relay service',Globe,2],
 ['lua','LUA_SCRIPTING','Lua scripting',FileText,3],
 ['plugins','PLUGIN_SDK','Plugin SDK',Blocks,3],
]
const extra=[
 ['ru/network','NETWORK-RU','Коды и UDP',Cable,1],
 ['ru/menu','online-menu','Меню Online',Settings2,1],
 ['ru/vehicles','vehicle-handoff','Транспорт',Car,1],
 ['ru/logs','diagnostics-ru','Журналы',Activity,1]
]
const make=([id,file,label,Icon,section],lang='en',pair='')=>({id,file,label,Icon,section,lang,pair})
export const pages=[
 ...guides.map(g=>make(g,'en',g[5]||'ru')),
 ...guides.filter(g=>g[5]).map(g=>make([g[5],g[6],g[7],g[3],g[4]],'ru',g[0])),
 ...extra.map(g=>make(g,'ru','co-op')),
 ...Object.keys(languages).slice(2).map(lang=>make([lang+'/windows','INSTALL.'+lang,languages[lang],MonitorDown,0],lang,'windows'))
]

const editionNames=['Both','Trainer','Online']
export function Picker({ru}){
 const descriptions=ru?['Тренер и совместная игра в одной DLL.','Только функции одиночного режима.','Кооператив без функций тренера.']:['Trainer and online co-op in one DLL.','Single-player trainer tools only.','Co-op without trainer cheats.']
 return <div className="picker">
  <div className="editions" role="group" aria-label={ru?'Комплектация':'Edition'}>{editionNames.map((name,i)=><button key={name} data-edition={name} data-detail={descriptions[i]} aria-pressed={i===0}>{name}</button>)}</div>
  <div className="selection"><div><strong id="edition">{ru?'Тренер + Онлайн':'Trainer + Online'}</strong><p id="detail" aria-live="polite">{descriptions[0]}</p></div>
  <button className="primary" data-prompt><Copy size={16}/>{ru?'Запрос для ИИ':'Copy agent prompt'}</button></div>
 </div>
}
export function Gallery({ru,root}){
 const choices=ru?['Хост','Код','Игроки']:['Host','Invite code','Players']
 const src=i=>root+'spofy-'+['play','code','player'][i]+(ru?'':'-en')+'.png'
 return <figure><div className="editions">{choices.map((label,i)=><button key={label} data-screen={src(i)} aria-pressed={i===0}>{label}</button>)}</div>
 <a id="zoom" href={src(0)} target="_blank" rel="noreferrer"><img id="screen" src={src(0)} alt={choices[0]} width="1920" height="1080"/></a>
 <figcaption>{ru?'Пример интерфейса с тестовыми данными. Нажмите для увеличения.':'Sample session data. Open the image for a full-size view.'}</figcaption></figure>
}

export function Layout({p,title,body,toc,root,url,site,project,description}){
 const ru=p.lang==='ru'
 const t=translator(p.lang)
 const home=root+(ru?'ru/':'')
 const find=id=>pages.find(x=>x.id===id)
 const [choose,setup,close]=chooser[p.lang]
 const nav=pages.filter(x=>x.lang===(ru?'ru':'en')||(ru && x.section>=2)).sort((a,b)=>a.section-b.section)
 const groups=ru?['Начало работы','Совместная игра','Серверы (EN)','Разработка (EN)']:['Getting started','Online','Hosting','Developers']
 const translated=ru||p.lang==='en'
 const next=translated?nav[nav.findIndex(x=>x===p)+1]:null
 const edit='https://github.com/Makedonskiyy/Spofy-Docs/edit/main/content/'+p.file+'.md'
 const search=t('Search docs','Поиск по сайту')
 return <html lang={p.lang}>
 <head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
 <title>{title+' | Spofy Docs'}</title><meta name="description" content={description}/>
 <link rel="canonical" href={site+(p.id?p.id+'/':'')}/><link rel="icon" href={root+'mark.svg'}/><link rel="stylesheet" href={root+'style.css'}/><script defer src={root+'app.js'}/></head>
 <body data-root={root}>
 <a className="skip" href="#content">{t('Skip to content','К содержанию')}</a>
 <header><div className="bar">
 <button className="burger" aria-controls="nav" aria-expanded="false" aria-label={t('Navigation','Навигация')}><Menu size={21}/></button>
 <a className="brand" href={home}><img src={root+'mark.svg'} alt="" width="27" height="27"/>Spofy <span>Docs</span></a>
 <button id="search" aria-label={search}><Search size={17}/><span>{search}</span><kbd>Ctrl K</kbd></button>
 <div className="tools">
 <button id="language" aria-label={choose} aria-haspopup="dialog" aria-controls="languages"><Globe2 size={17}/><span>{p.lang.toUpperCase()}</span><ChevronDown size={13}/></button>
 <a className="repo" href={project}>GitHub <ArrowUpRight size={14}/></a>
 <a className="primary" aria-label={t('Releases','Релизы')} href={project+'/releases/latest'}><Download size={16}/><span>{t('Releases','Релизы')}</span></a>
 </div></div></header>
 <div className="shell">
 <nav id="nav" aria-label={t('Guides','Статьи')}>{!translated&&<section><h2>{t("Guides","Статьи")}</h2><a href={url(p)} aria-current="page"><MonitorDown size={17}/>{setup}</a></section>}{groups.map((label,i)=><section key={label}>
 <h2>{label}{!translated&&" (EN)"}</h2>{nav.filter(x=>x.section===i).map(x=><a key={x.id} aria-current={x===p?'page':undefined} href={url(x)}><x.Icon size={17} strokeWidth={1.8}/>{x.label}</a>)}
 </section>)}
 <a className="source" href={project+'/issues'}>{t('Report an issue','Сообщить об ошибке')} <ArrowUpRight size={14}/></a>
 </nav>
 <main id="content">
 <div className="crumb"><a href={home}>{t('Guides','Статьи')}</a> <ChevronRight size={14}/> {translated?groups[p.section]:setup}</div>
 <h1>{title}</h1>
 <article dangerouslySetInnerHTML={{__html:body}}/>
 {next && <a className="next" href={url(next)}>{next.label}<ArrowRight size={17}/></a>}
 <footer>{t('Unofficial community project. Independent of Rockstar Games and Take-Two Interactive.','Независимый проект сообщества. Не связан с Rockstar Games и Take-Two Interactive.')}</footer>
 </main>
 <aside>{!!toc.length&&<><b><AlignLeft size={16}/>{t('On this page','На странице')}</b>{toc.map(a=><a href={'#'+a.id} key={a.id}>{a.label}</a>)}</>}
 <div><button data-copy-page><Copy size={15}/>{t('Copy page','Скопировать текст')}</button>
 <a href={edit}><FileText size={15}/>{t('Edit on GitHub','Править на GitHub')}</a></div>
 </aside>
 </div>
 <dialog aria-label={search}><div className="find"><Search size={20}/><input autoFocus type="search" aria-label={search} placeholder={search}/><button aria-label={close} data-close><X size={20}/></button></div><div className="results"/></dialog>
 <dialog id="languages" aria-labelledby="language-title">
 <div className="lang-head"><h2 id="language-title">{choose}</h2><button aria-label={close} data-lang-close><X size={19}/></button></div>
 <div className="lang-list">{Object.entries(languages).map(([code,name])=>{
 const exact=code===p.lang?p:pages.find(x=>x.lang===code && x.id===p.pair && x.pair===p.id)
 const target=exact||find(code==='en'?'windows':code+'/windows')
 return <a key={code} href={url(target)} hrefLang={code} aria-current={code===p.lang?'page':undefined}>
 <span lang={code}>{name}</span>{!exact&&p.file.split('.')[0]!=='INSTALL'&&<small>{setup}</small>}
 {code===p.lang?<span aria-hidden="true">✓</span>:<ChevronRight size={15}/>}</a>
 })}</div></dialog>
 <div role="status" id="toast" hidden/>
 </body></html>
}
