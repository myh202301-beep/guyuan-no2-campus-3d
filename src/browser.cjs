const fs=require('fs'),path=require('path'),out=path.resolve(__dirname,'..'),pw=require(path.join(require('os').homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')),{pathToFileURL}=require('url');
module.exports=async function test(fn,slot='test'){
 const here=(s)=>path.resolve(__dirname,'../work',s),ctx=await pw.chromium.launchPersistentContext(here('profile-'+slot),{channel:'msedge',headless:slot!=='run',viewport:slot==='run'?null:slot==='touch'?{width:390,height:844}:{width:1536,height:864},...(slot==='touch'?{isMobile:true,hasTouch:true,deviceScaleFactor:2}:{}),downloadsPath:here('.'),artifactsDir:here('.'),args:[...(slot==='run'?['--window-size=1942,1217','--start-maximized']:[]),'--disable-background-networking','--disable-extensions','--no-first-run','--enable-webgl']});
 try{
 const p=ctx.pages()[0];await ctx.setOffline(true);let errors=[],urls=[];
 p.on('request',r=>{if(r.url().startsWith('http'))urls.push(r.url().slice(0,99))});
 p.on('pageerror',e=>{if(errors.length>3)return; errors.push(e.stack.slice(0,360));console.log(errors.at(-1))});p.on('console',m=>{if(m.type()==='error'&&errors.length<4){fs.writeFileSync(here('gl'+errors.length+'.txt'),m.text().slice(0,16000));errors.push(m.text().slice(0,550));console.log(errors.at(-1))}});
 const go=async s=>p.goto(pathToFileURL(here(s)).href,{waitUntil:'load'});
 const save=(s,data)=>fs.writeFileSync(here(s),Buffer.from(data,'base64'));
 const snap=async s=>p.screenshot({path:here(s)});
 p.setDefaultTimeout(60000);
 await fn({ctx,p,errors,urls,go,snap,save,out,here});
 if(errors.length||urls.length)throw Error(errors[0]||urls[0])
 }finally{await ctx.close()}
}
