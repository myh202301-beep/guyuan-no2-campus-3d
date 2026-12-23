// Seasons and precipitation are orthogonal. A clear winter has snow on the ground, but no falling flakes.
function seasons34(){
 const order=['spring','summer','autumn','winter'],times=['dawn','day','dusk','night'];
 const env={season:'spring',time:'day',weather:'clear',autoTime:false,autoSeason:false};
 let clockTimer,yearTimer;
 const leaves=[],petals=[];
 scene.traverse(o=>{
   if(!o.material)return;
   if(o.name.startsWith('街道 · leaf/')||o.userData.foliage){
    if(o.name.includes('花枝')||o.userData.blossom34)petals.push(o);
    else leaves.push(o)
   }
 });
 const processed=new Set();
 for(const o of leaves){
   const m=o.material;if(processed.has(m))continue;
   processed.add(m);
   const compile=m.onBeforeCompile,key=m.customProgramCacheKey();
   m.customProgramCacheKey=()=>key+'-phenology34';
   m.onBeforeCompile=function(shader,r){
    compile.call(this,shader,r);
    shader.uniforms.s34=shared.season34;
    shader.vertexShader='varying vec3 canopy34;\n'+shader.vertexShader.replace('#include <project_vertex>',`
       vec4 anchor34=vec4(transformed,1.);
       #ifdef USE_INSTANCING
        anchor34=instanceMatrix*anchor34;
       #endif
       canopy34=(modelMatrix*anchor34).xyz;
       #include <project_vertex>`);
    shader.fragmentShader='uniform float s34;varying vec3 canopy34;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      float bloom34=sin(canopy34.x*.43+canopy34.z*.71)*.24+.21*sin(canopy34.y*1.08+canopy34.x*.64)+.52;
      float energy34=max(.0001,dot(outgoingLight,vec3(.27,.62,.11)));
      if(s34<.5){
       outgoingLight=mix(outgoingLight,vec3(.91,1.42,.32)*energy34,.7)*(.99+.46*bloom34);
      }else if(s34<1.5){
       outgoingLight*=vec3(.63,.99,.91)*(.85+.46*bloom34);
      }else{
       vec3 ochre34=mix(vec3(2.38,.46,.096),vec3(1.63,1.11,.125),smoothstep(.21,.79,bloom34));
       outgoingLight=mix(outgoingLight,ochre34*energy34*1.54,.92);
      }
      #include <opaque_fragment>`)
   };
 }
 function apply(){
   const {season,weather,time}=env;
   const wet=weather==='rain',winter=season==='winter';
   snowOn=weather==='snow'||winter&&!wet;
   shared.season34.value=order.indexOf(season);
   shared.rain34.value=wet?1:0;
   setSkyBase34(time==='dawn'?'day':time,false);
   // The street and main plaza use separate light rigs. Both reuse setSky and the same particles.
   for(const o of leaves)o.visible=!winter;
   for(const o of petals)o.visible=season==='spring';
   for(const o of leaves)o.material.alphaTest=season==='summer'?.248:season==='spring'?.364:.439;
   fir.map=sprays[snowOn?1:0];
   if(time==='dawn'){
     sun.color.setHex(0xffbc83);sun.intensity=2.04;ambient.intensity=.36;
     shared.uMode.value=.211;shared.uLit.value=.28;
     for(let l of practicals)l.intensity=l.userData.flux*.26;
     for(let [m,a,b] of rooms)m.emissive.copy(b).multiplyScalar(a*.226);
     shared.uOpacity.value=.00336;shared.uAir.value.setRGB(.69,.496,.408);
   }
   if(time==='night'){
     ambient.intensity*=1.68;rim.intensity*=1.41;sun.intensity*=1.27
   }
   const palette=[
    [1.01,1.012,.981,1.01],[1.,.997,1.01,1.025],[1.11,.97,.836,.943],[.87,.964,1.098,1.12]
   ][order.indexOf(season)];
   shared.tint34.value.setRGB(...palette.slice(0,3));shared.uOpacity.value*=palette[3];
   if(wet){
     shared.uMoist.value=.96;shared.uOpacity.value*=time==='day'?2.86:1.33;
     sun.intensity*=.53;ambient.intensity*=1.14;
     shared.uAir.value.lerp(new T.Color(time==='day'?0xa3b1bf:time==='night'?0x344563:0x957e80),.58)
   }else if(snowOn)shared.uOpacity.value*=time==='day'?1.65:1.06;
   if(season==='winter')sun.color.lerp(new T.Color(0xb6d8f8),.31);
   if(season==='autumn')sun.color.lerp(new T.Color(0xffb563),.19);
   $('snowstate').textContent=({rain:'下雨',snow:'飘雪',clear:'晴朗'})[weather];
   $('weather').setAttribute('aria-pressed',weather==='snow');
   for(const b of document.querySelectorAll('[data-snow31]'))b.setAttribute('aria-pressed',night&&weather==='snow'&&b.dataset.snow31===weather31);
   ren.shadowMap.needsUpdate=true;dirty=true;ui34?.sync();request()
 }
 function schedule(key,on){
   const time=key==='autoTime';
   if(time)clearInterval(clockTimer);else clearInterval(yearTimer);
   env[key]=!!on;
   if(on){
    const cycle=()=>{if(document.hidden)return;
      const field=time?'time':'season',list=time?times:order;
      env[field]=list[(list.indexOf(env[field])+1)%4];apply()
    };
    if(time)clockTimer=setInterval(cycle,12000);else yearTimer=setInterval(cycle,20000)
   }
 }
 function set(changes){
   if(changes.time&&!times.includes(changes.time)||changes.season&&!order.includes(changes.season)||
     changes.weather&&!['snow','rain','clear'].includes(changes.weather))throw Error('环境值无效');
   for(const field of ['time','season','weather'])if(field in changes){
    env[field]=changes[field];
    if(field!=='weather')schedule(field==='time'?'autoTime':'autoSeason',false)
   }
   for(const k of ['autoTime','autoSeason'])if(k in changes)schedule(k,changes[k]);
   if(changes.style)weather31=changes.style==='real'?'real':'film';
   if(Object.keys(changes).some(k=>!k.startsWith('auto')))apply();else ui34.sync()
 }
 return {state:env,set,apply,falling:()=>env.weather!=='clear',advance:()=>set({time:times[(times.indexOf(env.time)+1)%times.length]}),report:()=>({trees:leaves.length,blossoms:petals.length,green:leaves.filter(o=>o.visible).length,lit:shared.uLit.value,wet:shared.uMoist.value,sun:sun.position.toArray(),cover:shared.uCold.value})}
}
