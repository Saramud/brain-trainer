// Personal planning heuristics, not clinical recommendations.
export function buildPlan({checkin=null, attempts=[], dueCount=0, budget=10, day=""}={}){
 const allowed=[5,10,15]; const requested=allowed.includes(Number(budget))?Number(budget):10;
 const light=!!checkin&&(checkin.sleep<6||checkin.energy<=2||checkin.stress>=4);
 const limit=light?5:requested;
 const cost={memory:2,speech:3,meeting:4,speed:2,cards:3};
 const completed=new Set(attempts.filter(a=>a.day===day&&a.mode==="practice").map(a=>a.kind));
 const quality=k=>{
   const rows=attempts.filter(a=>a.kind===k&&a.mode==="practice"&&a.source!=="ai"&&a.channel!=="text"&&Number.isFinite(a.correct)&&a.total>0).slice(-5);
   return rows.length>=3?rows.reduce((s,a)=>s+a.correct/a.total,0)/rows.length:null;
 };
 // Scores only break ties among options; they are not comparable cognitive measures.
 const meetingScore=quality("meeting"), speechScore=quality("speech");
 const verbal=meetingScore!==null&&speechScore!==null&&speechScore+0.15<meetingScore?["speech","meeting"]:["meeting","speech"];
 const candidates=limit===5?["speech","memory"]: [verbal[0],"memory",...(dueCount>0?["cards"]:[]),verbal[1],"speed"];
 const items=[];let minutes=0;
 for(const kind of candidates){if(completed.has(kind)||minutes+cost[kind]>limit)continue;items.push(kind);minutes+=cost[kind]}
 return {items,minutes,limit,requested,light,reason:light?"Сегодня короткий вариант: мало сна, низкая бодрость или высокий стресс.":"Приоритет — понимание устной информации и память. Уже выполненные задания не повторяются."};
}

// Fictional, structured scenarios; answer keys are deterministic.
export function makeMeeting(level=1,rng=Math.random){
 const topics=[
 ["авторизации","проверить срок действия токена","попробовать обновить токен","отправить пользователя на страницу входа","открыть личный кабинет"],
 ["выгрузки отчёта","проверить наличие строк","сформировать файл","показать сообщение об отсутствии данных","предложить скачать файл"],
 ["поиска","проверить длину запроса","отправить запрос на сервер","показать подсказку о длине запроса","отобразить найденные записи"],
 ["загрузки документа","проверить размер файла","запустить загрузку","показать сообщение о превышении размера","показать статус загрузки"],
 ["отправки формы","проверить обязательные поля","отправить форму","выделить незаполненные поля","показать подтверждение"],
 ["уведомлений","проверить настройки подписки","отправить уведомление","оставить уведомление неотправленным","записать факт отправки"]
 ];
 const people=["Анна","Олег","Ирина","Павел","Мария","Денис"];
 const slots=["10:00","11:30","14:00","15:30"];
 const pick=a=>a[Math.floor(rng()*a.length)];
 const [topic,first,second,failure,success]=pick(topics);
 const owner=pick(people), other=pick(people.filter(p=>p!==owner)), deadline=pick(slots);
 const l=Math.min(4,Math.max(1,Number(level)||1));
 const instruction=[`Нужно доработать сценарий ${topic}.`,`${owner} должен сначала ${first}.`,`Затем, если проверка прошла, нужно ${second}.`,`Если проверка не прошла, нужно ${failure}.`];
 const q=[{q:"С чего нужно начать?",a:first,options:[first,second,failure,success]},{q:"Что делать после успешной проверки?",a:second,options:[first,second,failure,success]},{q:"Что делать, если проверка не прошла?",a:failure,options:[first,second,failure,success]}];
 if(l>=2){instruction.push(`После успешного завершения необходимо ${success}.`);q.push({q:"Какое действие выполняется после успешного завершения?",a:success,options:[first,second,failure,success]});}
 if(l>=3){instruction.push(`${other} проверит результат в тестовой среде.`);q.push({q:"Кто проверит результат в тестовой среде?",a:other,options:people});}
 if(l>=4){instruction.push(`Обсуждение результата запланировано на ${deadline.replace(":00"," часов").replace(":30"," часов 30 минут")}.`);q.push({q:"На какое время запланировано обсуждение?",a:deadline,options:slots});}
 return {level:l,text:instruction.join(" "),questions:q,topic};
}
