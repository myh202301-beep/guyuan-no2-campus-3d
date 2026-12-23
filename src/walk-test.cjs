const fs=require('fs');
require('./browser.cjs')(async({p,go,here})=>{
  p.setDefaultTimeout(60000);await go('../固原二中-V3.4.html');
  await p.waitForFunction(()=>window.campus34);
  const nav=await p.evaluate(()=>{
    const obstacles=(x,z)=>contacts34.boxes.filter(o=>{
      const dx=x-o.x,dz=z-o.z;
      return !o.step&&Math.abs(dx*o.c-dz*o.s)-o.a<.27&&Math.abs(dx*o.s+dz*o.c)-o.b<.27
    });
    const row=(x,z,dx,dz,N)=>{
     const res=[];let prev=null;
     for(let i=0;i<N;i++){
      const y=contacts34.test(x,z,0,true);
      if(y!==prev){res.push([[x,z].map(a=>+a.toFixed(3)),y,y===null?obstacles(x,z).slice(0,1):'']);prev=y}
      x+=dx;z+=dz
     }
     return res
    };
    return {spawn:obstacles(131.4,38.6),steps:row(99,51,-.05,0,315),gate:row(140,46,.1,0,444),flag:row(104,51,.05,0,400),gym:row(110,-42,0,-.1,111)}
  });fs.writeFileSync(here('lines.json'),JSON.stringify(nav,null,1));
  console.log(Object.keys(nav).map(k=>[k,nav[k].length]));
  const records=[];
  for(let i=0;i<12;i++){
   await p.selectOption('#place34',String(i));await p.waitForTimeout(180);
   let a=await p.evaluate(()=>campus34.state());
   await p.keyboard.down('Shift');await p.keyboard.down('w');await p.waitForTimeout(i===1?2480:i===8?3070:566);await p.keyboard.up('w');await p.keyboard.up('Shift');await p.waitForTimeout(175);
   let b=await p.evaluate(()=>campus34.state());
   records.push([a.stop,[a.x,a.y,a.z].map(t=>+t.toFixed(3)),[b.x,b.y,b.z].map(t=>+t.toFixed(3)),+Math.hypot(a.x-b.x,a.z-b.z).toFixed(3)]);
   fs.writeFileSync(here('walk.json'),JSON.stringify(records,null,1));console.log(JSON.stringify(records.at(-1)))
  }
},'look')
