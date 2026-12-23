'use strict';
// Record the game directly from the rendered canvas, using the same events as live play.
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),hash=s=>require('crypto').createHash('sha256').update(s).digest('hex');
require('./browser.cjs')(async({p,out,go,urls,errors,here,save})=>{
 const app=path.join(out,'固原二中-V3.4.html'),video=path.join(out,'第一人称试玩.mp4');
 const exportOnly=process.argv.includes('--check');
 const parts=[];
 let meta;
 if(!exportOnly){
  await p.setViewportSize({width:1600,height:900});await go(app);await p.waitForFunction(()=>window.campus34);
  const route=[[0,'spring','day','clear'],[5,'summer','day','clear'],[9,'autumn','dusk','clear'],[4,'summer','dusk','rain'],[9,'winter','night','snow'],[0,'winter','night','snow']];
  await p.exposeFunction('addChunk34',data=>{parts.push(Buffer.from(data,'base64'));return true});
  meta=await p.evaluate(async route=>{
    const choose=([index,season,time,condition])=>{
      const destination=document.getElementById('place34');
      destination.value=index;destination.dispatchEvent(new Event('change'));
      for(const value of [season,time,condition]){
        const el=document.querySelector('[data-option='+value+']');
        if(el.getAttribute('aria-pressed')!=='true')el.click()
      }
    };
    const wait=ms=>new Promise(r=>setTimeout(r,ms));
    const raf=()=>new Promise(r=>requestAnimationFrame(r));
    const opt=['video/mp4;codecs=avc1.64002a','video/mp4;codecs=avc1.4D402A','video/mp4;codecs=avc1.42002A','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x));
    if(!opt)throw Error('No native mp4');
    for(const shot of route.slice().reverse()){choose(shot);await wait(290)}
    document.getElementById('hide34').click();
    const input=document.getElementById('scene'),frame=document.createElement('canvas');frame.width=1600;frame.height=900;
    const g=frame.getContext('2d',{alpha:false,desynchronized:true});
    const stream=frame.captureStream(0),track=stream.getVideoTracks()[0];
    const recorder=new MediaRecorder(stream,{mimeType:opt,videoBitsPerSecond:12000000});
    const chunks=[];
    const ready=new Promise((res,rej)=>{
      recorder.addEventListener('dataavailable',e=>{if(e.data.size>0)chunks.push(e.data)});
      recorder.onerror=rej;recorder.onstop=res
    });
    const key=(code,down)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{key:code==='Space'?' ':'w',code,cancelable:true}));
    const points=[];
    let prev=-1,captures=0,source=0,stamp,first;
    let start=performance.now();
    let next=start;
    recorder.start(1250);key('KeyW',true);
    while(true){
      await raf();const t=performance.now(),time=t-start,seg=Math.min(5,Math.floor(time/5000));
      if(time>=30002)break;
      if(seg!==prev){
        if(prev>=0){key('KeyW',false);choose(route[seg]);key('KeyW',true)}
        prev=seg;first=campus34.state();
        points.push({route:route[seg],t:Math.round(time),samples:0,m:0,start:[first.x,first.z],jump:false});
        stamp=review.counts().renderFrames;continue
      }
      let latest=review.counts().renderFrames,point=points[seg];
      if(seg===1&&time>7010&&!point.jump){key('Space',true);key('Space',false);point.jump=true}
      if(latest===stamp)continue;
      source+=latest-stamp;stamp=latest;
      if(t+.5<next)continue;
      g.drawImage(input,0,0,frame.width,frame.height);track.requestFrame();
      point.samples++;captures++;next=Math.max(next+1000/30,t+7);
      const v=campus34.state();point.m=Math.hypot(v.x-first.x,v.z-first.z)
    }
    key('KeyW',false);const elapsed=performance.now()-start;
    recorder.stop();await ready;track.stop();
    for(let chunk of chunks){
      const b64=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(chunk)});
      await window.addChunk34(b64)
    }
    return {elapsed,source,captures,points,gl:sample31.gl.getError(),uiHidden:review.state().clean,mime:opt}
  },route);
  const buf=Buffer.concat(parts);
  assert.ok(meta.captures>510&&meta.points.every(s=>s.m>6&&s.samples>66)&&buf.length>1e6&&!meta.gl&&meta.uiHidden);
  fs.writeFileSync(video,buf);meta.bytes=buf.length;meta.sha256=hash(buf);meta.sourceHTML=hash(fs.readFileSync(app));
  fs.writeFileSync(path.join(out,'实测/试玩录制.json'),JSON.stringify(meta,null,1));
  console.log('captured',meta.captures,meta.source,meta.bytes)
 }else meta=require('../实测/试玩录制.json');
 await p.setViewportSize({width:960,height:540});await go(video);await p.waitForSelector('video',{state:'attached'});
 const check=await p.evaluate(async()=>{
  const v=document.querySelector('video');v.pause();if(!v.readyState)await new Promise(r=>v.onloadedmetadata=r);
  if(!Number.isFinite(v.duration)){v.currentTime=1e6;await new Promise(r=>v.onseeked=r)}
  v.controls=false;return {seconds:v.duration,width:v.videoWidth,height:v.videoHeight}
 });
 const duration={...check,checkedSeconds:[]};
 for(let i=0;i<6;i++){
  let t=i*5+2.66;await p.evaluate(async t=>{const v=document.querySelector('video');v.controls=false;v.pause();await new Promise(res=>{v.onseeked=res;v.currentTime=t})},t);
  await p.waitForTimeout(261);const img=await p.screenshot({path:here('play'+i+'.jpg'),quality:93,type:'jpeg'});assert.ok(img.length>13000);duration.checkedSeconds.push(t)
 }
 assert.ok(check.seconds>=29&&check.seconds<31&&check.width===1600&&check.height===900&&meta.sha256===hash(fs.readFileSync(video)));
 assert.ok(!errors.length&&!urls.length);
 Object.assign(meta,duration);fs.writeFileSync(path.join(out,'实测/试玩录制.json'),JSON.stringify(meta,null,1));console.log(duration)
},'look')
