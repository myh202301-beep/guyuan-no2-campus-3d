const fs=require('fs'),path=require('path');
require('./browser.cjs')(async({p,errors,out,go,snap,here})=>{
 let raw=fs.readFileSync(path.join(out,'固原二中-V3.4.html'),'utf8');
 for(const field of ['contacts34.finish(renderables);','climate34=seasons34();','weatherField34=precipitation34();','walk34=player34();','ui34=controls34();','selected=-1;quality=q34;','climate34.apply();','walk34.toggle(true);','ui34.sync();draw()','window.campus34=','function renderSite(){','captureProbe()\n','ren.setRenderTarget(beauty);ren.render(scene,cam);postFX();']){
  raw=raw.replace(field,'console.log("hit",'+JSON.stringify(field)+',Math.round(performance.now()));'+field)
 }
 fs.writeFileSync(here('debug.html'),raw);
 p.on('console',msg=>{if(['log','warning'].includes(msg.type())) console.log(msg.text().slice(0,160))})
 await go('debug.html');
 await p.waitForFunction(()=>window.campus34||!document.getElementById('error').hidden,null,{timeout:55000});
 console.log(await p.evaluate(()=>JSON.stringify(campus34.state())));await snap('dbg.png');
},'dbg')
