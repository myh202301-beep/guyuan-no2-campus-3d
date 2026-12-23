'use strict';
// The original renderer uses separate shaders for the campus, street, stadium apron and plaza.
module.exports=({edit,gl})=>{
 edit('const shared={','const shared={season34:{value:0},rain34:{value:0},tint34:{value:new T.Color(1,1,1)},');
 edit('texTurf,texCement,bake33;','texTurf,texCement,bake33; uniform float rain34,season34;');
 gl('const fronttex=',s=>s.replace('vec3 grit=',`
 #if defined(ROAD) || defined(SUP) || defined(COURT) || defined(FRONT)
 if(nSite.y>.68){
   float leaf34=step(diffuseColor.r*1.07,diffuseColor.g)*step(diffuseColor.b*1.18,diffuseColor.g);
   float soil34=texture2D(uDust,vSite.xz*.088).g;
   vec3 key34=season34<.5?vec3(1.08,1.31,.63):season34<1.5?vec3(.67,1.01,.75):season34<2.5?vec3(1.82,1.,.53):vec3(1.48,1.125,.878);
   diffuseColor.rgb*=mix(vec3(1.),key34*(.87+.26*soil34),leaf34);
   if(rain34>.5){
    float slick34=smoothstep(.26,.73,soil34+.4*(mottled.r-.5));
    diffuseColor.rgb*=.79-.29*slick34;
    roughnessFactor=mix(.575,.30,slick34)+.22*leaf34;
   }
   if(uCold>.0){
    vec4 flakes34=texture2D(texSnow,vSite.xz*.357);
    float field34=texture2D(uDust,vSite.xz*.032).r;
    float cover34=smoothstep(.323,.727,field34*.51+soil34*.34+flakes34.a*.31+.097*leaf34);
    #ifdef ROAD
     cover34*=.71;
    #endif
    float layer34=clamp(.13+.89*cover34,0.,.97)*uCold;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.715,.792,.86)*(.69+.52*flakes34.a),layer34);
    roughnessFactor=mix(roughnessFactor,.926,layer34);
    bNormal=mix(bNormal,(flakes34.rg-.5)*.445,layer34);
   }
 }
 #endif
 vec3 grit=`));
 gl('fragmentShader:schunks.frag+',s=>s.replace('float wl=', 'paving*=1.-rain34*(.175+.115*wet.r);float wl=')
 .replace('spec*=mix(.77,.318,uCold)','spec*=mix(.77+.23*rain34,.318,uCold)'));
 edit('const uniforms={road33:', 'const uniforms={rain34:shared.rain34,road33:');
 edit('uniform float stLit,stCold,stReal,stFog,stGuess,stHistory;', 'uniform float stLit,stCold,stReal,stFog,stGuess,stHistory,rain34;');
 gl('leaf:deciduous31[0].F.material.map,config:config32,groundGL:',s=>s.replace('streetRGB=mix(streetRGB*(1.-.46*damp)',`
 damp=max(damp,rain34*(.51+.49*smoothstep(.27,.69,D.g+.41*(N.r-.5))));
 streetRGB=mix(streetRGB*(1.-.46*damp)`).replace('-.264*damp,.51,.99','-.264*damp-rain34*.18,.318,.99'));
 edit('damp*(.014+.079*fresnel32)','damp*(.014+(.079+rain34*.143)*fresnel32)');
 edit('uniform sampler2D uShadow;\n      uniform mat4 uSunMat;', 'uniform sampler2D uShadow;\n      uniform float rain34;\n      uniform mat4 uSunMat;');
 edit('vec3 outgoingLight = baseCol * litTotal * wallAO;', 'vec3 outgoingLight = baseCol * litTotal * wallAO*(1.-rain34*(.32+.22*grain33));');
 edit('const post={uReal:fogStyle,','const post={rain34:shared.rain34,tint34:shared.tint34,uReal:fogStyle,');
 gl('const grade=filter(',s=>'uniform float rain34;uniform vec3 tint34;\n'+s.replace('c*=occlusion(p,z);',`
  c*=occlusion(p,z);
  c*=mix(tint34,vec3(1.),.48*uMode);
  float sky34=smoothstep(490.,1190.,z);
  if(rain34>.5){
   vec3 cloud34=vec3(.745,.878,.965)*min(.69,lum(c)*.75);
   c=mix(c*vec3(.836,.915,.99),cloud34,.153+.658*sky34);
  }`));
 edit('post.uExposure.value=fogStyle.value?1.119:[.792,.944,1.15][skyIndex];','post.uExposure.value=fogStyle.value?1.32:[.792,.979,1.355][skyIndex];');
 // A separate morning radiance map and sun direction. The other four HDR maps remain available.
 edit('const index=k===2&&weather31==="real"?3:k;', 'const index=k===0&&climate34?.state.time==="dawn"?4:k===2&&weather31==="real"?3:k;');
 edit('const base=[[.037,.168,.378]', 'if(index===4)sunDir.set(.93,.32,-.82).normalize(); const base=[[.037,.168,.378]');
 edit('if(index===3)val=atm+', 'if(index===4)val=val*[.87,.622,.58][j]+Math.exp(-Math.max(e,0)*5.)*[.42,.128,.026][j];if(index===3)val=atm+');
 edit('dot(N,normalize(mix(mix(vec3(.84,1.08,.58)', 'dot(N,normalize(uMode>.20&&uMode<.22?vec3(.93,.32,-.82):mix(mix(vec3(.84,1.08,.58)');
}
