// First-person camera shares the original render path, including the local reflection passes.
function player34(){
 const stops=[
  ['升旗广场',130.1,38.45,105,-14],['主楼台阶',98.5,51,90,-8],
  ['教学连廊',115,15.2,92,-6],['校训石',146.6,56.7,50,1.4],
  ['体育馆',83,-28,-34,-8],['田径场',17,43,86,-3],
  ['篮球场',-75,45,168,-3],['北院',-61,-58,13,-6],
  ['校门',146,46,-92,-4],['中山南街',173.2,48,-15,-3],
  ['东海宋家巷',191.5,22.6,-88,-6],['街北路口',170,-168,-7,-3]
 ];
 const p={x:0,z:0,y:0,floor:0,v:0,yaw:0,pitch:0,grounded:true,active:false,stop:0};
 const held=new Set(),stick={x:0,y:0};let last=0,lookID=null,lastX=0,lastY=0,joyID=null;
 const joy=$('stick34'),knob=$('knob34'),jumpBtn=$('jump34');
 function resetKeys(){held.clear();stick.x=stick.y=0;joyID=lookID=null;last=0;knob.style.transform='none'}
 function release(){resetKeys();if(document.pointerLockElement===canvas)document.exitPointerLock()}
 function aim(){
   const d=8.6,c=Math.cos(p.pitch*deg),a=p.yaw*deg,b=p.pitch*deg;
   view={x:p.x-d*c*Math.sin(a),y:p.y+1.65-d*Math.sin(b),z:p.z-d*c*Math.cos(a),d,yaw:p.yaw,pitch:p.pitch,fov:61};
   dirty=true
 }
 function teleport(id){
   const [name,x,z,yaw,pitch]=stops[id];const floor=contacts34.landing(x,z);
   if(!floor)throw Error('落点被遮挡 '+name);
   resetKeys();Object.assign(p,floor,{stop:id,yaw,pitch,y:floor.floor,v:0,grounded:true});aim();request()
 }
 function toggle(on,instant=false){
   if(on===p.active)return;
   release();touches.clear();menu(false);stopRotate();transition=null;driving31=null;
   labels=false;positionLabels();$('tags').setAttribute('aria-pressed',false);
   p.active=on;selected=-1;contacts34.openGate(on,ren);document.body.classList.toggle('walk34',on);
   if(on){
    document.body.classList.remove('classic34');
    if(!p.y)teleport(0);else aim()
   }else{
    if(!instant){
     // Stay at eye height instead of orbiting backwards into a building on mode switch.
     const a=p.yaw*deg,b=p.pitch*deg,d=8.6;
     view={x:p.x-d*Math.cos(b)*Math.sin(a),y:p.y+1.65-d*Math.sin(b),z:p.z-d*Math.cos(b)*Math.cos(a),yaw:p.yaw,pitch:p.pitch,d,fov:cam.fov}
    }
    dirty=true
   }
   last=0;next31=0;request()
 }
 function jump(){
  if(p.active&&p.grounded){if(!busy())last=0;p.v=4.85;p.grounded=false;request()}
 }
 function turn(dx,dy,rate=.139){
  p.yaw=wrap(p.yaw-dx*rate);p.pitch=clamp(p.pitch+dy*rate,-82,82);aim();request()
 }
 const axis=(a,b)=>Number(held.has(a))-Number(held.has(b));
 function busy(){return p.active&&(held.size>(Number(held.has('ShiftLeft'))+Number(held.has('ShiftRight')))||stick.x!==0||stick.y!==0||!p.grounded||Math.abs(p.y-p.floor)>.001)}
 function tick(t){
  if(!p.active)return;
  const dt=Math.min(.087,last?Math.max(0,(t-last)*.001):1/60);last=t;
  if(!busy()){last=0;return}
  const up=axis('KeyW','KeyS')-stick.y,side=axis('KeyD','KeyA')+stick.x;
  const a=p.yaw*deg,mag=Math.hypot(up,side),run=held.has('ShiftLeft')||held.has('ShiftRight')||Math.hypot(stick.x,stick.y)>.91;
  const len=dt*(run?6.7:3.25)/Math.max(1,mag);
  const vx=(side*Math.cos(a)-up*Math.sin(a))*len,vz=(-side*Math.sin(a)-up*Math.cos(a))*len;
  const n=Math.max(1,Math.ceil(Math.hypot(vx,vz)/.087));
  for(let i=0;i<n&&mag>.001;i++){
   const x=p.x+vx/n,z=p.z+vz/n;
   // Separate axes give wall sliding. Each step is shorter than the capsule radius.
   const hx=contacts34.test(x,p.z,p.floor);
   if(hx!==null){p.x=x;p.floor=hx}
   const hz=contacts34.test(p.x,z,p.floor);
   if(hz!==null){p.z=z;p.floor=hz}
  }
  if(p.grounded&&p.y>p.floor+.44){p.grounded=false;p.v=0}
  if(!p.grounded){
   p.v-=13.8*dt;p.y+=p.v*dt;
   if(p.y<=p.floor){p.grounded=true;p.v=0;p.y=p.floor}
  }else{
   p.y+=(p.floor-p.y)*(1-Math.exp(-dt*23));
   if(Math.abs(p.y-p.floor)<.001)p.y=p.floor
  }
  const xd=axis('ArrowRight','ArrowLeft'),yd=axis('ArrowDown','ArrowUp');
  if(xd||yd)turn(xd,yd,dt*91);else aim()
 }
 function consume(e){e.preventDefault();e.stopImmediatePropagation()}
 const keys=new Set(['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
 window.addEventListener('keydown',e=>{
   if(!p.active||$('details').open||e.altKey||e.metaKey||e.ctrlKey)return;
   if(e.target.tagName==='SELECT'&&e.key.startsWith('Arrow'))return;
   if(e.code==='Escape'){release();return}
   if(keys.has(e.code)){
    if(e.code==='Space'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&!held.size)return;
    consume(e);
    if(!busy())last=0;
    if(e.code==='Space'){if(!e.repeat)jump()}
    else held.add(e.code);
    request();return
   }
   if(e.code==='KeyR'||e.code==='Home'){consume(e);teleport(p.stop)}
   if(/^Digit[1-9]$/.test(e.code)){consume(e);teleport(Number(e.code.slice(-1))-1);ui34.sync()}
   if(['Equal','Minus','Digit0'].includes(e.code))consume(e)
 },true);
 window.addEventListener('keyup',e=>held.delete(e.code),true);
 window.addEventListener('blur',resetKeys);
 document.addEventListener('visibilitychange',resetKeys);
 document.addEventListener('pointerlockchange',()=>{resetKeys();document.body.classList.toggle('locked34',document.pointerLockElement===canvas);ui34.sync()});
 canvas.addEventListener('pointerdown',e=>{
  if(!p.active)return;consume(e);canvas.focus({preventScroll:true});
  if(document.pointerLockElement===canvas||lookID!==null)return;
  lookID=e.pointerId;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(lookID)
 },true);
 canvas.addEventListener('pointermove',e=>{
  if(!p.active)return;e.stopImmediatePropagation();
  if(lookID!==e.pointerId||document.pointerLockElement===canvas)return;
  turn(e.clientX-lastX,e.clientY-lastY,e.pointerType==='touch'?.236:.181);
  lastX=e.clientX;lastY=e.clientY
 },true);
 document.addEventListener('mousemove',e=>{
   if(p.active&&document.pointerLockElement===canvas)turn(e.movementX,e.movementY)
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture']){
   canvas.addEventListener(type,e=>{if(e.pointerId===lookID)lookID=null});
   joy.addEventListener(type,e=>{if(e.pointerId===joyID){joyID=null;knob.style.transform='none';stick.x=stick.y=0}})
 }
 for(const n of ['dblclick','wheel'])canvas.addEventListener(n,e=>{if(p.active)consume(e)},{capture:true,passive:false});
 function setStick(e){
    if(!busy())last=0;
    const b=joy.getBoundingClientRect(),dx=e.clientX-b.x-b.width/2,dy=e.clientY-b.y-b.height/2,r=b.width*.363;
    const norm=Math.max(Math.hypot(dx,dy),r);stick.x=dx/norm;stick.y=dy/norm;
    if(Math.hypot(dx,dy)<.09*r)stick.x=stick.y=0;
    knob.style.transform='translate('+stick.x*r+'px,'+stick.y*r+'px)';request()
 }
 joy.addEventListener('pointerdown',e=>{if(joyID!==null)return;consume(e);joyID=e.pointerId;joy.setPointerCapture(joyID);setStick(e)});
 joy.addEventListener('pointermove',e=>{if(e.pointerId===joyID)setStick(e)});
 jumpBtn.addEventListener('pointerdown',e=>{consume(e);jump()});
 return {p,stops,teleport,toggle,busy,tick,release,jump}
}
