import {test} from 'node:test'
import assert from 'node:assert/strict'
import {ROADMAP,TOPICS,gradeTopic} from '../roadmap.mjs'
test('roadmap keeps stable unique ids and original 34 topics',()=>{assert.equal(TOPICS.length,54);assert.equal(new Set(TOPICS.map(t=>t.id)).size,54);assert.equal(ROADMAP.slice(2,8).reduce((n,g)=>n+g[2].length,0),34);assert.ok(TOPICS.every(t=>t.question))})
test('successful recall advances schedule; unsuccessful recall resets',()=>{const day=86400000;let p=gradeTopic({},true,0);assert.equal(p.due,day);p=gradeTopic(p,true,day);assert.equal(p.due,4*day);p=gradeTopic(p,false,day);assert.equal(p.stage,0);assert.equal(p.due,2*day);assert.equal(p.status,'learning')})
