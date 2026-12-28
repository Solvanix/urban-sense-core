import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const src=path.dirname(fileURLToPath(import.meta.url)),script=path.join(src,'package-preview.sh');
const pages=['experience-passport.html','field-guide.html','index.html'];
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'sense-package-')),out=path.join(temp,'preview');
test.after(()=>fs.rmSync(temp,{recursive:true,force:true}));
const build=()=>execFileSync('sh',[script,out],{encoding:'utf8',stdio:'pipe'});

test('package holds exactly the allowed files, unchanged from source',()=>{
 build();
 const files=fs.readdirSync(out,{recursive:true,withFileTypes:true}).filter(e=>!e.isDirectory()).map(e=>path.relative(out,path.join(e.parentPath??e.path,e.name))).sort();
 assert.deepEqual(files,['README.txt',...pages.map(p=>'tourism/'+p)]);
 for(const page of pages)assert.ok(fs.readFileSync(path.join(out,'tourism',page)).equals(fs.readFileSync(path.join(src,page))),page);
});
test('packaged pages load no image, font, media, stylesheet, frame or remote code',()=>{
 for(const page of pages){
  const html=fs.readFileSync(path.join(out,'tourism',page),'utf8'),none=pattern=>assert.equal(html.match(pattern)?.[0],undefined,page);
  none(/<(?:img|image|picture|source|video|audio|track|link|iframe|object|embed|base)\b/i);
  none(/\burl\(/);// CSS only: the pages also call new URL()
  none(/\bsrc(?:set)?\s*=|@import|@font-face|data:[a-z]+\/|media\/|\.(?:jpe?g|png|webp|gif|avif|svg|ico|woff2?|ttf|otf|mp[34])\b/i);
  none(/\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|\bimport\s*\(|serviceWorker/);
  for(const [,href] of html.matchAll(/href="\.\/([^"#?]+)/g))assert.ok(pages.includes(href),page+' links to '+href);
 }
});
test('package README explains opening, data and the missing migration in both languages',()=>{
 const readme=fs.readFileSync(path.join(out,'README.txt'),'utf8');
 for(const text of [/افتح tourism\/index\.html/,/Double-click tourism\/index\.html/,/لا تنقل إلى هذه النسخة/,/not migrated/,/عينة تحريرية/,/editorial sample/])assert.match(readme,text);
});
test('an existing folder is never overwritten',()=>assert.throws(build,/Already exists/));

test('Pages tourism deployment reuses the clean package and copies only visitor pages',()=>{
 const workflow=fs.readFileSync(path.join(src,'../.github/workflows/publish-index-pages.yml'),'utf8');
 assert.match(workflow,/sh tourism\/package-preview\.sh "\$RUNNER_TEMP\/sense-routes-pages"/);
 assert.match(workflow,/rm -rf _site\/tourism/);
 assert.match(workflow,/for page in index\.html field-guide\.html experience-passport\.html; do/);
 assert.match(workflow,/cp "\$RUNNER_TEMP\/sense-routes-pages\/tourism\/\$page" "_site\/tourism\/\$page"/);
 assert.doesNotMatch(workflow,/cp\s+-[^\n]*\s+tourism\/\.\s+_site\/tourism\//);
});
