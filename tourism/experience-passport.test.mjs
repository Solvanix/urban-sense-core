import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const html=fs.readFileSync(new URL('./experience-passport.html',import.meta.url),'utf8');
const extract=id=>html.match(new RegExp('<script[^>]*id="'+id+'"[^>]*>([\\s\\S]*?)</script>'))[1];
const data=JSON.parse(extract('passport-data')),model=vm.runInNewContext(extract('passport-model')+'\nPassport',{URL});
const canonical=JSON.parse(fs.readFileSync(new URL('./data/routes.json',import.meta.url),'utf8'));
const plain=x=>JSON.parse(JSON.stringify(x));const live=data.stops.filter(s=>s.status!=='paused'),paused=data.stops.find(s=>s.status==='paused');
test('canonical identities, route relationships, statuses and review date',()=>{assert.equal(data.reviewed,canonical.lastReviewed);assert.deepEqual(data.stops.map(({id,status,routeIds})=>({id,status,routeIds})),canonical.passportStops.map(({id,status,routeIds})=>({id,status,routeIds})))});
test('bilingual accessible cards and source references',()=>{for(const s of data.stops){for(const l of ['ar','en'])assert.ok(s.title[l]&&s.summary[l]);assert.ok(data.sources.some(x=>x.id===s.sourceId))}});
test('list and valid deep links',()=>{assert.equal(model.resolve('',data).kind,'list');for(const s of live)assert.equal(model.resolve('#stop='+s.id,data).stop.id,s.id)});
test('paused, unknown, malformed and hostile URI fragments are unavailable',()=>{for(const s of ['#stop='+paused.id,'#stop=UNKNOWN','#stop=%3Cscript%3E','#stop='+live[0].id+'&bad=1','#garbage'])assert.equal(model.resolve(s,data).kind,'unavailable')});
test('unsafe or damaged storage defaults safely',()=>{for(const x of ['bad','null','{}','false'])assert.deepEqual(plain(model.state(x,data)),{lang:'ar',saved:[]})});
test('only allowed saved IDs survive, duplicates pruned',()=>assert.deepEqual(plain(model.state(JSON.stringify({lang:'en',saved:[live[0].id,live[0].id,paused.id,'unknown']}),data)),{lang:'en',saved:[live[0].id]}));
test('save toggle is immutable, paused and unknown IDs denied',()=>{const ids=[live[0].id];assert.deepEqual(plain(model.toggle(ids,live[1].id,data)),[...ids,live[1].id]);assert.deepEqual(ids,[live[0].id]);assert.deepEqual(plain(model.toggle(ids,paused.id,data)),ids);assert.deepEqual(plain(model.toggle(ids,live[0].id,data)),[])});
test('public link includes only a stable nonpersonal identity and excludes query',()=>{assert.equal(model.link('https://example.org/tourism/experience-passport.html?secret=x#other',live[0].id,data),'https://example.org/tourism/experience-passport.html#stop='+live[0].id);for(const x of ['file:///tmp/a.html','http://example.org/a','https://user:pass@example.org/a','javascript:alert(1)'])assert.equal(model.link(x,live[0].id,data),null);assert.equal(model.link('https://example.org/a',paused.id,data),null)});
test('local only page: no remote dependencies, form, fetch, or innerHTML',()=>{assert.doesNotMatch(html,/<script[^>]*src=|<form\b|\bfetch\s*\(|\.innerHTML\s*=|<iframe\b/);assert.match(html,/aria-live="polite"/);assert.match(html,/window\.print\(\)/);assert.match(html,/textContent/)});

test('saved-card count reflects distinct eligible cards, not paused or invalid visits',()=>{
 const initial=model.selectionSummary([],data);
 assert.deepEqual(plain(initial),{count:0,total:live.length,segments:live.map(()=>false)});
 const selected=model.selectionSummary([live[1].id,live[1].id,paused.id,'unknown'],data);
 assert.deepEqual(plain(selected),{count:1,total:live.length,segments:live.map(s=>s.id===live[1].id)});
 assert.equal(model.selectionSummary(live.map(s=>s.id),data).count,live.length);
 assert.deepEqual(plain(model.selectionSummary(['unknown'],{stops:[]})),{count:0,total:0,segments:[]});
});
