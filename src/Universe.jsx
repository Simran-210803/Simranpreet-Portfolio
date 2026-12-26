import {useEffect,useRef,useState} from 'react';

// A procedural, draggable projection of a twisted toroidal surface.
// All geometry is generated locally, without network assets or 3D libraries.
export default function Universe({palette='violet',mode='torus',interactive=true}){
 const canvas=useRef(null),state=useRef({yaw:0.35,pitch:-0.27,drag:false,x:0,y:0,vy:0,vx:0,zoom:1}),[paused,setPaused]=useState(false);
 const pausedRef=useRef(false),themeRef=useRef('dark'); 
 useEffect(()=>{pausedRef.current=paused},[paused]);
 useEffect(()=>{
  const el=canvas.current,ctx=el.getContext('2d'),s=state.current;
  if(!ctx)return;
  let width=0,height=0,raf,last=0,clock=0,visible=true;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const colors={violet:[201,169,255],mint:[133,237,204],blue:[145,181,255],rose:[247,174,159],gold:[233,211,143]};
  const rgb=colors[palette]||colors.violet;
  const segments=44, rings=19;
  const points=Array.from({length:segments*rings},(_,i)=>({u:Math.floor(i/rings)/segments*Math.PI*2,v:i%rings/rings*Math.PI*2}));
  const stars=Array.from({length:50},(_,i)=>({x:(Math.sin(i*127.1+2)*43758.5453)%1,y:(Math.sin(i*91.7+4)*43258.5453)%1,r:.6+(i%4)*.2}));
  function resize(){let r=el.getBoundingClientRect();width=r.width;height=r.height;const dpr=Math.min(devicePixelRatio||1,1.65);el.width=Math.max(1,Math.floor(width*dpr));el.height=Math.max(1,Math.floor(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);draw(last||0);}
  const observer=new ResizeObserver(resize);observer.observe(el);
  const intersect=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});intersect.observe(el);
  function draw(now){
   if(!width||!height)return;
   const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
   const motion=!media.matches&&!pausedRef.current;
   if(motion){clock+=dt;if(!s.drag){s.yaw+=dt*.23+s.vx;s.pitch+=s.vy;s.vx*=.9;s.vy*=.9;}}
   const light=document.documentElement.dataset.theme==='light';themeRef.current=light?'light':'dark';
   ctx.clearRect(0,0,width,height);
   const cx=width/2,cy=height/2,scale=Math.min(width,height)*.33*s.zoom;
   const tint=light?[91,56,142]:rgb;
   ctx.save();ctx.translate(cx,cy);
   const gradient=ctx.createRadialGradient(0,0,0,0,0,Math.min(width,height)*.48);
   gradient.addColorStop(0,'rgba('+rgb.join(',')+','+(light?.2:.22)+')');gradient.addColorStop(1,'rgba('+rgb.join(',')+',0)');ctx.fillStyle=gradient;ctx.fillRect(-width/2,-height/2,width,height);
   for(let i=0;i<stars.length;i++){let p=stars[i],x=p.x*width*.52,y=p.y*height*.52;ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fillStyle='rgba('+tint.join(',')+','+(.12+.14*(1+Math.sin(clock*.7+i)))+')';ctx.fill();}
   const cyaw=Math.cos(s.yaw),syaw=Math.sin(s.yaw),cp=Math.cos(s.pitch),sp=Math.sin(s.pitch);
   const projected=points.map(({u,v})=>{
    let x,y,z;const wave=Math.sin(u*3+clock*.8)*.11;
    if(mode==='sphere'){let phi=v/2;let r=1+.13*Math.sin(u*5+phi*7+clock);x=r*Math.sin(phi)*Math.cos(u);y=r*Math.cos(phi);z=r*Math.sin(phi)*Math.sin(u);}
    else {let radius=.85+.1*Math.cos(u*3+clock*.5);let tube=.38+wave;let w=v+u*2; x=(radius+tube*Math.cos(w))*Math.cos(u);z=(radius+tube*Math.cos(w))*Math.sin(u);y=tube*Math.sin(w)+.17*Math.sin(u*3+clock*.5);}
    let a=x*cyaw+z*syaw,b=-x*syaw+z*cyaw,c=y*cp-b*sp,d=y*sp+b*cp;
    let perspective=3.6/(3.6-d);return {x:a*scale*perspective,y:c*scale*perspective,z:d};
   });
   function line(a,b){const depth=(a.z+b.z)/2;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineWidth=depth>.4?1.25:.7;ctx.strokeStyle='rgba('+tint.join(',')+','+Math.max(.07,Math.min(.83,(light?.42:.36)+depth*.3))+')';ctx.stroke();}
   for(let u=0;u<segments;u++){for(let v=0;v<rings;v++){let k=u*rings+v,a=projected[k];line(a,projected[u*rings+(v+1)%rings]);line(a,projected[((u+1)%segments)*rings+v]);}}
   for(let i=0;i<projected.length;i+=3){const p=projected[i];if(p.z>.55){ctx.beginPath();ctx.arc(p.x,p.y,.9,0,Math.PI*2);ctx.fillStyle=light?'#4c317c':'#eadcff';ctx.fill()}}
   ctx.restore();
  }
  function tick(now){if(visible)draw(now);else last=now;raf=requestAnimationFrame(tick)}
  function down(e){if(!interactive)return;s.drag=true;s.x=e.clientX;s.y=e.clientY;s.vx=0;s.vy=0;el.setPointerCapture?.(e.pointerId);}
  function move(e){if(!s.drag)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;s.yaw+=dx*.008;s.pitch+=dy*.007;s.vx=dx*.0008;s.vy=dy*.0007;s.x=e.clientX;s.y=e.clientY;}
  function up(){s.drag=false;}
  el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  resize();raf=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(raf);observer.disconnect();intersect.disconnect();el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up)};
 },[palette,mode,interactive]);
 return <div className="universe"><canvas ref={canvas} aria-label={interactive?'Interactive rotating wireframe sculpture. Drag to rotate.':'Animated wireframe sculpture'} role="img"/>{interactive&&<div className="universe-controls"><span>Drag to rotate</span><button type="button" className="mini-button" onClick={()=>setPaused(v=>!v)}>{paused?'Play motion':'Pause motion'}</button><button type="button" className="mini-button" onClick={()=>{state.current.yaw=.35;state.current.pitch=-.27;state.current.vx=0;state.current.vy=0;}}>Reset view</button></div>}</div>
}
