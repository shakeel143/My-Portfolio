import React, {useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Sprout, Languages, BookOpen, FileSearch, Network, ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail, Moon, Sun, Menu, X, ShieldCheck, ScanLine, GraduationCap, ArrowRight} from 'lucide-react'
import '@fontsource-variable/manrope'
import './portfolio.css'

const github='https://github.com/shakeel143'
const email='mailto:shakeelsanjrani143@gmail.com'
const linkedin='https://pk.linkedin.com/in/shakeel-ahmed-b40b8791'
const projects=[
 ['Qwen Sindhi','AI & NLP','I fine-tuned Qwen3 to convert Roman Sindhi into Perso-Arabic Sindhi offline. The Windows app runs on a CPU using Ollama.','QLoRA · Python · Ollama','Model','https://huggingface.co/shakeel143/qwen3-1.7b-sindhi-transliteration'],
 ['ANPR Smart Gate','Computer vision','A simulated gate that reads number plates, checks vehicle records and sends uncertain matches to a guard for review.','FastAPI · SQLite · Tesseract.js','Live demo','https://shakeel143.github.io/anpr-smart-gate/','Alpha 3 code',github+'/anpr-smart-gate/tree/feature/v2-alpha3'],
 ['SmartStep Academy','Android','An Android learning app for students to study from videos and PDFs, take quizzes and explore books. A web dashboard manages the content.','Java · PHP · MariaDB','Website','https://smartstepacademy.online/'],
 ['JevRAG Gate','AI & NLP','A tool for checking generated answers against retrieved passages. Test a fixed answer to see what the evidence supports.','JavaScript · BM25 · OpenRouter','Source code',github+'/jevrag-gate/tree/v1.1.0'],
 ['SmartPedhi AI','Web apps','I built a hackathon prototype for Pakistani agricultural retailers to compare prices, research suppliers and set a budget in rupees.','React · FastAPI · SQLite','Source code',github+'/smartpedhi-ai'],
 ['JevHire','Web apps','Recruiters can compare multiple résumés against job criteria. Candidates can check which requirements their résumé covers before applying.','React · Cloudflare Workers','Try the app','https://huggingface.co/spaces/shakeel143/JevHire'],
 ['Jev Multilingual','AI & NLP','I adapted LughaatNLP’s Jev-Urdu model for Sindhi and Roman Sindhi to classify topics, analyze sentiment and route support requests.','PyTorch · Gradio','Demo','https://huggingface.co/spaces/shakeel143/jev-multilingual-demo','Code',github+'/jev-multilingual'],
 ['MehranLM','Open source','Five of my pull requests were merged into this Sindhi language project. I contributed Unicode normalization, corpus checks and automated tests.','Python · Unicode · NLP','Merged contributions','https://github.com/IshaqJunejo/MehranLM/pulls?q=is%3Apr+author%3Ashakeel143+is%3Amerged'],
 ['Sindhi transliteration','Research','My MS research compares recurrent networks and a byte-level Transformer on the same task of converting Roman Sindhi to Perso-Arabic script.','BiLSTM · BiGRU · ByT5','Research background','#about']
]
function Cover({i}){
 return <div className={'cover art'+i} aria-hidden="true">{[
 <div className="words"><span>Sindh</span><ArrowRight/><span lang="sd" dir="rtl">سنڌ</span></div>,
 <div className="plate"><ScanLine size={140}/><b>ABC-123</b></div>,
 <div className="phone"><GraduationCap size={44}/><strong>SmartStep</strong><small>My courses</small><i/><i/></div>,
 <ShieldCheck/>, <Sprout/>, <FileSearch/>, <Languages/>, <Network/>, <BookOpen/>
 ][i]}</div>
}
function App(){
 const [dark,setDark]=useState(localStorage.getItem('theme')==='dark')
 const [open,menu]=useState(false)
 const [filter,select]=useState('All')
 const visible=projects.filter(p=>filter==='All'||p[1]===filter)
 return <div className={dark?'theme dark':'theme'} id="home">
 <header><div className="wrap bar">
 <a href="#home" className="logo" aria-label="Shakeel Ahmed home"><em>&lt;</em>SA<em>/&gt;</em></a>
 <nav className={open?'open':''} onClick={()=>menu(false)}>{['Home','Projects','About','Contact'].map(x=><a key={x} href={'#'+x.toLowerCase()}>{x}</a>)}</nav>
 <button aria-label="Toggle dark mode" aria-pressed={dark} onClick={()=>{localStorage.setItem('theme',dark?'light':'dark');setDark(!dark)}}>{dark?<Sun/>:<Moon/>}</button>
 <a className="btn" href={email}>Let’s talk <ArrowUpRight/></a>
 <button className="menu" aria-label="Navigation" aria-expanded={open} onClick={()=>menu(!open)}>{open?<X/>:<Menu/>}</button>
 </div></header>
 <main className="wrap">
 <section className="hero">
 <div><div className="hello"><span/> Hello, I’m</div>
 <h1>Shakeel Ahmed<span>.</span></h1>
 <h2>Android Developer &amp; AI Engineer</h2>
 <p>I build Android apps and AI tools in Sindh, Pakistan. My work ranges from learning platforms to language models for Sindhi.</p>
 <div className="row"><a className="btn" href="#projects">View projects <ArrowDown/></a><a className="btn outline" href="https://drive.google.com/file/d/14jn3Ci4Rs6yV7aMECuEYnpmuKDeAtQ3j/view" target="_blank" rel="noreferrer"><FileText/>View résumé</a></div>
 <div className="row socials">{[[Github,github,'GitHub'],[Linkedin,linkedin,'LinkedIn'],[Mail,email,'Email']].map(([Icon,url,label])=><a key={label} aria-label={label} href={url}><Icon/></a>)}</div></div>
 <img src="/desk.png" alt="" width="1536" height="1024"/>
 </section>
 <section id="projects"><div className="heading"><h2>Selected projects<span>.</span></h2><a href={github+'?tab=repositories'}>More on GitHub <ArrowUpRight/></a></div>
 <div className="filters" role="group" aria-label="Project filters">
 {['All',...new Set(projects.map(p=>p[1]))].map(key=><button key={key} aria-pressed={filter===key} onClick={()=>select(key)}>{key}{key==='All'?' ('+projects.length+')':''}</button>)}
 </div>
 <div className="grid">{visible.map(project=>{const [name,type,desc,stack,label,url,second,url2]=project
 const i=projects.indexOf(project)
 return <article key={name}>
 <a href={url} aria-label={name}><Cover i={i}/></a>
 <div className="body"><small>{type}</small><h3>{name}</h3><p>{desc}</p><strong>{stack}</strong>
 <div className="row"><a href={url}>{label}<ArrowUpRight/></a>{second&&<a href={url2}>{second}<ArrowUpRight/></a>}</div></div></article>})}</div></section>
 <section id="about"><img src="/avatar.png" alt="Shakeel Ahmed" width="94" height="94"/><div><h2>About me<span>.</span></h2>
 <p>I’m pursuing an MS in Information Technology at QUEST, Nawabshah. My research explores how to write Sindhi typed in Latin letters in its Perso-Arabic script. I’ve compared recurrent neural networks with a byte-level Transformer for this task.</p>
 <div className="row"><a href="https://scholar.google.com/citations?user=tzMR450AAAAJ">Google Scholar <ArrowUpRight/></a><a href="https://developers.google.com/profile/u/shakeel_android">Google Developer <ArrowUpRight/></a><a href="https://stackoverflow.com/users/13787521/shakeel-ahmed">Stack Overflow <ArrowUpRight/></a></div></div></section>
 <section id="contact"><h2>Let’s talk<span>.</span></h2><p>Have an Android project, a research question or a role in mind?</p><div className="row"><a href={email}>{email.slice(7)} <ArrowUpRight/></a><a href="https://wa.me/923073135966">WhatsApp <ArrowUpRight/></a></div></section>
 </main><footer className="wrap">© {new Date().getFullYear()} Shakeel Ahmed<a href="#home">Back to top ↑</a></footer></div>
}
createRoot(document.getElementById('root')).render(<App/>)
