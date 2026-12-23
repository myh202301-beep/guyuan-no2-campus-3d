'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const fromRoot=f=>path.resolve(__dirname,'..',f);
const read=f=>fs.readFileSync(fromRoot(f),'utf8');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
let html=read('基线/固原二中-V3.3.html');
if(hash(html)!=='813cda0f8854b50891f12ec14ea2aec9af78c6a118023356d9f247b1d6c0e0a5')throw Error('V3.3 mismatch');
function edit(a,b){
 const i=html.indexOf(a);if(i<0||html.indexOf(a,i+a.length)>-1)throw Error('anchor '+a.slice(0,79));
 html=html.slice(0,i)+b+html.slice(i+a.length)
}
function gl(key,fn){
 const j=html.indexOf(key);if(j<0)throw Error(key);
 const s=html.slice(j+key.length).match(/^"(?:[^"\\]|\\.)*"/)[0],v=JSON.parse(s),out=fn(v);
 if(!out||out===v)throw Error('unchanged '+key);
 edit(key+s,key+JSON.stringify(out))
}
const before=(key,s)=>edit(key,s+'\n'+key),after=(key,s)=>edit(key,key+'\n'+s);
require('./surfaces.cjs')({edit,gl});
before('function makeCampus(T,letters){',read('src/collision.js'));
after('function box(x,y,z,w,h,d,col,top=col){',`if(!holdTree&&!skipPlant&&live[owner]?.enabled!==false&&!part.startsWith('10 gate34'))contacts34.campus(tr,owner,x,y,z,w,h,d);`);
after('function taper(x,y,z,r1,r2,h,col,n=10,closed=true){',`if(!holdTree&&!skipPlant&&live[owner]?.enabled!==false&&r1>.046&&h>.21)contacts34.campus(tr,owner,x,y,z,2*r1,h,2*r1,true);`);
after('function addBox(x, y0, z, w, h, d, mat, cast = true, recv = true, tag = \'\') {',`contacts34.add(101.7+x,-67.5+z,w,d,0,y0,h);`);
after('function stamp(kind,type,x,y,z,w,h,d,col,yaw=0,rotation){',`
 if(kind!=='leaf'&&kind!=='snow'&&type==='box'&&!rotation)contacts34.add(x,z,w,d,yaw,y-h/2,h);
 if((type==='round'||type==='twig')&&w>.052&&h>.55&&y-h*.5<.3)contacts34.add(x,z,2*w,2*w,0,y-h*.5,h,'pole');`);
after('// Diamond pattern of the retractable garden gates.',"const stable34=part;part='10 gate34'+(t>0?'+':'-');");
after('rod([b,.29,.15],[a,1.75,.15],.042,0x6a706f,4)\n  }','part=stable34;');
edit("if(kind==='buds'){o.visible=", "if(kind==='buds'){o.userData.blossom34=true;o.visible=");
edit('let stamp=phase+snowOn+weather31;', 'let stamp=climate34.state.time+snowOn+weather31+climate34.state.season+climate34.state.weather+walk34.p.active;');
edit('const fall=new T.Scene(),flakesGeo=new T.BufferGeometry(),snowCount=113000;', 'const fall=new T.Scene(),flakesGeo=new T.BufferGeometry(),snowCount=0; // Unified volumes are allocated by precipitation34.');
edit('const count = 26000;', 'const count = 0; // B13 shares the campus field.');
before('function tweakSky(k){','let climate34,walk34,ui34,weatherField34;');
edit('function setSky(next,trigger=true){','function setSkyBase34(next,trigger=true){');
edit('function toggleSnow(){snowOn=!snowOn;setSky(phase)}',`function setSky(next){climate34.set({time:next})}
function toggleSnow(){climate34.set({weather:climate34.state.weather==='snow'?'clear':'snow'})}`);
edit("snowOn=['real','film'].includes(style);setSky(snowOn?'night':style)",`const snow=['real','film'].includes(style);climate34.set({time:snow?'night':style,weather:snow?'snow':'clear',season:snow?'winter':'summer'})`);
edit('selected=i;snowOn=weather;quality=q;size();setSky(mode,false);navigate(i,true);',`if(walk34.p.active)walk34.toggle(false,true);
 selected=i;quality=q;size();climate34.set({time:mode,season:weather?'winter':'summer',weather:weather?'snow':'clear'});navigate(i,true);`);
