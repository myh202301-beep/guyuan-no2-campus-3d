// Site X/Z in metres. Capture only the ground storey while the original meshes are built.
function createContactWorld34(){
 const cells=new Map(),boxes=[],roofs=[],gates=[],R=.265;
 const key=(x,z)=>Math.floor(x/6)*2048+Math.floor(z/6);
 function add(x,z,w,d,angle,bottom,height,kind='site'){
   const top=bottom+height;
   if(!(w>0&&d>0)||top<.067||Math.abs(z)>370||x>367||x< -189)return;
   const c=Math.cos(angle),s=Math.sin(angle),a=w/2,b=d/2,ac=Math.abs(c),as=Math.abs(s);
   const boundX=a*ac+b*as+R,boundZ=a*as+b*ac+R;
   if(top>2.6&&w*d>2&&Math.min(w,d)>.69&&kind!=='pole')roofs.push({x,z,w,d,angle,top});
   if(bottom>2.12||kind==='roof'||(height<.031&&top>.36)||top<.135&&w*d<.94)return;
   if(top<.217&&height<.027)return;
   const step=kind==='steps'||(kind!=='solid'&&top<.354&&bottom<.27);
   const o={x,z,a,b,c,s,bottom,top,step,kind}; boxes.push(o);
   for(let i=Math.floor((x-boundX)/6);i<=Math.floor((x+boundX)/6);i++)
    for(let j=Math.floor((z-boundZ)/6);j<=Math.floor((z+boundZ)/6);j++){
     let k=i*2048+j;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(o)
    }
 }
 function campus(tr,owner,x,y,z,w,h,d,pole=false){
   if(y>2.12&&(w*d<2||y>38)||y+h<.067)return;
   if(!pole&&(Math.max(w,d)<.028||h<.032&&y<1.17||owner==='B01'&&y<.8&&d<.08&&w>15))return;
   let [cx,cz,c,s]=tr;
   const X=cx+x*c+z*s,Z=cz-x*s+z*c,[u,v]=mapped(owner,X,Z);
   const m=matrix[owner];let angle=Math.atan2(s,c);
   if(m){
    const dx=m.xx*c-m.xz*s,dz=m.zx*c-m.zz*s;
    w*=Math.hypot(dx,dz);d*=Math.hypot(m.xx*s+m.xz*c,m.zx*s+m.zz*c);angle=Math.atan2(-dz,dx)
   }
   const platform=!pole&&((owner==='B01'&&w>16&&y+h<.76&&d>1.38)||
    (owner==='P'&&y+h<1.17&&w>2.9&&d>.3)||(owner==='ST'&&w>.65&&y<.1));
   if(owner==='B01'&&w>16&&h<.045&&y<.78)return;
   add(u,v,w,d,angle,y,h,pole?'pole':platform?'steps':'site');
 }
 function finish(renderables){
   for(const o of Object.values(live))if(o.enabled&&/^B\d\d$/.test(o.id)){
    // The layout is the final backstop for custom facades and transparent windows.
    add(o.x,o.z,o.w,o.d,o.a*Math.PI/180,0,o.f*3.58,'solid')
   }
   for(const {x,z,h} of makeCampus.trees)add(x,z,h*.044,h*.044,0,0,h*.6,'pole');
   add(139.5,51,5.24,9.65,0,.1,2.03,'solid');
   add(114,51,.44,.44,0,0,17,'solid');
   for(const mesh of renderables)if(mesh.name.startsWith('10 gate34'))gates.push(mesh);
 }
 // The existing two retractable leaves compress toward their respective end posts in play.
 function openGate(open,ren){
  for(const m of gates){
   const anchor=51+(m.name.endsWith('+')?-10.73:10.73);
   m.scale.z=open?.16:1;m.position.z=anchor*(1-m.scale.z);m.updateMatrixWorld()
  }
  ren.shadowMap.needsUpdate=true
 }
 function ground(x,z){
  if(x>154||z< -108||z>126){
   const off=Math.abs(x-window.streetReview.axis(z));
   return off>window.streetReview.config.width/2?.124:.012
  }
  if(x>86&&x<149&&z>6&&z<96)return .097;
  if(x> -34.4&&x<56.4&&z> -52.56&&z<122.56)return Math.abs(x-11)<33.5&&Math.abs(z-35)<52.6?.177:.122;
  if(x> -92&&x< -55&&z> -6&&z<76)return .108;
  return .038
 }
 function within(x,z){
   if(x>=157&&z> -320&&z<241)return x<window.streetReview.axis(z)+24.8&&x>window.streetReview.axis(z)-32;
   if(x< -155||z< -101||z>120)return false;
   if(z>108&&x<-60||z>109&&x>146)return false;
   return x>=-148||z< -10;
 }
 const empty=[];
 function test(x,z,oldY=0,spawn=false){
   if(!within(x,z))return null;
   const bucket=cells.get(key(x,z))||empty;
   let floor=ground(x,z);
   for(const o of bucket){
    let dx=x-o.x,dz=z-o.z;
    const u=Math.abs(dx*o.c-dz*o.s)-o.a,v=Math.abs(dx*o.s+dz*o.c)-o.b;
    if(u>R||v>R)continue;
    if(o.step){
     if(u<.002&&v<.002)floor=Math.max(floor,o.top);
     continue
    }
    if(Math.max(0,u)**2+Math.max(0,v)**2<R*R)return null
   }
   if(!spawn&&floor-oldY>.414)return null;
   return floor
 }
 function landing(x,z){
   for(let r=0;r<=12;r+=.4)for(let k=0;k<(r?24:1);k++){
    const a=k*Math.PI/12,X=x+r*Math.cos(a),Z=z+r*Math.sin(a),floor=test(X,Z,0,true);
    if(floor!==null)return {x:X,z:Z,floor}
   }
   return null
 }
 return {add,campus,finish,boxes,roofs,gates,openGate,test,landing}
}
const contacts34=createContactWorld34();
