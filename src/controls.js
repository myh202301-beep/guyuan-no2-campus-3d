function controls34(){
 const compact=()=>matchMedia('(max-width:900px),(pointer:coarse),(max-height:490px)').matches;
 const options={
  season:[['spring','春','#8ac76d'],['summer','夏','#2aaf87'],['autumn','秋','#e69848'],['winter','冬','#81baff']],
  time:[['dawn','清晨'],['day','白天'],['dusk','黄昏'],['night','夜晚']],
  weather:[['clear','晴','<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2m16 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'],['rain','雨','<path d="M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11 1 4 4 0 0 1 1 7M8 16l-1 3m5-4-2 6m6-5-1 3"/>'],['snow','雪','<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m12 14-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1"/>']],
  style:[['real','真实夜色'],['film','电影夜色']]
 };
 const q=$('quality34'),loc=$('place34'),pressed=(b,value)=>b.setAttribute('aria-pressed',!!value);
 const label=(k,v)=>options[k].find(a=>a[0]===v)?.[1];
 const collapse=b=>{$('settings34').hidden=b;$('panel34').setAttribute('aria-expanded',!b)};
 const mode=(on)=>{if(walk34.p.active===on)return;walk34.toggle(on);sync();canvas.focus({preventScroll:true})};
 const focus=()=>canvas.focus({preventScroll:true});
 for(const [key,rows] of Object.entries(options))for(let [v,name,art] of rows){
  let b=document.createElement('button');b.textContent=name;b.dataset.key=key;b.dataset.option=v;
  if(key==='season')b.style.setProperty('--season34',art);
  if(key==='weather')b.innerHTML='<svg viewBox="0 0 24 24">'+art+'</svg>'+name;
  b.onclick=()=>{climate34.set({[key]:v});focus()};
  $(key+'34').append(b)
 }
 for(const k of ['autoTime','autoSeason'])$(k+'34').onclick=()=>{climate34.set({[k]:!climate34.state[k]});focus()};
 for(const el of $('quality').options)q.add(new Option(el.text,el.value));
 q.onchange=()=>{$('quality').value=q.value;$('quality').dispatchEvent(new Event('change'));focus()};
 loc.onchange=()=>{
  let i=+loc.value;if(i===-1)return;
  if(walk34.p.active)walk34.teleport(i);else navigate(i,true);
  if(compact())collapse(true);sync();focus()
 };
 $('walk34').onclick=()=>mode(true);$('orbit34').onclick=()=>mode(false);
 $('panel34').onclick=()=>{collapse(!$('settings34').hidden)};
 $('hide34').onclick=()=>{$('hide').click();focus()};
 $('classic34').onclick=()=>document.body.classList.add('classic34');
 $('back34').onclick=()=>{document.body.classList.remove('classic34');sync()};
 $('lock34').onclick=async()=>{
   if(document.pointerLockElement===canvas)walk34.release();
   else try{focus();await canvas.requestPointerLock()}catch{$('lock34').textContent='请拖动转向'}
 };
 document.addEventListener('pointerlockerror',()=>{$('lock34').textContent='请拖动转向'});
 window.addEventListener('keydown',e=>{
   if(e.code==='KeyF'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!$('details').open){
     e.preventDefault();mode(!walk34.p.active)
   }
   if(e.key==='Escape'&&compact())collapse(true)
 });
 canvas.addEventListener('pointerdown',()=>{if(compact())collapse(true)},true);
 const views34={56:'全校鸟瞰',29:'升旗广场',30:'主楼门厅',31:'校训石',32:'主楼檐下',33:'教学连廊',53:'体育馆',54:'体育馆正面',3:'田径场',4:'篮球场',16:'北院',22:'教室',1:'校门',36:'街道回望',37:'中山南街',46:'东海宋家巷',40:'街区鸟瞰'};
 let lastActive;
 function sync(){
   const {season,time,weather,autoTime,autoSeason}=climate34.state,active=walk34.p.active;
   pressed($('walk34'),active);pressed($('orbit34'),!active);
   for(const b of document.querySelectorAll('#settings34 [data-key]')){
    const k=b.dataset.key;pressed(b,(k==='style'?weather31:climate34.state[k])===b.dataset.option)
   }
   pressed($('autoSeason34'),autoSeason);pressed($('autoTime34'),autoTime);
   $('summary34').textContent=label('season',season)+'季 · '+label('time',time)+' · '+label('weather',weather)+(autoTime||autoSeason?' ↻':'');
   $('style34').hidden=time!=='night';
   $('lock34').textContent=document.pointerLockElement===canvas?'Esc 释放鼠标':'锁定鼠标';
   if(lastActive!==active){
    lastActive=active;loc.replaceChildren();
    if(active)walk34.stops.forEach(([a],i)=>loc.add(new Option(a,i)));
    else{
     const title=new Option('选择观察机位','-1');title.disabled=true;loc.add(title);
     for(let id of [56,29,30,31,32,33,53,54,3,4,16,22,1,36,37,46,40])loc.add(new Option(views34[id],id))
    }
   }
   loc.value=String(active?walk34.p.stop:(selected in views34?selected:-1));q.value=quality;
 }
 matchMedia('(max-width:900px),(pointer:coarse),(max-height:490px)').addEventListener('change',()=>collapse(compact()));
 collapse(compact());return {sync}
}
