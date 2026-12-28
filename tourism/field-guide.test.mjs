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
test('guide uses original inline art and local code; no scripts, style or API remote loads',()=>{assert.match(html,/<svg class="hero-image"/);assert.doesNotMatch(html,/<img|media\//);assert.doesNotMatch(html,/<script[^>]*src=|<link[^>]*rel="stylesheet"|\bfetch\s*\(/);assert.match(html,/beforeprint/);assert.match(html,/afterprint/)});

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

test('journey value analysis uses only selected canonical IDs, no duplicates',()=>{
 const a=model.journeyAnalysis(routes,[ids[1],ids[1],ids[2],'invalid'],'learning',180);
 assert.deepEqual(plain(a.counts),{Discover:1,Explore:0,Experience:1});
 assert.equal(a.used,105);assert.equal(a.remaining,75);assert.equal(a.unverified,2);
 assert.deepEqual(plain(a.values),['heritage','learning','local']);
 assert.ok(a.items.every(x=>!x.ready));
});
test('journey suggestion respects remaining activity time and interest',()=>{
 const a=model.journeyAnalysis(routes,[ids[1]],'learning',120);
 assert.equal(a.suggestion.id,ids[2]);assert.equal(a.suggestion.minutes,60);
 assert.ok(a.suggestion.values.includes('learning'));assert.ok(a.suggestion.newStage);
 assert.equal(a.used,45);assert.equal(a.remaining,75);
});
test('journey reports overrun and does not propose unavailable time',()=>{
 const a=model.journeyAnalysis(routes,[ids[0],ids[3]],'balanced',120);
 assert.equal(a.over,true);assert.equal(a.remaining,-90);assert.equal(a.suggestion,null);
});
test('journey avoids unknown and paused concepts and handles invalid settings',()=>{
 const fake={id:'PAUSED',type:{en:'Story'},minutes:10,status:'paused'};
 const a=model.journeyAnalysis([...routes,fake],['PAUSED','unknown'],'invalid',-1);
 assert.equal(a.limit,240);assert.equal(a.goal,'balanced');assert.equal(a.items.length,0);
 assert.notEqual(a.suggestion?.id,'PAUSED');
});
test('journey adds a missing stage for the varied goal, without replacing selected experience',()=>{
 const selected=[ids[1]];
 const a=model.journeyAnalysis(routes,selected,'balanced',240);
 assert.notEqual(a.suggestion.stage,'Discover');
 assert.deepEqual(selected,[ids[1]]);
 assert.ok(!selected.includes(a.suggestion.id));
});
test('journey assessment and export do not imply field readiness, travel time or price',()=>{
 const a=model.journeyAnalysis(routes,[ids[1]],'learning',120);
 const w={title:'Journey value',goal:'Interest',time:'Activity time',learning:'Learning',heritage:'Heritage',mins:'min',left:'Remaining',over:'Over',value:'Intended value',editorial:'Not measured',limits:'No transfer time, cost or confirmed access'};
 const output=model.exportPlan(routes,[ids[1]],'en',[],{notice:'draft only',stops:'stops',minutes:'minutes',evidence:'evidence',checkTitle:'prep',checkWarning:'not safe',privacy:'local'},{analysis:a,words:w});
 assert.match(output,/Intended value: Heritage · Learning/);
 assert.match(output,/No transfer time, cost or confirmed access/);
 assert.match(output,/Remaining: 75 min/);
 assert.equal(a.unverified,1);
});
test('accessible journey controls and explanation are part of the same guide',()=>{
 assert.match(html,/id="journeyGoal"/);assert.match(html,/id="journeyTime"/);assert.match(html,/id="journeySummary"[^>]*aria-live="polite"/);
 assert.match(html,/renderJourney\(\);\s*}\s*function renderChecks/);
 assert.match(html,/Transfer times, cost, host availability and access suitability are not included/);
});

test('family-specific concept is not suggested automatically for an unspecified audience',()=>{
 const a=model.journeyAnalysis(routes,[ids[1]],'learning',120);
 assert.notEqual(a.suggestion.id,ids[5]);
 const family=model.journeyAnalysis(routes,[],'family',120);
 assert.equal(family.suggestion.id,ids[5]);
});

test('editorial review note never implies current access, in Arabic and English',()=>{
 assert.equal(model.reviewNote(data.reviewed,'en'),'Editorial content review: 2026-09-15. This does not confirm current field access.');
 assert.match(model.reviewNote(data.reviewed,'ar'),/2026-09-15.*ليس تحققًا ميدانيًا/);
 for(const date of [undefined,null,'2026-02-30','2026-13-01','today','<img>'])assert.match(model.reviewNote(date,'en'),/date not recorded.*does not confirm current field access/);
 assert.match(html,/id="reviewDate"/);
});
test('itinerary export retains editorial date and no current access claim',()=>{
 const w={notice:'draft only',stops:'stops',minutes:'min',evidence:'check',checkTitle:'prep',checkWarning:'not safe',privacy:'local'};
 const output=model.exportPlan(routes,[ids[0]],'en',[],w,undefined,data.reviewed);
 assert.match(output,/Editorial content review: 2026-09-15\. This does not confirm current field access\./);
});

test('access questions have stable provider IDs, fail closed, deduplicate and never infer suitability',()=>{
 assert.deepEqual(plain(model.accessQuestions.map(q=>q.id)),['step-free','distance-info','rest-seating','accessible-toilet','low-noise','accessible-transport','communication']);
 const list=plain(model.accessQuestionList(['rest-seating','rest-seating','unknown','step-free']));
 assert.deepEqual(list.map(q=>q.id),['step-free','rest-seating']);
 assert.ok(list.every(q=>q.status==='unknown'&&q.ar&&q.en));
 assert.deepEqual(plain(model.accessQuestionList({diagnosis:'private-fixture'})),[]);
 assert.doesNotMatch(JSON.stringify(model.normaliseState({accessSelected:['step-free']},ids,checks)),/step-free|accessSelected/);
});


const story=id=>id+':story',activity=id=>id+':activity';
const planWords={notice:'draft only',stops:'items',minutes:'min',evidence:'check',checkTitle:'prep',checkWarning:'not safe',privacy:'local',storyPart:'Story',activityPart:'Activity',unknownTime:'no recorded duration',sharedTime:'counted once',unknownParts:'untimed parts',unknownTotal:'Unknown'};
test('every part comes from existing bilingual editorial text and has a stage',()=>{
 assert.equal(model.planKeys(routes).length,18);
 for(const r of routes){assert.ok(model.stages.includes(model.stageOf(r)));for(const kind of model.partKinds)for(const lang of ['ar','en'])assert.ok(r[model.partField[kind]][lang]);}
});
test('plan combines parts of different experiences and rejects duplicates, unknown and paused entries',()=>{
 let plan=[];for(const key of [story(ids[1]),activity(ids[0]),story(ids[1]),'foreign',ids[0]+':price',ids[0]+':story:x'])plan=model.planAdd(routes,plan,key);
 assert.deepEqual(plain(plan),[story(ids[1]),activity(ids[0])]);
 const paused=[{...routes[0],accessStatus:'paused'}];
 assert.deepEqual(plain(model.planAdd(paused,[],story(ids[0]))),[]);
 assert.deepEqual(plain(model.planItems(paused,[ids[0]])),[]);
});
test('a full experience and its own parts are never planned together',()=>{
 const plan=[story(ids[0]),story(ids[1]),activity(ids[0])];
 assert.deepEqual(plain(model.planAdd(routes,plan,ids[0])),[ids[0],story(ids[1])]);
 assert.deepEqual(plain(model.planAdd(routes,[ids[0]],story(ids[0]))),[ids[0]]);
 assert.deepEqual(plain(model.normaliseState({selected:[story(ids[0]),ids[0],story(ids[1]),story(ids[1])]},model.planKeys(routes),checks).selected),[ids[0],story(ids[1])]);
 assert.equal(plan.length,3);
});
test('reordering moves one entry, respects the edges and does not mutate the plan',()=>{
 const plan=[ids[0],story(ids[1]),ids[2]];
 assert.deepEqual(plain(model.planMove(plan,ids[2],-1)),[ids[0],ids[2],story(ids[1])]);
 assert.deepEqual(plain(model.planMove(plan,ids[0],1)),[story(ids[1]),ids[0],ids[2]]);
 for(const [key,step] of [[ids[0],-1],[ids[2],1],['foreign',1],[ids[0],NaN]])assert.deepEqual(plain(model.planMove(plan,key,step)),plan);
 assert.deepEqual(plan,[ids[0],story(ids[1]),ids[2]]);
});
test('duration total uses recorded whole-experience minutes only, once, and never splits them',()=>{
 assert.deepEqual(plain(model.planTotals(routes,[])),{entries:0,minutes:0,unknown:0});
 assert.deepEqual(plain(model.planTotals(routes,[story(ids[0])])),{entries:1,minutes:0,unknown:1});
 assert.deepEqual(plain(model.planTotals(routes,[ids[1],story(ids[0])])),{entries:2,minutes:45,unknown:1});
 assert.deepEqual(plain(model.planTotals(routes,[story(ids[0]),ids[1],activity(ids[0])])),{entries:3,minutes:135,unknown:0});
 const untimed=routes.map(r=>r.id===ids[0]?{...r,minutes:undefined}:r);
 assert.deepEqual(plain(model.planTotals(untimed,[ids[0],ids[1]])),{entries:2,minutes:45,unknown:1});
});
test('journey value counts an experience once and declares parts without a duration',()=>{
 const a=model.journeyAnalysis(routes,[story(ids[1]),ids[2]],'balanced',120);
 assert.deepEqual(plain(a.counts),{Discover:1,Explore:0,Experience:1});
 assert.equal(a.used,60);assert.equal(a.unknown,1);assert.notEqual(a.suggestion?.id,ids[1]);
 const pair=model.journeyAnalysis(routes,[story(ids[1]),activity(ids[1])],'balanced',120);
 assert.equal(pair.counts.Discover,1);assert.equal(pair.used,45);assert.equal(pair.unknown,0);
});
test('export keeps part order, status and unknown duration, and contains only the chosen part',()=>{
 const out=model.exportPlan(routes,[activity(ids[2]),story(ids[0])],'en',[],planWords);
 assert.ok(out.indexOf(routes[2].title.en+' — Activity — no recorded duration')<out.indexOf(routes[0].title.en+' — Story — no recorded duration'));
 assert.match(out,/items: 2\nmin: Unknown\nuntimed parts: 2/);
 assert.ok(out.includes(routes[0].status.en)&&out.includes(routes[0].evidence.en)&&out.includes(routes[0].description.en));
 assert.ok(!out.includes(routes[0].activity.en));assert.doesNotMatch(out,/\b(60|90) min/);
 const pair=model.exportPlan(routes,[story(ids[0]),activity(ids[0])],'en',[],planWords);
 assert.match(pair,/min: 90\n/);assert.match(pair,/90 min — counted once/);
});

test('catalogue deep-link filters are allowlisted and do not accept arbitrary text',()=>{assert.deepEqual(plain(model.normaliseFilters(routes,'short','Story')),{duration:'short',category:'Story'});assert.deepEqual(plain(model.normaliseFilters(routes,'wrong','EIZ-ROUTE-001')),{duration:'all',category:'all'});assert.deepEqual(plain(model.normaliseFilters(routes,null,null)),{duration:'all',category:'all'});});
