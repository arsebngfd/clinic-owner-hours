'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const src=html.slice(html.indexOf('function calculate('),html.indexOf('const box=document.'));
const calc=vm.runInNewContext(src+';calculate',Object.create(null),{timeout:1000});
const defaults=[140000, 1000, 18, 4, 80000];
const cases=[[[], 2, 62000], [[], 3, 42666.66667], [[50000, 500, 18, 18, 30000], 5, "Без экономии времени"], [[0, 5, 2, 4, 0], -1, "После найма"], [[-1000, 0, 0, 0, 0], 2, -1000]];
for (const [v,index,expected] of cases){
 const result=calc(v.length?v:defaults);
 if(index<0){assert.equal(typeof result,'string');assert.ok(result.startsWith(expected));continue}
 const actual=result[index][1];
 if(typeof expected==='number')assert.ok(Math.abs(actual-expected)<0.0001,actual+' vs '+expected);
 else assert.equal(actual,expected);
}
assert.equal(typeof calc([]),'string');
assert.equal(typeof calc(defaults.map(()=>NaN)),'string');
console.log(cases.length+2,'OK');
