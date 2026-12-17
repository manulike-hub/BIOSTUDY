import {test,expect} from 'vitest'
import {score,total,validateBank,validateProgress,eligible,generate,analyze} from '../src/core.js'

function question(id='a',difficulty=3) {
  return {id,difficulty,concept:id,topics:[8,9],status:'PUBLISHED',
    statements:[true,false,true,false].map((truth,i)=>({
      id:id+i,text:'texto',truth,explanation:'explicación',technique:'G01',
      references:[{file:'test.pdf',page:1}],knowledgeIds:['k']
    }))}
}
const bank={schemaVersion:1,bankVersion:'test',questions:[question(),question('b',5)]}
const item={question:question(),answers:[true,false,true,true],seconds:10}
const session={mode:'Estudio',sessionId:'1',timestamp:100,bankVersion:'test',items:[item]}

test('81 secuencias y 15 combinaciones',()=>{
  const points=[[0,0,0,0,0],[1,1,0,0],[2,2,1],[3,3],[4]]
  const seen=new Set()
  for(let n=0;n<81;n++) {
    const sequence=n.toString(3).padStart(4,'0').split('')
    const answers=sequence.map((v,i)=>{
      const key=item.question.statements[i].truth
      return [key,!key,null][v]
    })
    const hits=sequence.filter(x=>x==='0').length
    const errors=sequence.filter(x=>x==='1').length
    const p=points[hits][errors]
    seen.add([hits,errors].join())
    expect(score({...item,answers})).toEqual({hits,errors,blanks:4-hits-errors,points:p,penalty:hits-p})
  }
  expect(seen.size).toBe(15)
})
test('sin arrastre ni redondeo',()=>{
  expect(total(Array(4).fill(item))).toMatchObject({points:12,grade:7.5,penalty:0})
  expect(total([item,item,{...item,answers:Array(4).fill(null)}]).grade).toBe(5)
  expect(()=>total([])).toThrow()
})
test('importación íntegra y publicada',()=>{
  expect(validateBank(bank)).toBe(bank)
  for(const change of [
    b=>b.schemaVersion=2,b=>b.questions[1].id='a',b=>b.questions[1].status='APPROVED',
    b=>b.questions[0].topics=[8,8],b=>b.questions[0].statements.pop(),
    b=>b.questions[1].statements[0].id='a0',b=>b.questions[0].statements[0].references[0].page=0,
    b=>b.questions[0].statements[0].truth='true',b=>b.questions[0].statements[0].technique='G16',
    ...['../a.png','https://a.com/b.png','//a.png','%2e%2e/a.png'].map(path=>b=>b.questions[0].image={path,alt:'x',reference:{file:'a',page:1}})
  ]) {
    const copy=structuredClone(bank)
    change(copy)
    expect(()=>validateBank(copy)).toThrow()
  }
})
test('progreso reproducible y rechazo de respuestas inválidas',()=>{
  const data=structuredClone({schemaVersion:1,sessions:[session]})
  expect(validateProgress(data)[0].items[0].score.points).toBe(3)
  data.sessions[0].items[0].answers[0]='false'
  expect(()=>validateProgress(data)).toThrow()
})
test('filtros, repaso, blancos, dominio móvil y adaptación',()=>{
  const a=analyze([session])
  expect(a.mastery.get('a')).toBe(75)
  expect(eligible(bank,'Repaso de errores',[9],[3,5],a)).toEqual([bank.questions[0]])
  expect(eligible(bank,'Desafío avanzado',[8],[3,5],a)).toEqual([bank.questions[1]])
  expect(eligible(bank,'Visual',[8],[3],a)).toEqual([])
  expect(eligible(bank,'Estudio',[10],[3],a)).toEqual([])
  const items=generate(bank.questions,3,'Adaptativo',a)
  expect(items.map(i=>i.question.id)).toEqual(['a','b','a'])
  expect(items[0].question.statements.map(s=>s.id).sort()).toEqual(['a0','a1','a2','a3'])
  const blank={...item,answers:Array(4).fill(null)}
  expect(analyze([session,{items:[blank]}]).mistakes.size).toBe(1)
  const perfect={...item,answers:[true,false,true,false]}
  const final=analyze([session,{items:Array(5).fill(perfect)}])
  expect(final.mastery.get('a')).toBe(100)
  expect(final.mistakes.size).toBe(0)
})
