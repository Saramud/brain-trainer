import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validateTasks,makeScenario} from '../ai.mjs'
const raw='["Проверка формы входа","Обновление документации","Исправление фильтра"]'
test('valid material generates unambiguous answer keys',()=>{const tasks=validateTasks(raw,3);const people=['Анна','Олег','Ирина'];const rows=makeScenario(tasks,people);assert.equal(rows.length,3);rows.forEach((r,i)=>{assert.equal(r.a,people[i]);assert.ok(r.text.includes(tasks[i]));assert.ok(r.options.includes(r.a))})})
test('rejects bad lengths, duplicates and markup',()=>{for(const s of ['[]','[1,2,3]','["Проверка формы","Проверка формы","Исправление фильтра"]','["<script>bad</script>","Обновление документации","Исправление фильтра"]'])assert.throws(()=>validateTasks(s,3))})
test('rejects duplicate participants',()=>assert.throws(()=>makeScenario(['Проверка формы','Обновление документации'],['Анна','Анна'])))
