// Two persistent volumes over the whole model, plus a feathered high-density zone.
// Both real rain streaks and flakes are projected in world space and tested against the opaque scene depth.
function precipitation34(){
 const top=document.createElement('canvas');top.width=1152;top.height=1408;
 const ctx=top.getContext('2d');ctx.fillStyle='#000';ctx.fillRect(0,0,top.width,top.height);
 ctx.scale(2,2);ctx.translate(192,384);
 for(const o of [...contacts34.roofs].sort((a,b)=>a.top-b.top)){
  ctx.save();ctx.translate(o.x,o.z);ctx.rotate(-o.angle);
  const v=Math.min(255,Math.ceil(o.top*3));ctx.fillStyle='rgb('+v+','+v+','+v+')';
  ctx.fillRect(-o.w/2,-o.d/2,o.w,o.d);ctx.restore()
 }
 const shelter=new T.CanvasTexture(top);shelter.flipY=false;shelter.generateMipmaps=false;
 shelter.minFilter=shelter.magFilter=T.NearestFilter;shelter.colorSpace=T.NoColorSpace;
 const N=226000,seedData=new Float32Array(N*4);let seed=4363;
 for(let i=0;i<N*4;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;seedData[i]=seed/4294967296}
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(seedData,4),3,0));
 geo.setAttribute('phase34',new T.InterleavedBufferAttribute(geo.attributes.position.data,1,3));
 const uniforms={
  res:post.res,zMap:post.zMap,t:post.uTime,twilight:shared.uLit,real:shared.uReal,
  wet:shared.rain34,roofMap:{value:shelter},density:{value:1}
 };
 const mat=new T.ShaderMaterial({
   depthWrite:false,depthTest:false,transparent:true,uniforms,
   vertexShader:`
    uniform float t,wet,twilight,real,density;
    uniform vec2 res;
    uniform sampler2D roofMap;
    attribute float phase34;
    varying vec4 beam;
    varying vec4 rgba;
    float spot(vec3 p){return exp(-length(p)*.235);}
    void main(){
      vec3 s=position;
      float a=phase34;
      float key=fract(17.758*a+46.721*s.z);
      float speed=mix(.64+1.39*a,11.65+5.75*a,wet);
      float ti=t*(.68+.58*a)+s.x*342.;
      float sway=sin(t*.42+4.*s.z)+.61*cos(s.x*73.+.69*t);
      vec3 flow=vec3(.47+.21*sway,-speed,-.57-.22*cos(ti));
      vec3 drift=vec3(.47*t+.59*sway,-speed*t,-t*.57+.47*cos(.83*ti));
      drift.xz+=vec2(.67*sin(ti),.39*cos(ti*.69))*(1.-.84*wet);
      bool detail=key<.206;
      bool west=key<.541;
      vec3 ext=detail?vec3(49.,26.,49.):west?vec3(347.,62.,312.):vec3(199.,65.,675.);
      vec3 base=detail?vec3(cameraPosition.x-24.5,max(0.,cameraPosition.y-11.),cameraPosition.z-24.5):
                  west?vec3(-183.,0.,-149.):vec3(164.,0.,-366.);
      vec3 p=base+mod(ext*s+drift-(detail?base:vec3(0.)),ext);
      // The two street approaches extend past the campus. Cover their full width
      // continuously, including the west pavement and the junction, without
      // doubling precipitation where campus and street meet.
      if(!detail&&!west){
        float outside=max(1.-smoothstep(-149.,-141.,p.z),smoothstep(155.,163.,p.z));
        float start=mix(164.,5.,outside);
        p.x=start+mod((363.-start)*s.x+drift.x,363.-start);
      }
      vec4 eye=modelViewMatrix*vec4(p,1.);
      float z=-eye.z;
      vec4 clip=projectionMatrix*eye;
      gl_Position=vec4(-2.,-2.,-2.,1.);gl_PointSize=1.;
      if(z<.28||abs(clip.x)>1.12*z||abs(clip.y)>1.12*z)return;
      float h=texture2D(roofMap,(p.xz+vec2(192.,384.))/vec2(576.,704.)).r*85.;
      float fade=smoothstep(h+.04,h+.4,p.y)*smoothstep(.32,1.45,z);
      if(detail){
        fade*=1.-smoothstep(14.,24.,distance(cameraPosition.xz,p.xz));
        fade*=1.-smoothstep(9.,12.,abs(p.y-base.y-13.));
      }else fade*=1.-smoothstep(215.,470.,z);
      if(fade<.004)return;
      float focal=.5*res.y*projectionMatrix[1][1]/z;
      vec3 adv=mat3(modelViewMatrix)*flow;
      vec2 slope=adv.xy+eye.xy*adv.z/z;
      slope.y=-slope.y;
      float len=length(slope);
      float coc=min(5.,max(0.,3.9/z-.182));
      float r=focal*(.0051+.016*a*a*a);
      float span=min(mix(7.,39.,wet),focal*len*mix(.008,.019,wet));
      float px=clamp(res.y/820.,.53,1.);
      float width=mix(max(2.08*px,min(14.,2.38*r))+coc*px,max(1.16+.20*px,min(2.61,r*.29))+coc*.32*px,wet);
      float size=width+span;
      beam=vec4(slope/(.0001+len),span/size,size/width);
      float east=abs(p.z-51.);
      float lamp=spot(vec3(p.x-87.,p.y-4.25,east-26.08))+spot(vec3(p.x-140.,p.y-5.7,east-20.));
      lamp+=spot(p-vec3(110.,6.,-48.));
      float axis=190.-.052*(p.z-5.)-.0013*pow(max(p.z-40.,0.),2.);
      lamp+=spot(vec3(abs(p.x-axis)-12.5,p.y-8.1,mod(p.z+14.,32.)-16.));
      lamp+=.69*spot(vec3(abs(p.x+67.)-27.,p.y-6.,mod(p.z+4.,32.)-16.));
      lamp*=twilight;
      float strength=mix(.44+.51*a,.207+.29*s.y,wet)*mix(.57,1.,smoothstep(.04,1.32,r+wet*span*.25));
      strength*=fade*(1.+2.34*lamp)*density*mix(.52+.48*px,1.,wet)/(1.+coc*.41);
      vec3 color=mix(vec3(.964,.982,1.),vec3(.57,.68,.84),twilight);
      color=mix(color,vec3(.752,.838,.93),.72*wet);
      color=mix(color,mix(vec3(1.,.847,.613),vec3(1.,.994,.925),real),min(1.,lamp*1.76));
      rgba=vec4(color,min(.94,strength));gl_Position=clip;gl_PointSize=size;
    }`,
   fragmentShader:`
    uniform sampler2D zMap;
    uniform vec2 res;
    varying vec4 beam;
    varying vec4 rgba;
    void main(){
     vec2 p=gl_PointCoord*2.-1.;
     vec2 d=p-beam.xy*clamp(dot(p,beam.xy),-beam.z,beam.z);
     float dist=length(d)*beam.w;
     if(dist>=1.||gl_FragCoord.z>texture2D(zMap,gl_FragCoord.xy/res).r+.00000045)discard;
     gl_FragColor=vec4(rgba.rgb,rgba.a*(1.-smoothstep(.0,1.,dist)));
    }`
 });
 const batch=new T.Points(geo,mat),layer=new T.Scene();batch.frustumCulled=false;layer.add(batch);
 const amounts={eco:74000,normal:139000,high:194000,photo:N};
 function render(){
   geo.setDrawRange(0,amounts[quality]);uniforms.density.value=quality==='eco'?1.59:quality==='normal'?1.18:1;
   ren.autoClear=false;ren.render(layer,cam);ren.autoClear=true
 }
 return {render,count:()=>amounts[quality],roofs:contacts34.roofs.length}
}