edit('if(snowOn){\n  const now=t||performance.now();','if(climate34.falling()){\n  const now=t||performance.now();');
edit('ren.autoClear=false;ren.render(fall,cam);ren.autoClear=true','weatherField34.render()');
edit("const useMirror=(snowOn||phase==='day')","const useMirror=(snowOn||phase==='day'||shared.rain34.value>.5)");
edit('flakes:snowOn?flakesGeo.drawRange.count:0','flakes:climate34.state.weather==="snow"?weatherField34.count():0,rain:climate34.state.weather==="rain"?weatherField34.count():0');
edit('Math.max(1.747,y+d*Math.sin(b))','walk34.p.active?walk34.p.y+1.65:Math.max(1.747,y+d*Math.sin(b))');
edit('if(working){cam.fov=view.fov?', 'if(walk34.p.active){cam.fov=cam.aspect<.87?82:61;zoneShadow()}else if(working){cam.fov=view.fov?');
edit('anim||transition||snowOn||driving31','anim||transition||climate34.falling()||driving31||walk34.busy()');
edit('t+1.5);if(driving31)','t+1.5);walk34.tick(t);if(driving31)');
edit('if(anim||transition||snowOn)request()','if(anim||transition||climate34.falling()||walk34.busy())request()');
edit("else if(k==='n')setSky(phase==='night'?'day':phase==='day'?'dusk':'night');","else if(k==='n')climate34.advance();");
after('function navigate(i,skip=false){',`if(walk34.p.active)walk34.toggle(false,true);`);
after('stopRotate();selected=i;syncArea32(i);','ui34?.sync();');
edit('if(selected>=0){view=views[selected]();transition=null}', 'if(selected>=0&&!walk34.p.active){view=views[selected]();transition=null}');
edit('function size(){','function size(){ui34?.sync();');
edit("get version(){return '3.2'}","get version(){return '3.4'}");
edit("drive:fn=>{free();driving31=fn;", "drive:fn=>{if(walk34.p.active)walk34.toggle(false,true);free();driving31=fn;");
edit("pose:(v)=>{transition=null;", "pose:(v)=>{if(walk34.p.active)walk34.toggle(false,true);transition=null;");
edit('goto:(v)=>{free();view=v;', 'goto:(v)=>{if(walk34.p.active)walk34.toggle(false,true);free();view=v;');
before('</head>','<style>\n'+read('src/controls.css')+'\n</style>');
after('<body class="dark">',read('src/controls.html'));
edit('正在绘制校园…','<div class="boot34"><div></div>固原市第二中学<small>正在准备实时场景，首次加载需要更长时间</small></div>');
edit('同目录的实测截图','同目录「实测」中的截图');
edit('固原二中 · 数字校园 V3.3','固原二中 · 四季漫游 V3.4');
edit('原州区 · 二中梁　/　V3.3','原州区 · 二中梁　/　V3.4');
edit('固原二中　/　V3.3</h2>', '固原二中　/　V3.4</h2><p>步行时按 WASD 移动，Shift 奔跑，空格跳跃，F 切换观察模式。以下为经典观察工具。</p>');

edit('固原二中的交互式三维外景，拖动旋转，滚轮缩放','固原二中校园。WASD 移动，拖动转向，空格跳跃，F 切换模式');
before('const photoLink=location.hash.match(',['environment','precipitation','player','controls'].map(n=>read('src/'+n+'.js')).join('\n'));
edit("setup((photoLink? +photoLink[1]:56)??(STATE.focus===-1?15:STATE.focus?14:0),STATE.phase,STATE.snow,STATE.q||'normal');",`
 contacts34.finish(renderables);
 climate34=seasons34();weatherField34=precipitation34();walk34=player34();ui34=controls34();
 const q34=small()||matchMedia('(pointer:coarse)').matches?'eco':STATE.q||'high';
 if(photoLink)setup(+photoLink[1],STATE.phase,STATE.snow,q34);
 else{
   selected=-1;quality=q34;size();climate34.apply();walk34.toggle(true);ui34.sync();draw()
 }
 window.campus34={state:()=>({...climate34.state,...walk34.p,quality,clean,visible:climate34.falling()?weatherField34.count():0,details:climate34.report(),colliders:contacts34.boxes.length,roofs:weatherField34.roofs,gate:contacts34.gates.length}),stops:walk34.stops.map(a=>a[0])};
 `);
if(!html.includes(JSON.stringify(JSON.parse(read('基线/已验收布局.json')))))throw Error('layout changed');
new vm.Script(html.split('<script>').at(-1).split('</script>')[0]);
const target=fromRoot('固原二中-V3.4.html');
if(process.argv.includes('--verify')){if(hash(fs.readFileSync(target))!==hash(html))throw Error('manifest mismatch')}
else fs.writeFileSync(target,html);
console.log('V3.4',hash(html))
