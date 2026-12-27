import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const html=fs.readFileSync(new URL('./field-guide.html',import.meta.url),'utf8');
const content=id=>html.match(new RegExp('<script id="'+id+'"[^>]*>([\\s\\S]*?)</script>'))[1];
const data=JSON.parse(content('guide-data'));
const model=vm.runInNewContext(content('guide-model')+'\nGuideModel');
const routes=data.routes;const ids=routes.map(r=>r.id);const checks=['host','route','ability','equipment','emergency','terms'];
const plain=x=>JSON.parse(JSON.stringify(x));
test('six real archived concept IDs, no duplicates',()=>{assert.equal(routes.length,6);assert.equal(new Set(ids).size,6);assert.ok(ids.every(id=>id.startsWith('EIZ-ROUTE-')))});
test('bilingual content and access label for every route',()=>{for(const r of routes)for(const lang of ['ar','en'])for(const v of ['title','description','status','activity','evidence','benefit','type','level'])assert.ok(r[v][lang]);});
test('none of the archived experience concepts is marked ready or operational',()=>{assert.equal(routes.filter(model.isReady).length,0);assert.ok(routes.every(r=>r.bookingStatus!=='operational'))});
test('readiness only when access reviewed and booking operational',()=>{assert.equal(model.isReady({accessStatus:'reviewed',bookingStatus:'operational'}),true);assert.equal(model.isReady({accessStatus:'reviewed',bookingStatus:'not-available'}),false)});
test('damaged, absent, or primitive storage falls back safely',()=>{for(const val of ['bad','null','false','4','{}'])assert.deepEqual(plain(model.parseState(val,ids,checks)),{lang:'ar',selected:[],checks:[]})});
test('invalid, duplicate and foreign state keys rejected',()=>{assert.deepEqual(plain(model.normaliseState({lang:'en',selected:[ids[0],ids[0],1,'invalid'],checks:['host','host','other']},ids,checks)),{lang:'en',selected:[ids[0]],checks:['host']})});
test('toggle add / remove immutable and disallows unknown ID',()=>{const arr=[ids[0]];assert.deepEqual(plain(model.toggle(arr,ids[1],ids)),[ids[0],ids[1]]);assert.deepEqual(arr,[ids[0]]);assert.deepEqual(plain(model.toggle(arr,ids[0],ids)),[]);assert.deepEqual(plain(model.toggle(arr,'foreign',ids)),arr)});
test('exact duration boundaries',()=>{assert.deepEqual(plain(model.filter(routes,'short','all').map(r=>r.minutes)),[45,50]);assert.deepEqual(plain(model.filter(routes,'medium','all').map(r=>r.minutes)),[90,60,120,75])});
test('category and duration combined, no invented match',()=>{assert.equal(model.filter(routes,'short','Walk').length,0);assert.equal(model.filter(routes,'medium','Walk')[0].id,ids[0]);assert.equal(model.filter(routes,'all','unknown').length,0)});
test('total unique selected minutes, invalid IDs ignored',()=>{assert.deepEqual(plain(model.totals(routes,[ids[0],ids[0],ids[1],'foreign'])),{stops:2,minutes:135})});
test('export follows itinerary order and preserves caveat',()=>{const w={notice:'draft only',stops:'stops',minutes:'min',evidence:'check',checkTitle:'prep',checkWarning:'not safe',privacy:'local'};const s=model.exportPlan(routes,[ids[2],ids[0]],'en',['host'],w);assert.ok(s.includes('draft only'));assert.ok(s.indexOf(routes[2].title.en)<s.indexOf(routes[0].title.en));assert.ok(s.includes('150'));assert.ok(s.includes('not safe'));assert.ok(s.includes('1/6'))});
test('source IDs refer to archived sources and review date',()=>{const sourceIds=data.sources.map(s=>s.id);assert.equal(data.reviewed,'2026-09-15');for(const r of routes)assert.ok(r.sourceIds.every(id=>sourceIds.includes(id)))});
test('guide uses local image and code; no scripts, style or API remote loads',()=>{assert.match(html,/src="media\/hero\.jpg"/);assert.doesNotMatch(html,/<script[^>]*src=|<link[^>]*rel="stylesheet"|\bfetch\s*\(/);assert.match(html,/beforeprint/);assert.match(html,/afterprint/)});

test('guide snapshot matches the canonical routes data on trust, identity and duration',()=>{
 const canonical=JSON.parse(fs.readFileSync(new URL('./data/routes.json',import.meta.url),'utf8'));
 assert.deepEqual(ids,canonical.routes.map(r=>r.id));
 assert.equal(data.reviewed,canonical.lastReviewed.slice(0,10));
 for(const r of routes){
  const source=canonical.routes.find(x=>x.id===r.id);
  assert.equal(r.title.ar,source.title);
  assert.equal(r.minutes,source.duration.value);
  assert.equal(r.accessStatus,source.access.status);
  assert.equal(r.bookingStatus,source.booking.status);
 }
});
test('visitor can discover field guide and return to Routes',()=>{
 const index=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
 assert.match(index,/href="\.\/field-guide\.html"/);
 assert.match(html,/href="\.\/index\.html" class="wordmark"/);
});
test('persistent fallback warning survives itinerary updates',()=>{
 assert.match(html,/id="storageNotice"[^>]*role="status"/);
 assert.match(html,/function save\(\)[\s\S]*?updateStorageNotice\(\)/);
 assert.match(html,/function render\(\)[^\n]*updateStorageNotice\(\)/);
});

test('visitor home keeps unconnected booking and operation navigation off the public surface',()=>{const home=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');assert.doesNotMatch(home,/booking-contact|booking-form|تابع البناء على GitHub|sense-navigation\.js|نسخة GitHub Pages/);assert.match(home,/href="\.\/field-guide\.html"/);});
