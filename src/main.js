import {modes,validateBank,validateProgress,eligible,generate,score,total,analyze} from './core.js'
import {storage} from './store.js'

const pilot = Object.values(import.meta.glob('../question_bank/published/pilot.json',{eager:true,import:'default'}))[0]
const $ = s=>document.querySelector(s)
const main = $('main')
const paths = {
  Estudiar:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  Historial:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2',
  Estadísticas:'M4 20v-6h3v6zM11 20V4h3v16zM18 20V9h3v11z',
  Bancos:'M3 6C3 1 21 1 21 6S3 11 3 6V18C3 23 21 23 21 18V6M3 12C3 17 21 17 21 12',
  luna:'M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z',
  sol:'M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  timer:'M21 14a9 9 0 1 1-18 0a9 9 0 1 1 18 0M9 2h6M12 14l4-4',
  cap:'M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v7',
  arrow:'M4 12h16m-6-6 6 6-6 6',
  settings:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z',
}
const icon = name=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
const esc = x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num = x=>x.toLocaleString('es-ES',{maximumFractionDigits:2})
const time = x=>[Math.floor(x/60),Math.floor(x%60)].map(n=>String(n).padStart(2,'0')).join(':')
const names = ['Meristemos','Protectores y secretores','Parénquimas y mecánicos','Conductores','Tallo','Raíz','Hoja','Flor','Fruto y semilla']
const topics = names.map((_,i)=>8+i)
const levels = [1,2,3,4,5]
const pages = {Estudiar:setup,Historial:historyPage,Estadísticas:stats,Bancos:banks}
let bank, sessions, analysis, active, interval, started, index, corrected, saving
let mode = 'Estudio'
function theme(dark) {
  document.body.classList.toggle('dark',dark)
  $('#theme').innerHTML = icon(dark?'sol':'luna')
  localStorage.dark = dark
}
theme(localStorage.dark==='true')
$('#theme').onclick = ()=>theme(!document.body.classList.contains('dark'))
$('nav').innerHTML = Object.keys(pages).map(p=>`<button>${icon(p)}${p}</button>`).join('')
for (const b of $('nav').children) b.onclick = ()=>openPage(b.textContent)
function openPage(page) {
  if (saving || (active && !confirm('¿Salir y descartar el cuestionario en curso?'))) return
  clearInterval(interval)
  active = null
  for (const b of $('nav').children) b.classList.toggle('selected',b.textContent===page)
  analysis = analyze(sessions)
  pages[page]()
  focusMain()
}
function focusMain() {
  main.focus()
  window.scrollTo(0,0)
}
const heading = title=>`<h1>${title}</h1>`
const button = (id,label)=>`<button id="${id}" class="primary">${label} ${icon('arrow')}</button>`
const row = (label,value)=>`<div class="row"><span>${label}</span><b>${value}</b></div>`
const hints = ['Corrige cada pregunta a tu ritmo.', 'Consulta la corrección al finalizar.', 'Recibe la solución al avanzar.', 'Practica tus fallos pendientes.', 'Combina errores, conceptos difíciles y nuevos.', 'Solo niveles 4 y 5.', 'Solo preguntas con imagen.', 'Elige los filtros y corrige al final.']
function setup() {
  if (!bank.questions.length) {
    main.innerHTML = heading('Sin preguntas disponibles')+button('load','Importar banco')
    $('#load').onclick = ()=>openPage('Bancos')
    return
  }
  main.innerHTML = heading('Nuevo cuestionario')+`
  <p>Configura tu sesión de biología vegetal.</p>
  <form class="grid">
  <section>
    <h2>${icon('settings')}Configuración</h2>
    <h3>Modo de práctica</h3>
    <div class="modes">${modes.slice(0,2).map((m,i)=>`<button type="button" data-mode="${m}">${icon(i?'timer':'cap')}<span><b>${m}</b><small>${i?'Corrección al final':'Corrección por pregunta'}</small></span></button>`).join('')}
    <select aria-label="Otros modos"><option disabled value="">Más modos</option>${modes.slice(2).map(m=>`<option>${m}</option>`).join('')}</select></div>
    <small id="hint"></small>
    <div class="line"><h3>Temas</h3><button type="button" id="all"></button></div>
    <div class="topics">${topics.map((t,i)=>`<label><input type="checkbox" name="topic" value="${t}" checked><small>${String(t).padStart(2,'0')}</small>${names[i]}</label>`).join('')}</div>
    <h3>Dificultad</h3>
    <div class="levels"><button type="button" id="any">Todas</button>${levels.map(l=>`<label><input type="checkbox" name="level" value="${l}">${l}</label>`).join('')}</div>
    <div class="line options"><label>N.º de preguntas <input id="count" type="number" min="1" required value="10"></label>
    <label>Tiempo (min) <input id="minutes" type="number" min="0" max="1440" placeholder="Sin límite"></label></div>
    <label><input id="repeat" type="checkbox">Permitir repeticiones</label>
  </section>
  <aside><section class="summary">
    <div class="art"><small>Resumen de sesión</small><strong id="amount"></strong><span id="statements"></span></div>
    <div id="summary" aria-live="polite"></div>
    ${button('start','Empezar cuestionario')}
  </section>
  <details open><summary>Sistema de evaluación</summary>Por pregunta, cada acierto suma 1 punto y cada dos errores restan 1. Los blancos no penalizan. Mínimo 0 puntos por pregunta.</details>
  </aside></form>`
  const form = $('form')
  let pool
  const checked = name=>Array.from(form.querySelectorAll('input[name='+name+']:checked'),x=>Number(x.value))
  function update(clamp=true) {
    const ts = checked('topic'), ls = checked('level')
    const advanced = mode===modes[5]
    for (const b of form.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed',mode===b.dataset.mode)
    $('select').value = modes.indexOf(mode)>1 ? mode : ''
    $('#hint').textContent = $('select').value ? hints[modes.indexOf(mode)] : ''
    $('#all').textContent = ts.length===9?'Desmarcar todos':'Seleccionar todos'
    $('#any').setAttribute('aria-pressed',!ls.length)
    $('.levels').inert = advanced
    pool = eligible(bank,mode,ts,ls.length?ls:levels,analysis)
    const count = $('#count')
    count.max = $('#repeat').checked?500:pool.length
    if (clamp && pool.length && count.valueAsNumber>Number(count.max)) count.value=count.max
    const n = pool.length ? Number(count.value) : 0
    $('#amount').textContent = n+(n===1?' pregunta':' preguntas')
    $('#statements').textContent = n*4+' afirmaciones'
    $('#summary').innerHTML = row('Modo',mode)+row('Temas',ts.length===9?'Todos':ts.length+' de 9')+row('Dificultad',ls.join(', ')||'Todas')+row('Tiempo',Number($('#minutes').value)?$('#minutes').value+' min':'Sin límite')+
      `<small>${pool.length===1?'1 pregunta disponible':pool.length?pool.length+' preguntas disponibles':mode===modes[3]?'No hay errores pendientes con estos filtros.':'Sin preguntas para esta selección.'}</small>`
    $('#start').disabled = !pool.length
  }
  function choose(m) {
    mode = m
    for (const x of form.elements.level) x.checked = mode===modes[5] && x.value>=4
    update()
  }
  for (const b of form.querySelectorAll('[data-mode]')) b.onclick = ()=>choose(b.dataset.mode)
  $('select').onchange = e=>choose(e.target.value)
  $('#all').onclick = ()=>{
    const on = checked('topic').length!==9
    for (const x of form.elements.topic) x.checked = on
    update()
  }
  $('#any').onclick = ()=>choose(mode)
  form.oninput = e=>{
    if (e.target !== $('select')) update(e.target!==$('#count'))
  }
  form.onsubmit = e=>{
    e.preventDefault()
    const items = generate(pool,Number($('#count').value),mode,analysis)
    active = {sessionId:crypto.randomUUID(),bankVersion:bank.bankVersion,mode,items}
    const limit = Number($('#minutes').value)*60
    index=0
    corrected=false
    started=Date.now()
    const deadline = started+limit*1000
    if (limit) interval=setInterval(()=>{
      const left = Math.ceil((deadline-Date.now())/1000)
      if (left<=0) finish()
      else $('#clock').textContent=time(left)
    },250)
    renderQuestion()
  }
  choose(mode)
}

const answer = a=>a===null?'En blanco':a?'Verdadero':'Falso'
const source = r=>esc(r.file)+' · pág. '+r.page
function questionHtml(item,show) {
  const {question:q,answers} = item
  const pic = q.image
  return `<small>Temas ${q.topics.join(', ')} · Nivel ${q.difficulty}</small>
  <h2>${esc(q.concept)}</h2>
  ${pic?`<img src="/${esc(pic.path)}" alt="${esc(pic.alt)}"><small>${source(pic.reference)}</small>`:''}
  ${q.statements.map((s,i)=>`<fieldset><legend>${i+1}. ${esc(s.text)}</legend>
  ${show?`<b class="${answers[i]===null?'':answers[i]===s.truth?'good':'bad'}">Tu respuesta · ${answer(answers[i])}</b> &nbsp; Correcta · ${answer(s.truth)}
    <p>${esc(s.explanation)}</p><small>${s.references.map(source).join('<br>')}</small>`:
    [true,false,null].map((a,j)=>`<label><input type="radio" name="${i}" value="${j}" ${answers[i]===a?'checked':''}>${answer(a)}</label>`).join('')}
  </fieldset>`).join('')}`
}
function recordTime() {
  const now=Date.now()
  if (!corrected) active.items[index].seconds+=Math.max(0,now-started)/1000
  started=now
}
function renderQuestion() {
  const {items,mode}=active
  const instant = [modes[0],modes[2]].includes(mode)
  const item=items[index], last=index===items.length-1
  const mark=instant && !corrected
  main.innerHTML=`<article><div class="line"><h2>${mode} · ${index+1} de ${items.length}</h2><b id="clock"></b></div>
    <progress max="${items.length}" value="${index+1}"></progress>
    <section>${corrected?result([item]):''}${questionHtml(item,corrected)}</section>
    <div class="line"><button id="prev" ${instant||!index?'disabled':''}>Anterior</button>
    ${button('next',mark?'Corregir':last?'Finalizar':'Siguiente')}</div></article>`
  main.onchange=e=>{
    if (e.target.type==='radio') item.answers[e.target.name]=[true,false,null][e.target.value]
  }
  $('#prev').onclick=()=>{recordTime();index--;renderQuestion()}
  $('#next').onclick=()=>{
    if (last && !mark) return finish()
    recordTime()
    corrected=mark
    if (!mark) index++
    renderQuestion()
  }
  focusMain()
}
async function finish() {
  if (saving || !active) return
  clearInterval(interval)
  recordTime()
  active.timestamp=Date.now()
  for (const item of active.items) item.score=score(item)
  saving=true
  main.inert=true
  try {
    await storage('sessions',[...sessions,active])
    sessions.push(active)
    const done=active
    active=null
    review(done)
  } catch {
    alert('No se pudo guardar. Comprueba el espacio disponible y vuelve a intentarlo.')
    $('#next').onclick=finish
    $('#next').textContent='Reintentar guardado'
  } finally {saving=false;main.inert=false}
}
function result(items) {
  const t=total(items)
  return `<h2>Nota · ${num(t.grade)} / 10</h2><p>${t.points}/${items.length*4} puntos · Aciertos ${t.hits} · Errores ${t.errors} · Blancos ${t.blanks} · Penalización efectiva ${t.penalty} · ${time(t.seconds)}</p>`
}
function review(s) {
  main.innerHTML=`<article>${heading('Resultados')}${result(s.items)}
    ${button('again','Nuevo cuestionario')} ${s.items.some(i=>i.score.errors)?'<button id="retry">Repasar errores pendientes</button>':''}
    ${s.items.map((item,i)=>`<section><h3>Pregunta ${i+1} · ${item.score.points}/4 puntos · ${time(item.seconds)}</h3>${questionHtml(item,true)}</section>`).join('')}</article>`
  $('#again').onclick=()=>{mode=modes[0];openPage('Estudiar')}
  if ($('#retry')) $('#retry').onclick=()=>{mode=modes[3];openPage('Estudiar')}
  focusMain()
}
function historyPage() {
  main.innerHTML=heading('Historial')+(sessions.length?sessions.map((s,i)=>`<section><small>${new Date(s.timestamp).toLocaleString('es-ES')} · Banco ${esc(s.bankVersion)}</small>
    <h2>${s.mode} · ${s.items.length} preg.</h2>${result(s.items)}<button data-session="${i}">Ver corrección →</button></section>`).reverse().join(''):'Todavía no has terminado ningún cuestionario.')
  for (const b of main.querySelectorAll('button')) b.onclick=()=>review(sessions[b.dataset.session])
}
function stats() {
  const items=sessions.flatMap(s=>s.items)
  main.innerHTML=heading('Estadísticas')
  if (!items.length) return main.append('Completa tu primera sesión para ver los resultados.')
  main.insertAdjacentHTML('beforeend',result(items)+row('Aciertos sobre el total',num(25*total(items).hits/items.length)+' %'))
  const groups = new Map()
  function add(label,hit) {
    const a=groups.get(label)||[0,0]
    a[0]+=Number(hit)
    a[1]++
    groups.set(label,a)
  }
  for (const {question:q,answers} of items) q.statements.forEach((s,i)=>{
    const hit=answers[i]===s.truth
    for (const t of q.topics) add('Tema '+t+' · '+names[t-8],hit)
    add('Nivel '+q.difficulty,hit)
    add('Técnica '+s.technique,hit)
    add('Concepto · '+q.concept,hit)
  })
  const concepts=new Set([...bank.questions.map(q=>q.concept),...analysis.mastery.keys()])
  main.insertAdjacentHTML('beforeend',`<section><h2>Dominio por concepto</h2><p>Últimas 20 respuestas sin contar blancos</p>
  ${[...concepts].map(c=>row(esc(c),analysis.mastery.has(c)?num(analysis.mastery.get(c))+' %':'Sin evaluar')).join('')}</section>
  <section><h2>Aciertos / total</h2>${[...groups.keys()].sort((a,b)=>a.localeCompare(b,'es',{numeric:true})).map(k=>row(esc(k),groups.get(k).join(' / '))).join('')}</section>`)
}
function banks() {
  main.innerHTML=heading('Bancos y progreso')+`<p>Los datos se guardan en este navegador. Exporta una copia antes de cambiarlos.</p>`
  for (const [key,label,info,data] of [
    ['bank','banco',esc(bank.bankVersion)+' · Preguntas disponibles · '+bank.questions.length,bank],
    ['sessions','progreso','Sesiones guardadas · '+sessions.length,{schemaVersion:1,sessions}]
  ]) {
    main.insertAdjacentHTML('beforeend',`<section id="${key}"><h2>${info}</h2><button>Exportar ${label}</button>
      <label>Importar ${label} <input type="file" accept=".json"></label></section>`)
    $('#'+key+' button').onclick=()=>{
      const a=document.createElement('a')
      a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
      a.download='biostudy-'+label+'.json'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    }
    $('#'+key+' input').onchange=async e=>{
      const file=e.target.files[0]
      if (!file) return
      e.target.value=''
      try {
        const json=JSON.parse(await file.text())
        const value=key==='bank'?validateBank(json):validateProgress(json)
        if (key==='bank') {
          for (const q of value.questions) {
            if (!q.image) continue
            const image=new Image()
            image.src='/'+q.image.path
            try {await image.decode()}
            catch {return alert('Imagen local no disponible en public/'+q.image.path)}
          }
        }
        if (!confirm('¿Reemplazar el '+label+' actual con '+file.name+'?')) return
        await storage(key,value)
        if (key==='bank') bank=value
        else sessions=value
        openPage('Bancos')
      } catch {alert('No se pudo importar. Comprueba el formato JSON v1, los datos publicados y el espacio disponible.')}
    }
  }
}

try {
  bank=await storage('bank')
  if (!bank) {
    bank=pilot?validateBank(pilot):{schemaVersion:1,bankVersion:'Sin banco',questions:[]}
    await storage('bank',bank)
  }
  sessions=await storage('sessions')||[]
  openPage('Estudiar')
} catch {main.textContent='No se pudo iniciar BioStudy. Comprueba que el navegador permita IndexedDB y que el banco sea compatible.'}
