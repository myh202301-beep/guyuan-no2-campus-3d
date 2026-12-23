'use strict';
const fs=require('fs'),assert=require('assert/strict'),path=require('path');
require('./browser.cjs')(async({p,go,here,out})=>{
 p.setDefaultTimeout(60000);await go('../固原二中-V3.4.html');
 await p.waitForFunction(()=>window.campus34);
 const points=[];
 for(let i=0;i<12;i++){
   await p.selectOption('#place34',String(i));
   points.push(await p.evaluate(()=>{let s=campus34.state();return [s.x,s.z]}))
 }
 const paths=await p.evaluate(points=>{
   const unit=.5,W=794,H=1134;
   const xy=i=>[i%W*unit-160,Math.floor(i/W)*unit-323];
   const pos=(x,z)=>Math.round((x+160)/unit)+Math.round((z+323)/unit)*W;
   const state=new Int32Array(W*H).fill(-1),levels=new Float32Array(state.length);
   const queue=new Int32Array(W*H);
   let start=pos(...points[0]),head=0,tail=1;
   queue[0]=start;state[start]=0;levels[start]=.097;
   while(head<tail){
    let i=queue[head++];
    for(let step of [-1,1,W,-W]){
     let u=i+step;if(state[u]!==-1)continue;
     let xz=xy(u),Y=levels[i],ok=true;
     for(let j=1;j<=4;j++){
       const r=(4-j)*.125;
       const v=contacts34.test(xz[0]-(Math.abs(step)===1?r*step:0),xz[1]-(Math.abs(step)>1?r*step/W:0),Y);
       if(v===null){ok=false;break}Y=v
     }
     if(ok){state[u]=state[i]+1;levels[u]=Y;queue[tail++]=u}
    }
   }
   return {resolution:unit,reachableCells:tail,points:points.map(([x,z],i)=>{
     let k=pos(x,z),min=1e9;
     for(let j=-1;j<2;j++)for(let l=-1;l<2;l++)if(state[k+j+l*W]>=0)min=Math.min(min,state[k+j+l*W]);
     return [campus34.stops[i],x,z,min===1e9?null:min*unit]
   }),colliders:contacts34.boxes.length,roofs:contacts34.roofs.length}
 },points);
 console.log(JSON.stringify(paths));fs.writeFileSync(path.join(out,'实测/通行测试.json'),JSON.stringify(paths,null,1));
 assert.ok(paths.points.every(a=>a.at(-1)!==null))
},'look')
