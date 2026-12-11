import {test} from 'node:test'
import assert from 'node:assert/strict'
import {buildPlan,makeMeeting} from '../training.mjs'
test('light day caps proposed session at five minutes',()=>{const p=buildPlan({checkin:{sleep:5,energy:3,stress:2},budget:15});assert.equal(p.limit,5);assert.ok(p.minutes<=5);assert.equal(p.light,true)})
test('normal plan includes meeting, respects budget and skips completed tasks',()=>{const day='2026-12-11';for(const budget of [5,10,15]){const p=buildPlan({budget,day,attempts:[{day,kind:'memory',mode:'practice'}],dueCount:2});assert.ok(p.minutes<=budget);assert.ok(!p.items.includes('memory'));if(budget>=10)assert.ok(p.items.includes('meeting'))}})
test('cards are not scheduled when none are due',()=>{assert.ok(!buildPlan({budget:15,dueCount:0}).items.includes('cards'))})
test('four levels have unambiguous answer keys for all six scenario templates',()=>{for(let l=1;l<=4;l++)for(let i=0;i<6;i++){const m=makeMeeting(l,()=>i/6);assert.equal(m.questions.length,l+2);for(const q of m.questions){assert.ok(q.options.includes(q.a));assert.equal(new Set(q.options).size,q.options.length)}}})
