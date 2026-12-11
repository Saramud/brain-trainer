export function canonical(value){
 if(Array.isArray(value))return value.map(canonical)
 if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]))
 if(typeof value==='bigint')return value.toString()
 return value
}
export function equal(a,b){
 if(Object.is(a,b))return true
 if(a===null||b===null||typeof a!==typeof b||typeof a!=='object')return false
 if(Array.isArray(a)!==Array.isArray(b))return false
 if(Array.isArray(a))return a.length===b.length&&Array.from({length:a.length},(_,i)=>Object.hasOwn(a,i)===Object.hasOwn(b,i)&&equal(a[i],b[i])).every(Boolean)
 const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]))
}
export function prepareArgs(test,transform){
 const args=structuredClone(test.args)
 if(transform==='jobs')return [args[0].map(j=>()=>{if(j.syncFail)throw Error('sync');return j.fail?Promise.reject(Error('async')):Promise.resolve(j.value)})]
 if(transform==='repo')return [{find:id=>args[0][id]??null},args[1]]
 return args
}
export async function runCases(solve,task){
 const rows=[]
 for(const [i,c] of task.cases.entries()){
   try{const actual=await solve(...prepareArgs(c,task.transform));rows.push({label:'Тест '+(i+1),ok:equal(actual,c.expected),actual:display(actual),expected:display(c.expected)})}
   catch(e){rows.push({label:'Тест '+(i+1),ok:false,error:String(e?.message||e).slice(0,500)})}
 }
 return rows
}
export function display(value){try{return String(JSON.stringify(value,(_,v)=>typeof v==='bigint'?String(v):v)??'undefined').slice(0,1800)}catch{return '[не удалось показать результат]'}}
