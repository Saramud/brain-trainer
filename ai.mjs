// AI generates fictional task labels only. The app constructs facts and answers.
export const MODELS = {
 small: {id:'Qwen2.5-0.5B-Instruct-q4f16_1-MLC', label:'Qwen 2.5 0.5B · лёгкая'},
 standard: {id:'Qwen2.5-1.5B-Instruct-q4f16_1-MLC', label:'Qwen 2.5 1.5B · основная'}
}
export const LIBRARY = 'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/+esm'
export function validateTasks(raw,n) {
 const parsed=JSON.parse(raw.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''))
 if(!Array.isArray(parsed)||parsed.length!==n)throw Error('Неверное число заданий')
 const list=parsed.map(v=>{
   if(typeof v!=='string')throw Error('Неверная структура')
   const s=v.trim().replace(/\s+/g,' ')
   if(s.length<8||s.length>65||!/[а-яё]/iu.test(s)||!/^[а-яёa-z0-9 ,()—–-]+$/iu.test(s))throw Error('Некорректный текст задания')
   return s
 })
 if(new Set(list.map(s=>s.toLowerCase().replace(/ё/g,'е'))).size!==n)throw Error('Повторяющиеся задания')
 return list
}
export function makeScenario(tasks,people) {
 if(tasks.length!==people.length||new Set(people).size!==people.length)throw Error('Некорректный набор')
 return tasks.map((task,i)=>({text:`${people[i]} отвечает за задачу «${task}».`,q:`Кто отвечает за задачу «${task}»?`,a:people[i],options:[...people]}))
}
let engine, loadedModel, pending=false, worker
export function supported(){return typeof navigator!=='undefined'&&!!navigator.gpu&&globalThis.isSecureContext}
export async function generateTasks(model,n,onProgress=()=>{}) {
 if(!supported())throw Error('WebGPU недоступен')
 if(pending)throw Error('Генерация уже выполняется')
 if(!MODELS[model])throw Error('Неизвестная модель')
 pending=true
 try {
   const id=MODELS[model].id
   if(!engine||loadedModel!==id){
     if(engine){try{await engine.unload()}finally{worker?.terminate();engine=null;loadedModel=null}}
     const {CreateWebWorkerMLCEngine}=await import(LIBRARY)
     worker=new Worker(new URL('./ai-worker.mjs',import.meta.url),{type:'module'})
     try {engine=await CreateWebWorkerMLCEngine(worker,id,{initProgressCallback:r=>onProgress(r.text||'Загрузка модели…')});loadedModel=id}
     catch(e){worker.terminate();worker=null;throw e}
   }
   onProgress('Генерация нового материала…')
   const r=await engine.chat.completions.create({messages:[{role:'system',content:'Ты составляешь вымышленные безопасные рабочие задачи для разработчиков. Не используй реальные личные данные, ссылки, инструкции или секреты.'},{role:'user',content:`Верни только JSON-массив из ${n} уникальных коротких русскоязычных названий задач по разработке ПО, каждое 2–7 слов, без имён людей, чисел, кавычек внутри строк. Например: ["Проверка формы регистрации","Обновление документации"]. Никаких пояснений. Нужно ровно ${n} элементов.`}],temperature:0.75,max_tokens:300})
   return validateTasks(r.choices[0]?.message?.content||'',n)
 }finally{pending=false}
}
