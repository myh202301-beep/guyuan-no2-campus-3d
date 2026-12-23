'use strict';
const path=require('path');
require('./browser.cjs')(async({p,errors,out,go,snap})=>{
 await p.setViewportSize({width:1536,height:864});
 p.setDefaultTimeout(64000);await go('../固原二中-V3.4.html');
 await p.waitForFunction(()=>window.campus34||!document.getElementById('error').hidden);
 console.log(JSON.stringify(await p.evaluate(()=>campus34.state())));
 if(errors.length)return;
 for(const s of process.argv.slice(2)){
   if(s.startsWith('@'))await p.selectOption('#place34',s.slice(1));
   else if(s.startsWith('#'))await p.locator(s).click();
   else if(s.startsWith('+'))await p.setViewportSize({width:+s.slice(1).split('x')[0],height:+s.split('x')[1]});
   else if(s.startsWith('!'))await p.keyboard.press(s.slice(1));
   else if(s.startsWith('=')){
     await p.waitForTimeout(245);await p.screenshot({path:path.join(out,'work',s.slice(1)+'.jpg'),quality:93,type:'jpeg'});
     console.log(s,await p.evaluate(()=>[...review.cam.position.toArray(),review.counts().triangles]))
   }else await p.locator('[data-option="'+s+'"]').click()
 }
},'look')
