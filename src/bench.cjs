'use strict';
// Visible browser; count all 3D renders, only while moving. UI remains visible.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {execFile}=require('node:child_process');
const output='移动性能.json';
require('./browser.cjs')(async({ctx,p,go,out,urls,errors})=>{
 const target=path.join(out,'固原二中-V3.4.html'),result={at:new Date().toISOString(),hash:crypto.createHash('sha256').update(fs.readFileSync(target)).digest('hex'),mode:'visible Edge, keyboard, high, no screenshots during measurement, full scene renders only',errors,urls,gpu:[],runs:[]};
 const save=()=>fs.writeFileSync(path.join(out,'实测',output),JSON.stringify(result,null,1));
 await p.setViewportSize({width:1920,height:1080});await p.bringToFront();
 const begin=Date.now();await go(target);await p.waitForFunction(()=>!!window.campus34);
 result.startupMs=Date.now()-begin;console.log('ready',result.startupMs);
 result.env=await p.evaluate(()=>{
   const gl=sample31.gl,dbg=gl.getExtension('WEBGL_debug_renderer_info');
   return {view:[innerWidth,innerHeight],buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],ua:navigator.userAgent,gpu:gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL),visibility:document.visibilityState,focus:document.hasFocus(),quality:review.state().quality}
 });
 assert.equal(result.env.quality,'high');console.log(result.env.gpu);
 await p.locator('#lock34').click();await p.waitForTimeout(350);
 result.pointerLock=await p.evaluate(()=>document.pointerLockElement===scene);
 if(result.pointerLock){
   const y=await p.evaluate(()=>campus34.state().yaw);
   await p.mouse.move(711,388,{steps:4});await p.mouse.move(917,425,{steps:8});await p.waitForTimeout(230);
   result.turn=await p.evaluate(()=>campus34.state().yaw)-y;await p.evaluate(()=>document.exitPointerLock());await p.waitForTimeout(334)
 }
 console.log('lock',result.pointerLock,result.turn);
 const sample=()=>execFile('nvidia-smi',['--query-gpu=timestamp,name,temperature.gpu,memory.used,utilization.gpu','--format=csv,noheader,nounits'],{timeout:2800,windowsHide:true},(err,data)=>{
   if(!err)result.gpu.push(data.trim())
 });
 const timer=setInterval(sample,2300);
 try{
  const second=Number(process.argv[2]||6);
  for(const [id,time,season,weather,k] of [[0,'day','spring','clear','w'],[5,'dusk','summer','rain','w'],[4,'day','autumn','rain','w'],[9,'night','winter','snow','w'],[0,'night','winter','snow','w']]){
   await p.selectOption('#place34',String(id));
   for(const opt of [season,time,weather])await p.locator('[data-option='+opt+']').click();
   await p.waitForTimeout(616);
   await p.keyboard.down(k);
   await p.waitForTimeout(287);
   const m=await p.evaluate(async ms=>{
    const read=()=>{let v=campus34.state();return [v.x,v.z]};
    return new Promise(resolve=>{
     let last,start,first,point,count,gaps=[],dist=0,hidden=false,lost=0,stuck=0;
     function run(t){
       if(document.hidden)hidden=true;if(!document.hasFocus())lost++;
       const here=read(),all=review.counts();
       if(last===undefined){
        start=t;first=all;point=here;count=all.renderFrames
       }else{
        dist+=Math.hypot(point[0]-here[0],point[1]-here[1]);point=here;
        if(count!==all.renderFrames){gaps.push(t-last);last=t;count=all.renderFrames}
        else stuck++
       }
       if(last===undefined)last=t;
       if(t-start<ms)requestAnimationFrame(run);
       else{
        const frames=all.renderFrames-first.renderFrames,dt=t-start,d=[...gaps].sort((a,b)=>a-b);
        resolve({frames,elapsed:dt,compositeOnly:all.totalFrames-first.totalFrames-frames,dist,hidden,lost,stuck,fps:frames*1000/dt,p95:d[Math.ceil(.95*d.length)-1],max:d.at(-1),gaps:gaps.map(g=>Math.round(10*g)/10),err:sample31.gl.getError()})
       }
     }
     requestAnimationFrame(run)
    })
   },1000*second);
   await p.keyboard.up(k);
   console.log(id,time,weather,'fps',m.fps.toFixed(2),'p95',m.p95?.toFixed(2),'max',m.max?.toFixed(1),'m',m.dist.toFixed(2),'hidden',m.hidden,'focus loss',m.lost);
   result.runs.push({id,time,season,weather,...m});save()
  }
  assert.ok(result.runs.every(r=>r.frames>1&&r.dist>.45&&!r.hidden&&!r.err));result.valid=!urls.length&&!errors.length
 }finally{clearInterval(timer);save()}
},'run')
