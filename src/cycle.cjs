const path=require('path'),fs=require('fs'),assert=require('assert/strict');
require('./browser.cjs')(async({p,go,out,urls,errors})=>{
 await go('../固原二中-V3.4.html');await p.waitForFunction(()=>window.campus34);
 await p.selectOption('#place34','9');
 await p.locator('#autoTime34').click();await p.locator('#autoSeason34').click();
 const data=await p.evaluate(async()=>{
  const read=(n)=>{let state=campus34.state();return [n,state.season,state.time,...state.details.sun,review.counts().renderFrames]};
  let start=performance.now(),list=[read(0)];
  while(performance.now()-start<82100){
    await new Promise(resolve=>setTimeout(resolve,236));let v=read(Math.round(performance.now()-start));
    if(list.at(-1)[1]!==v[1]||list.at(-1)[2]!==v[2])list.push(v)
  }
  return list
 });
 for(let v of data)console.log(v.slice(0,3).join(' '));
 await p.locator('[data-option=autumn]').click();await p.locator('[data-option=dusk]').click();
 const last=await p.evaluate(()=>campus34.state());
 fs.writeFileSync(path.join(out,'实测/自动轮换.json'),JSON.stringify({timers:'real elapsed time, no simulated clocks',fields:['ms','season','time','sun.x','sun.y','sun.z','totalFull'],data,last,errors,urls},null,1));
 for(let k of [1,2])assert.equal(new Set(data.map(v=>v[k])).size,4);
 assert.ok(data.length>=10&&!last.autoTime&&!last.autoSeason&&!errors.length&&!urls.length);
 console.log('cycles OK')
},'look')
