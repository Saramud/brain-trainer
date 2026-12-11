// Only execute your own learning snippets. A Worker is a timeout mechanism, not a security sandbox.
let running=false;
self.onmessage=async e=>{
 if(running)return;running=true;
 const send=self.postMessage.bind(self);
 try{
  const {taskId,code,language}=e.data;
  const {TASKS,SCHEMAS}=await import('./coding.mjs');
  const {equal,runCases,display}=await import('./coding-core.mjs');
  const task=TASKS.find(t=>t.id===taskId);
  if(!task||typeof code!=='string'||code.length>20000)throw Error('Некорректное задание или слишком длинный код');
  let rows;
  if(task.lang==='sql'){
   send({status:'progress',message:'Загружаю учебный PostgreSQL…'});
   const {PGlite}=await import('https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.3.14/dist/index.js');
   rows=[];
   for(const [i,schema] of SCHEMAS.entries()){
    const db=new PGlite();
    try{
     await db.exec(schema);
     const expected=(await db.query(task.query)).rows;
     const actual=(await db.query(code)).rows;
     rows.push({label:'Набор данных '+(i+1),ok:equal(actual,expected),actual:display(actual),expected:display(expected)});
    }catch(err){rows.push({label:'Набор данных '+(i+1),ok:false,error:String(err?.message||err).slice(0,500)})}
    finally{await db.close()}
   }
  }else{
   let js=code;
   if(language==='ts'){
    send({status:'progress',message:'Загружаю компилятор TypeScript…'});
    importScripts('https://cdn.jsdelivr.net/npm/typescript@5.9.3/lib/typescript.js');
    const result=ts.transpileModule(code,{fileName:'solution.ts',compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.None},reportDiagnostics:true});
    const errors=(result.diagnostics||[]).filter(d=>d.category===ts.DiagnosticCategory.Error);
    if(errors.length)throw Error(errors.map(d=>ts.flattenDiagnosticMessageText(d.messageText,'\n')).join('\n'));
    js=result.outputText;
   }
   send({status:'executing'});
   const factory=new Function('"use strict";\n'+js+'\nif(typeof solve!=="function")throw Error("Нужна функция solve");return solve;');
   rows=await runCases(factory(),task);
  }
  send({status:'done',rows});
 }catch(err){send({status:'error',message:String(err?.message||err).slice(0,1000)})}
};
