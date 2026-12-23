'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
require('./browser.cjs')(async({ctx,p,go,out,errors,urls})=>{
 const cd=await ctx.newCDPSession(p);
 const dir=path.join(out,'实测');
 const img=async n=>p.screenshot({path:path.join(dir,n+'.jpg'),type:'jpeg',quality:93});
 const point=(x,y,id)=>({x,y,id,radiusX:5,radiusY:5});
 const drag=async (type,touchPoints)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints});
 const state=()=>p.evaluate(()=>({...campus34.state(),size:[innerWidth,innerHeight,devicePixelRatio],buffer:[scene.width,scene.height],camera:review.cam.position.toArray()}));
 const tap=async sel=>p.locator(sel).tap();
 await go('../固原二中-V3.4.html');await p.waitForFunction(()=>window.campus34);
 const a=await state();console.log('touch',a.size,a.buffer,a.quality);assert.equal(a.quality,'eco');assert.ok(a.active);
 await img('手机竖屏');
 await drag('touchStart',[point(81,760,1)]);await drag('touchMove',[point(81,723,1)]);
 await drag('touchStart',[point(81,723,1),point(278,409,2)]);
 await drag('touchMove',[point(81,723,1),point(185,428,2)]);
 await p.waitForTimeout(618);
 await drag('touchEnd',[]);
 const b=await state();
 console.log(b.x,b.y,b.z,b.yaw,b.pitch);
 assert.ok(Math.hypot(b.x-a.x,b.z-a.z)>1&&Math.abs(b.yaw-a.yaw)>5);
 await tap('#jump34');await p.waitForTimeout(166);const j=await state();assert.ok(j.y>j.floor+.17);
 await p.waitForTimeout(690);const c=await state();assert.ok(c.grounded);assert.ok(Math.abs(c.x-b.x)<.32);
 await tap('#panel34');for(const n of ['autumn','dusk','rain'])await tap('[data-option='+n+']');
 const d=await state();assert.ok(d.season==='autumn'&&d.weather==='rain'&&d.time==='dusk'&&d.visible>0);
 await img('手机切换');await tap('#panel34');await tap('#orbit34');assert.ok(!(await state()).active);
 await tap('#walk34');assert.ok((await state()).active);
 await p.setViewportSize({width:844,height:390});await p.selectOption('#place34','9');
 await tap('#panel34');for(const n of ['winter','night','snow'])await tap('[data-option='+n+']');
 await tap('#panel34');await p.waitForTimeout(310);const e=await state();
 assert.ok(e.visible>0&&e.weather==='snow'&&e.time==='night'&&e.active);
 await img('手机横屏');
 assert.equal(errors.length+urls.length,0);
 fs.writeFileSync(path.join(dir,'触屏测试.json'),JSON.stringify({emulated:true,device:'Edge touch emulation via CDP, 2x DPR',start:a,dualTouch:b,jump:j,landing:c,rain:d,horizontal:e,errors,urls},null,1));
 console.log('touch OK')
},'touch')
