import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const read=name=>fs.readFileSync(new URL(name,import.meta.url),'utf8');
const home=read('./index.html'),guide=read('./field-guide.html');
const inline=id=>guide.match(new RegExp('<script id="'+id+'"[^>]*>([\\s\\S]*?)</script>'))[1];
const {routes}=JSON.parse(inline('guide-data')),model=vm.runInNewContext(inline('guide-model')+'\nGuideModel');
const en=vm.runInNewContext('('+home.match(/const en=(\{[\s\S]*?\n\});/)[1]+')');
const ar=Object.fromEntries([...home.matchAll(/data-t="(\w+)">([^<]+)</g)].map(m=>[m[1],m[2]]));

test('every entry text exists in Arabic and English',()=>{
 assert.deepEqual(Object.keys(en).sort(),Object.keys(ar).sort());
 for(const key of Object.keys(ar)){assert.match(ar[key],/[\u0600-\u06ff]/);assert.doesNotMatch(en[key],/[\u0600-\u06ff]/);assert.ok(en[key].trim())}
});
test('concept names, types and stages match the guide exactly',()=>{
 const stages=home.split('data-stage="').slice(1).map(s=>[s.slice(0,s.indexOf('"')),[...s.matchAll(/data-concept="([^"]+)"><b data-t="(\w+)">[^<]+<\/b><span data-t="(\w+)">/g)]]);
 assert.deepEqual(stages.map(s=>s[0]),[...model.stages]);
 assert.deepEqual(stages.flatMap(s=>s[1].map(m=>m[1])).sort(),routes.map(r=>r.id).sort());
 for(const [stage,items] of stages)for(const [,id,title,type] of items){
  const r=routes.find(x=>x.id===id);
  assert.equal(model.stageOf(r),stage);
  assert.deepEqual([ar[title],en[title],ar[type],en[type]],[r.title.ar,r.title.en,r.type.ar,r.type.en]);
 }
});
test('entry page needs no other file and keeps no visitor data',()=>{
 assert.doesNotMatch(home,/<img|<link|\bsrc=|url\(|https?:|fetch\(|localStorage|sessionStorage|cookie|<form|<input/);
});
test('entry page states its limits and offers no price or booking',()=>{
 assert.match(ar.sample,/دليل للاكتشاف والتخطيط.*ليس خدمة حجز.*لم تُؤكّد إمكانية الوصول/);assert.match(en.sample,/discovery and planning guide, not a booking service.*have not been confirmed/);
 assert.doesNotMatch(JSON.stringify([ar,en]),/₪|\$|شيكل|السعر|شريك|\bprice|partner|book now|available now/i);
});

test('finder offers exactly the categories in the guide and supported time filters',()=>{
 const optionValues=id=>[...home.match(new RegExp('<select id="'+id+'">([\\s\\S]*?)</select>'))[1].matchAll(/value="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(optionValues('findCategory'),['all',...new Set(routes.map(r=>r.type.en))]);
 assert.deepEqual(optionValues('findDuration'),['all','short','medium']);
 assert.match(home,/new URLSearchParams\(\{lang,category:category.value,duration:duration.value\}\)/);
});
