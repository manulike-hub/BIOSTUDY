export const modes = ['Estudio', 'Simulacro', 'Práctica rápida', 'Repaso de errores', 'Adaptativo', 'Desafío avanzado', 'Visual', 'Personalizado']

function check(ok) {
  if (!ok) throw Error('Formato incompatible o datos incompletos. Revisa la versión, los identificadores y las referencias.')
}
const string = x => typeof x === 'string' && x.trim()
const range = (n,min,max) => Number.isInteger(n) && n >= min && n <= max
const list = a => Array.isArray(a) && a.length
const local = path => string(path) && !/[\\:%?#\x00-\x1f]/.test(path) &&
  path.split('/').every(part => part.trim() && !['.', '..'].includes(part.trim()))
const reference = r => local(r.file) && range(r.page,1,Number.MAX_SAFE_INTEGER)

export function validateBank(bank) {
  check(bank.schemaVersion === 1 && string(bank.bankVersion) && Array.isArray(bank.questions))
  const ids = new Set()
  function unique(id) {
    check(string(id) && !ids.has(id))
    ids.add(id)
  }
  for (const q of bank.questions) {
    unique(q.id)
    check(q.status === 'PUBLISHED' && string(q.concept) && range(q.difficulty,1,5))
    check(list(q.topics) && new Set(q.topics).size === q.topics.length && q.topics.every(t=>range(t,8,16)))
    if ('image' in q) {
      const i = q.image
      check(local(i.path) && /\.(png|jpe?g|webp|gif|avif)$/i.test(i.path) && string(i.alt) && reference(i.reference))
    }
    check(Array.isArray(q.statements) && q.statements.length === 4)
    for (const s of q.statements) {
      unique(s.id)
      check(string(s.text) && string(s.explanation) && typeof s.truth === 'boolean')
      check(string(s.technique) && /^G(0[1-9]|1[0-5])$/.test(s.technique))
      check(list(s.references) && s.references.every(reference) && list(s.knowledgeIds) && s.knowledgeIds.every(string))
    }
  }
  return bank
}

export function score({question, answers}) {
  let hits = 0, errors = 0
  question.statements.forEach((s,i) => {
    if (answers[i] === s.truth) hits++
    else if (answers[i] !== null) errors++
  })
  const penalty = Math.min(hits, Math.floor(errors/2))
  return {hits, errors, blanks:4-hits-errors, penalty, points:hits-penalty}
}

export function total(items) {
  check(items.length > 0)
  const sum = {hits:0, errors:0, blanks:0, penalty:0, points:0, seconds:0}
  for (const item of items) {
    const row = {...score(item),seconds:item.seconds}
    for (const key in sum) sum[key] += row[key]
  }
  return {...sum, grade:10*sum.points/(4*items.length)}
}

export function validateProgress(data) {
  check(data.schemaVersion === 1 && Array.isArray(data.sessions))
  const ids = new Set()
  for (const s of data.sessions) {
    check(string(s.sessionId) && !ids.has(s.sessionId) && modes.includes(s.mode) && list(s.items))
    ids.add(s.sessionId)
    check(range(s.timestamp,1,8640000000000000))
    for (const item of s.items) {
      validateBank({schemaVersion:1,bankVersion:s.bankVersion,questions:[item.question]})
      check(Array.isArray(item.answers) && item.answers.length === 4 && item.answers.every(a=>[null,true,false].includes(a)))
      check(Number.isFinite(item.seconds) && item.seconds >= 0)
      item.score = score(item)
    }
  }
  return data.sessions.sort((a,b)=>a.timestamp-b.timestamp)
}

export function analyze(sessions) {
  const mastery = new Map(), mistakes = new Map()
  for (const session of sessions) {
    for (const {question:q,answers} of session.items) {
      q.statements.forEach((s,i)=>{
        if (answers[i] === null) return
        const hit = answers[i] === s.truth
        const recent = mastery.get(q.concept) || []
        mastery.set(q.concept,[...recent,Number(hit)].slice(-20))
        if (hit) mistakes.delete(s.id)
        else mistakes.set(s.id,session.timestamp)
      })
    }
  }
  for (const [key,a] of mastery) mastery.set(key,100*a.reduce((x,y)=>x+y)/a.length)
  return {mastery,mistakes}
}

export function shuffle(input) {
  const a = [...input]
  for (let i=a.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]] = [a[j],a[i]]
  }
  return a
}

export function eligible(bank,mode,topics,levels,{mistakes}) {
  return bank.questions.filter(q=>q.topics.some(t=>topics.includes(t)) && levels.includes(q.difficulty)
    && (mode !== 'Visual' || q.image)
    && (mode !== 'Desafío avanzado' || q.difficulty >= 4)
    && (mode !== 'Repaso de errores' || q.statements.some(s=>mistakes.has(s.id))))
}

export function generate(pool,count,mode,{mastery,mistakes}) {
  check(pool.length && range(count,1,500))
  const items = []
  while (items.length < count) {
    let order = shuffle(pool)
    if (mode === 'Adaptativo') {
      const last = q=>Math.max(...q.statements.map(s=>mistakes.get(s.id)||0))
      const known = order.filter(q=>mastery.has(q.concept))
      known.sort((a,b)=>last(b)-last(a) || mastery.get(a.concept)-mastery.get(b.concept))
      const fresh = order.filter(q=>!mastery.has(q.concept))
      order = order.map((_,i)=>((i%4===3 || !known.length) && fresh.length ? fresh : known).shift())
    }
    for (const q of order) {
      items.push({question:{...q, statements:shuffle(q.statements)},answers:Array(4).fill(null),seconds:0})
      if (items.length === count) break
    }
  }
  return items
}
