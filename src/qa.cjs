'use strict';
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),crypto=require('crypto');
const hash=d=>crypto.createHash('sha256').update(d).digest('hex');
require('./browser.cjs')(async({p,out,go,urls,errors})=>{
 const target=path.join(out,'固原二中-V3.4.html'),dir=path.join(out,'实测');
 const audit={sha256:hash(fs.readFileSync(target)),errors,urls,keys:{},gallery:{},particles:[],poses:[]};
 const record=()=>fs.writeFileSync(path.join(dir,'电脑与天气测试.json'),JSON.stringify(audit,null,1));
 const click=sel=>p.locator(sel).click(),env=s=>click('[data-option="'+s+'"]'),place=async i=>{await p.selectOption('#place34',String(i));await p.waitForTimeout(183)};
 const key=k=>p.keyboard.press(k),delay=t=>p.waitForTimeout(t);
 const current=()=>p.evaluate(()=>{const v=campus34.state();return {...v,cam:review.cam.position.toArray(),gl:sample31.gl.getError(),draw:review.counts().renderFrames}});
 const shot=async(name,clean=true)=>{
   if(clean)await key('h');
   await delay(212);
   let s=await current();assert.equal(s.clean,clean);assert.equal(s.gl,0);
   const img=await p.screenshot({path:path.join(dir,name+'.jpg'),quality:95,type:'jpeg'});
   audit.gallery[name]={sha256:hash(img),time:s.time,season:s.season,weather:s.weather,eye:s.cam,mode:s.active?'walk':'observe'};
   if(clean)await key('h');
   console.log(name,img.length);record()
 };
 const press=async(k,t)=>{await p.keyboard.down(k);await delay(t);await p.keyboard.up(k);await delay(82)};
 const delta=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const motion=async where=>{
    await delay(186);
    const result=await p.evaluate(async()=>{
      const gl=sample31.gl;
      const shot=()=>{const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
        const b=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);return b};
      const a=shot(),v=review.counts();await new Promise(r=>setTimeout(r,327));const b=shot(),u=review.counts();
      let changed=0,total=0,threshold=0;
      for(let i=0;i<a.length;i+=4){let d=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);total+=d;if(d>22)changed++;if(d>89)threshold++}
      return {weather:campus34.state().weather,pixels:a.length/4,changed,threshold,total,full:u.renderFrames-v.renderFrames,updates:u.totalFrames-v.totalFrames,err:gl.getError()}
    });
    audit.particles.push({where,...result});record();console.log(where,result.weather,result.changed,result.full,result.updates);
    assert.ok(!result.err&&(result.weather==='clear'?result.changed===0:result.changed>50&&result.updates>0))
 };
 try{
  await p.setViewportSize({width:1728,height:972});await go(target);await p.waitForFunction(()=>window.campus34);await delay(370);
  const layout=await p.evaluate(()=>sample31.layout());assert.deepEqual(layout,require('../基线/已验收布局.json'));
  audit.layout=layout.objects.length;
  audit.cameras=await p.evaluate(()=>Array.from({length:57},(_,i)=>sample31.view(i)));assert.ok(audit.cameras.every(v=>v&&Number.isFinite(v.x)));
  const init=audit.init=await current();
  assert.ok(init.active&&Math.abs(init.cam[1]-init.floor-1.65)<.002&&init.gate===2);
  await shot('01-开始漫游',false);
  for(const k of ['w','s','a','d']){
    const a=await current();await press(k,326);const b=await current();let dist=delta(a,b);
    audit.keys[k]={dist,dx:b.x-a.x,dz:b.z-a.z};assert.ok(dist>.48&&b.weather==='clear',k)
  }
  await p.mouse.move(666,432);await p.mouse.down();await p.mouse.move(762,393,{steps:8});await p.mouse.up();
  const turned=await current();audit.keys.turn=turned.yaw-init.yaw;assert.ok(Math.abs(audit.keys.turn)>9);
  await key('Space');await delay(239);let j=await current();assert.ok(j.y-j.floor>.3);
  await delay(632);let land=await current();assert.ok(land.grounded&&Math.abs(land.floor-land.y)<.01);
  audit.keys.jump=j.y-j.floor;
  await click('#lock34');await delay(188);audit.pointerLock=await p.evaluate(()=>!!document.pointerLockElement);
  if(audit.pointerLock){await p.mouse.move(862,430,{steps:3});await delay(128);audit.pointerMotion=(await current()).yaw-turned.yaw;await p.evaluate(()=>document.exitPointerLock())}
  await place(1);await p.keyboard.down('Shift');await press('w',2752);await p.keyboard.up('Shift');await delay(248);
  let wall=await current();audit.stairTop=wall;assert.ok(wall.x>=86.35&&wall.x<87.25&&wall.y>.69&&wall.y<.75,'main stair elevation');
  await press('w',400);assert.ok(delta(wall,await current())<.035);await press('s',1511);assert.ok((await current()).floor<.12);
  await place(8);await p.keyboard.down('Shift');await press('w',3124);await p.keyboard.up('Shift');
  audit.outside=await current();assert.ok(audit.outside.x>160);
  console.log('player',audit.keys,audit.stairTop.x,audit.outside.x);
  await place(9);await motion('clear');
  for(const [i,k] of ['spring','summer','autumn','winter'].entries()){
    await env(k);await shot('0'+(i+2)+'-四季-'+k);
    const s=await current();assert.equal(s.season,k);assert.equal(s.visible,0);if(k==='winter')assert.equal(s.details.green,0);else assert.ok(s.details.green>0);
  }
  await place(0);await env('spring');
  for(const [i,k] of ['dawn','day','dusk','night'].entries()){
   await env(k);await shot('0'+(i+6)+'-时段-'+k);
   const s=await current();assert.equal(s.time,k);audit.poses.push(s.details.sun)
  }
  assert.equal(new Set(audit.poses.map(a=>a.join(':'))).size,4);
  await env('summer');await env('day');
  for(const w of ['rain','snow']){
   await env(w);
   if(w==='snow'){await env('winter');await env('night')}
   for(const i of [0,2,4,5,6,7,8,9,11]){
     await place(i);const s=await current();assert.equal(s.weather,w);
     const name=await p.evaluate(i=>campus34.stops[i],i);
     await motion(name);
     if([0,4,5,9].includes(i))await shot((w==='rain'?'雨天-':'雪夜-')+name);
   }
   await click('#orbit34');await place(56);await motion('航拍');await shot('鸟瞰-'+w);
   await key('f');assert.ok((await current()).active)
  }
  await place(0);await env('real');await shot('真实雪夜');await env('film');await env('clear');await motion('clear winter');
  for(const q of ['eco','normal','high','photo','high']){
    await p.selectOption('#quality34',q);await delay(204);assert.equal((await current()).quality,q)
  }
  await key('f');await click('#classic34');await click('[data-area="53"]');await click('#gym32 [data-view="54"]');
  await click('[data-area="36"]');await p.selectOption('#street32 select','46');
  await click('[data-area="29"]');await click('[data-snow31="real"]');await delay(369);assert.equal((await current()).weather,'snow');
  await click('#back34');await click('#walk34');assert.ok((await current()).active);
  await key('h');assert.ok((await current()).clean);await key('Escape');assert.ok(!(await current()).clean);
  const test=await current();assert.ok(!test.gl&&!errors.length&&!urls.length);
  audit.final=test;audit.pass=true;console.log('OK',audit.layout,audit.cameras.length)
 }finally{record()}
},'look')
