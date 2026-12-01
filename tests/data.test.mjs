import test from 'node:test';
import assert from 'node:assert/strict';
import {sources,modes,stats,guides,abcde,questions,help,faq,materials,quickCare} from '../src/data/campaignData.js';
test('três temas e indicadores referenciados',()=>{assert.deepEqual(Object.keys(modes),['both','red','orange']);for(const m of Object.values(modes))for(const id of m.stats)assert.ok(stats.some(s=>s.id===id));});
test('fontes válidas e perguntas únicas',()=>{for(const s of Object.values(sources))assert.equal(new URL(s.url).protocol,'https:');for(const x of [...stats,...questions,...faq,...Object.values(guides).flatMap(g=>g.items)])assert.ok(sources[x.source],x.source);assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);assert.equal(questions.length,8);assert.equal(abcde.map(a=>a.letter).join(''),'ABCDE');});
test('links HTTPS e PEP presente',()=>{for(const x of [...help,...materials,...quickCare])assert.equal(new URL(x.url).protocol,'https:');assert.ok(quickCare.some(x=>x.title==='Preciso de PEP'));});
